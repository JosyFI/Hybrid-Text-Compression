# Hybrid Text Compressor

## Overview
A modern, web-based React application that provides an efficient hybrid text compression system using a combination of Huffman Coding and LZW algorithms. Users can create an account, upload text files, view detailed compression statistics, manage their compression history, and download the resulting compressed files.

**Current Status**: Frontend-only application with simulated compression logic
**Last Updated**: November 4, 2025

## Project Architecture

### Tech Stack
- **Frontend**: React 19 with TypeScript
- **Build Tool**: Vite 6
- **Styling**: Tailwind CSS (via CDN)
- **State Management**: React Context API
- **Icons**: Custom SVG-based icon component

### Project Structure
```
/
├── components/         # Reusable UI components
│   ├── Icon.tsx       # SVG icon library
│   ├── Layout.tsx     # Main layout with Navbar/Footer
│   └── Toast.tsx      # Toast notification system
├── pages/             # Page components
│   ├── DashboardPage.tsx  # Main compression interface
│   ├── HomePage.tsx       # Landing page
│   ├── LoginPage.tsx      # User authentication
│   └── RegisterPage.tsx   # User registration
├── utils/
│   └── helpers.ts     # Utility functions
├── App.tsx            # Root component with routing
├── index.tsx          # React DOM entry point
├── types.ts           # TypeScript type definitions
└── vite.config.ts     # Vite configuration
```

## Development Configuration

### Vite Configuration
- **Port**: 5000 (required for Replit webview)
- **Host**: 0.0.0.0 (allows proxy access)
- **HMR**: Configured for port 5000

### Workflow
- **Command**: `npm run dev`
- **Type**: Web preview (webview)
- **Port**: 5000

## Key Features
- Hybrid compression using LZW + Huffman algorithms (currently simulated)
- User authentication system
- File upload with drag-and-drop support
- Compression analytics and statistics
- Compression history tracking
- Responsive design with Tailwind CSS

## Recent Changes
- **2025-11-04**: Initial Replit setup
  - Configured Vite for port 5000 with proper host settings
  - Fixed ESM module issues with __dirname
  - Set up development workflow
  - Added project documentation

## Future Improvements
- Real backend implementation for actual compression
- Database integration for user data persistence
- Real-time progress for large files
- Support for additional file types
- Unit and integration testing
