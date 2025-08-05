# Overview

Kaypee Bakery is a modern bakery website built with React and Node.js, featuring an interactive menu system, online ordering capabilities, and customer testimonials. The application serves as a digital storefront for a traditional bakery in Jalandhar, India, allowing customers to browse products, place orders, and contact the business through multiple channels including WhatsApp integration.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The client-side is built using React with TypeScript, following a component-based architecture:
- **Framework**: React 18 with TypeScript for type safety
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management
- **Form Handling**: React Hook Form with Zod validation for type-safe forms
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom CSS variables for theming

The application uses a modular structure with separate pages, components, and utilities. The UI follows a bakery-themed design system with warm colors and custom fonts (Playfair Display, Inter, Dancing Script).

## Backend Architecture
The server follows a REST API pattern with Express.js:
- **Runtime**: Node.js with TypeScript using tsx for development
- **Framework**: Express.js for HTTP server and API routes
- **Development**: Vite integration for hot module replacement in development
- **Build Process**: esbuild for production bundling
- **Storage**: In-memory storage implementation with interface for future database integration

The backend implements a clean separation between route handlers and storage layer, making it easy to swap storage implementations.

## Data Storage Solutions
Currently uses an in-memory storage system with well-defined interfaces:
- **Storage Interface**: IStorage defines contracts for all data operations
- **Memory Implementation**: MemStorage class provides in-memory data persistence
- **Database Ready**: Drizzle ORM configured for PostgreSQL migration
- **Schema Definition**: Shared TypeScript schemas between client and server

The system is designed to easily transition from in-memory storage to PostgreSQL using Drizzle ORM, with all database schemas already defined.

## Authentication and Authorization
The application currently operates without authentication, focusing on public access for menu browsing and order submission. The architecture includes user schema definitions in preparation for future authentication implementation.

# External Dependencies

## Database Services
- **Neon Database**: PostgreSQL hosting service (configured but not yet implemented)
- **Drizzle ORM**: Database toolkit for TypeScript with PostgreSQL dialect
- **Connection Pooling**: @neondatabase/serverless for serverless database connections

## UI and Styling
- **shadcn/ui**: Pre-built component library based on Radix UI
- **Radix UI**: Headless UI components for accessibility and functionality
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Icon library for consistent iconography

## Communication Services
- **WhatsApp Business API**: Integrated for direct customer communication and order placement
- **Form Validation**: Zod for runtime type checking and validation

## Development Tools
- **Vite**: Build tool and development server
- **TypeScript**: Type checking and enhanced developer experience
- **ESBuild**: Fast JavaScript bundler for production builds
- **Replit Integration**: Development environment optimizations

## Third-party Assets
- **Unsplash**: High-quality images for menu items and gallery
- **Google Fonts**: Custom font loading for brand typography
- **Date-fns**: Date manipulation and formatting utilities

The application is optimized for deployment on Replit with specific configurations for the platform's environment and development workflow.