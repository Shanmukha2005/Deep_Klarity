import type { Express, Request, Response, NextFunction } from "express";
import { type Server } from "http";
import { z } from "zod";
import { storage } from "./storage";
import { AppError } from ".";

// Example request schemas
const CreateUserSchema = z.object({
  username: z.string().min(3).max(30),
  email: z.string().email(),
  password: z.string().min(8)
});

type CreateUserInput = z.infer<typeof CreateUserSchema>;

// Type for async request handlers
type AsyncRequestHandler = (
  req: Request,
  res: Response,
  next: NextFunction
) => Promise<void>;

// Wrapper to handle async/await errors in routes
const asyncHandler = (fn: AsyncRequestHandler) => 
  (req: Request, res: Response, next: NextFunction) => 
    Promise.resolve(fn(req, res, next)).catch(next);

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Health check endpoint
  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  // Example protected route
  app.get(
    '/api/protected',
    // Add your authentication middleware here
    asyncHandler(async (req, res) => {
      // Example of using the storage layer
      // const users = await storage.getAllUsers();
      res.json({ message: 'Protected route accessed successfully' });
    })
  );

  // Example POST route with validation
  app.post(
    '/api/users',
    asyncHandler(async (req, res) => {
      const result = CreateUserSchema.safeParse(req.body);
      
      if (!result.success) {
        const error = new Error('Validation failed') as AppError;
        error.statusCode = 400;
        error.details = result.error.format();
        throw error;
      }

      const userData: CreateUserInput = result.data;
      
      // Example: Create user in database
      // const newUser = await storage.createUser(userData);
      
      res.status(201).json({
        success: true,
        // data: newUser
      });
    })
  );

  // 404 handler for API routes
  app.use('/api/*', (req, res, next) => {
    const error = new Error(`Not Found - ${req.originalUrl}`) as AppError;
    error.statusCode = 404;
    next(error);
  });

  return httpServer;
}
