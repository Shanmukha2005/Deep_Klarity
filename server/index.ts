import express, { type Request, Response, NextFunction, ErrorRequestHandler } from "express";
import { registerRoutes } from "./routes";
import { serveStatic } from "./static";
import { createServer, Server as HttpServer } from "http";
import { ZodError } from "zod";

export interface AppError extends Error {
  statusCode?: number;
  code?: string;
  details?: unknown;
}

export const isProduction = process.env.NODE_ENV === "production";

const app = express();
const httpServer = createServer(app);

// Extend the IncomingMessage interface to include rawBody
declare global {
  namespace Express {
    interface Request {
      rawBody?: Buffer;
    }
  }
}

app.use(
  express.json({
    verify: (req, _res, buf) => {
      req.rawBody = buf;
    },
  }),
);

app.use(express.urlencoded({ extended: false }));

export function log(message: string, source = "express") {
  const formattedTime = new Date().toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });

  console.log(`${formattedTime} [${source}] ${message}`);
}

app.use((req, res, next) => {
  const start = Date.now();
  const path = req.path;
  let capturedJsonResponse: Record<string, any> | undefined = undefined;

  const originalResJson = res.json;
  res.json = function (bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };

  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path.startsWith("/api")) {
      let logLine = `${req.method} ${path} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }

      log(logLine);
    }
  });

  next();
});

(async () => {
  await registerRoutes(httpServer, app);

  // Error handling middleware
  const errorHandler: ErrorRequestHandler = (err: AppError, _req: Request, res: Response, _next: NextFunction) => {
    let statusCode = err.statusCode || 500;
    let message = err.message || "Internal Server Error";
    let details = undefined;

    // Handle Zod validation errors
    if (err instanceof ZodError) {
      statusCode = 400;
      message = "Validation Error";
      details = err.errors.map(e => ({
        path: e.path.join('.'),
        message: e.message
      }));
    }
    // Handle JWT errors
    else if (err.name === 'JsonWebTokenError') {
      statusCode = 401;
      message = 'Invalid token';
    }
    // Handle database errors
    else if (err.code === '23505') { // Unique constraint violation
      statusCode = 409;
      message = 'Resource already exists';
    }

    // Log the error in development
    if (!isProduction) {
      console.error(err.stack);
    }

    // Send error response
    res.status(statusCode).json({
      success: false,
      message,
      ...(details && { details }),
      ...(!isProduction && { stack: err.stack })
    });
  };

  app.use(errorHandler);

  // importantly only setup vite in development and after
  // setting up all the other routes so the catch-all route
  // doesn't interfere with the other routes
  if (process.env.NODE_ENV === "production") {
    serveStatic(app);
  } else {
    const { setupVite } = await import("./vite");
    await setupVite(httpServer, app);
  }

  // ALWAYS serve the app on the port specified in the environment variable PORT
  // Other ports are firewalled. Default to 5000 if not specified.
  // this serves both the API and the client.
  // It is the only port that is not firewalled.
  const port = process.env.PORT ? parseInt(process.env.PORT, 10) : 5000;
  
  if (isNaN(port) || port < 1 || port > 65535) {
    throw new Error(`Invalid PORT environment variable: ${process.env.PORT}`);
  }

  // Use localhost instead of 0.0.0.0 for better Windows compatibility
  const host = '127.0.0.1';
  
  httpServer.listen(port, host, () => {
    log(`Server running in ${isProduction ? 'production' : 'development'} mode`);
    log(`Server started at http://${host}:${port}`);
    
    // Only log network access in development
    if (!isProduction) {
      try {
        const os = require('os');
        const networkInterfaces = os.networkInterfaces();
        const addresses = [];
        
        for (const name of Object.keys(networkInterfaces)) {
          for (const net of networkInterfaces[name]!) {
            // Skip over non-IPv4 and internal (i.e. 127.0.0.1) addresses
            if (net.family === 'IPv4' && !net.internal) {
              addresses.push(net.address);
            }
          }
        }
        
        if (addresses.length > 0) {
          log('Available on your local network:');
          addresses.forEach(ip => {
            log(`  http://${ip}:${port}`);
          });
        }
      } catch (error) {
        log('Could not determine network interfaces', 'WARN');
      }
    }
  });
  
  // Handle server errors
  httpServer.on('error', (error: NodeJS.ErrnoException) => {
    if (error.code === 'EADDRINUSE') {
      log(`Port ${port} is already in use. Please use a different port.`, 'ERROR');
    } else {
      log(`Server error: ${error.message}`, 'ERROR');
    }
    process.exit(1);
  });

  // Handle unhandled promise rejections
  process.on('unhandledRejection', (reason: unknown) => {
    log(`Unhandled Rejection: ${reason instanceof Error ? reason.stack : String(reason)}`, 'ERROR');
  });

  // Handle uncaught exceptions
  process.on('uncaughtException', (error: Error) => {
    log(`Uncaught Exception: ${error.stack}`, 'ERROR');
    // In production, you might want to gracefully shut down
    if (isProduction) {
      process.exit(1);
    }
  });
})();
