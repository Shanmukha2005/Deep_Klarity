# Wiki Quiz App

An interactive quiz application that generates questions from Wikipedia articles, built with React, TypeScript, and Express.

## Features

- Generate quizzes from any Wikipedia article
- Interactive quiz interface with multiple question types
- Real-time feedback and scoring
- Responsive design for all devices
- Modern UI built with Radix UI components
- Type-safe full-stack development with TypeScript

## Prerequisites

- Node.js 18+ (LTS recommended)
- npm or yarn
- Git

## Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/wiki-quiz-app.git
   cd wiki-quiz-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   - Copy `.env.example` to `.env`
   - Update the values in `.env` as needed

4. **Start the development server**
   ```bash
   npm run dev
   ```
   - Frontend: http://localhost:5000
   - API: http://localhost:5000/api

## Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build for production
- `npm start` - Start the production server
- `npm run check` - Type-check the project

## Project Structure

```
.
├── client/               # Frontend React application
├── server/               # Backend Express server
│   ├── routes/           # API route handlers
│   ├── middleware/       # Express middleware
│   └── utils/            # Utility functions
├── scripts/              # Build and utility scripts
└── public/               # Static files
```

## Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
# Server
PORT=5000
NODE_ENV=development

# API Keys (if needed)
# OPENAI_API_KEY=your_openai_api_key
# GOOGLE_API_KEY=your_google_api_key
```

## Contributing

1. Fork the repository
2. Create a new branch (`git checkout -b feature/your-feature`)
3. Commit your changes (`git commit -am 'Add some feature'`)
4. Push to the branch (`git push origin feature/your-feature`)
5. Create a new Pull Request
