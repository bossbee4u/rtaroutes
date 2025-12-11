# Next.js + TypeScript Scaffold

A fully configured Next.js 16 workspace with TypeScript, TailwindCSS, ESLint, Prettier, Husky, and Supabase integration.

## Features

✨ **Next.js 16** with App Router and TypeScript strict mode  
🎨 **TailwindCSS 4** with dark mode support  
✅ **ESLint & Prettier** for code quality and formatting  
🪝 **Husky** with lint-staged for pre-commit hooks  
🔐 **Supabase** client with auth and data fetching helpers  
🌍 **Internationalization** ready with RTL support for Arabic  
🎭 **Zustand** stores for state management (session, settings, network)  
🏗️ **Component library** with AppShell, Container, and Button  
🔌 **Provider architecture** for themes, localization, and authentication  
📝 **Environment variable schema** validation using Zod

## Project Structure

```
src/
├── app/                 # Next.js App Router pages
├── components/          # Shared React components
├── config/              # Configuration files (env schema)
├── hooks/               # Custom React hooks
├── lib/
│   ├── supabase.ts      # Supabase client helpers
│   └── stores/          # Zustand stores (session, settings, network)
├── providers/           # React providers (theme, auth, localization)
└── utils/               # Utility functions
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn or pnpm

### Installation

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Set up environment variables:**

   Create a `.env.local` file in the root directory:

   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_google_maps_key
   ```

3. **Run the development server:**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) to see the app.

## Available Scripts

- **`npm run dev`** - Start the development server
- **`npm run build`** - Build the project for production
- **`npm start`** - Start the production server
- **`npm run lint`** - Run ESLint
- **`npm run lint:fix`** - Fix ESLint issues
- **`npm run format`** - Format code with Prettier
- **`npm run type-check`** - Check TypeScript types

## Development Workflow

### Code Formatting & Linting

The project uses ESLint and Prettier with Husky pre-commit hooks to ensure code quality:

```bash
# Manual formatting
npm run format

# Manual linting with fixes
npm run lint:fix

# Type checking
npm run type-check
```

Pre-commit hooks will automatically format and lint staged files. If hooks fail, fix the issues before committing.

## Architecture

### State Management

Three main Zustand stores handle app state:

1. **`useSessionStore`** - User authentication state

   ```typescript
   const { user, isLoading } = useSessionStore();
   ```

2. **`useAppSettingsStore`** - Theme, language, and notifications

   ```typescript
   const { theme, language, rtl } = useAppSettingsStore();
   const notify = useNotification();
   ```

3. **`useNetworkStore`** - Online/offline status
   ```typescript
   const { isOnline } = useNetworkStore();
   ```

### Providers

Wrap your app with the `Providers` component in the root layout:

```typescript
<Providers>
  {children}
</Providers>
```

Available providers:

- **SessionProvider** - Handles user authentication
- **ThemeProvider** - Manages dark/light mode
- **LocalizationProvider** - Handles language and RTL
- **NetworkProvider** - Tracks connection status

### Hooks

Custom hooks for common functionality:

- **`useAuth()`** - Get current user and loading state
- **`useNetwork()`** - Get online/offline status
- **`useNotification()`** - Show notifications (success, error, warning, info)

### Supabase Integration

The `supabase` client is pre-configured with helpers:

```typescript
import { supabase, signIn, fetchData, insertData } from '@/lib/supabase';

// Authentication
const { data, error } = await signIn(email, password);

// Fetch data
const { data: users } = await fetchData('users', {
  select: 'id, email, name',
  limit: 10,
});

// Insert data
const { data: newUser } = await insertData('users', {
  email: 'user@example.com',
  name: 'John Doe',
});
```

## Environment Variables

Configure these variables in `.env.local`:

| Variable                          | Required | Description                 |
| --------------------------------- | -------- | --------------------------- |
| `NEXT_PUBLIC_SUPABASE_URL`        | ✅       | Your Supabase project URL   |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY`   | ✅       | Your Supabase anonymous key |
| `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` | ❌       | For Google Maps integration |

The schema is validated using Zod in `src/config/env.ts`.

## Customization

### Theme Colors

Edit `tailwind.config.ts` to customize colors:

```typescript
extend: {
  colors: {
    primary: { ... },
    secondary: { ... },
    success: { ... },
    error: { ... },
  },
}
```

### Components

Add new components in `src/components/` and export from `src/components/index.ts`.

### Hooks

Create custom hooks in `src/hooks/` for reusable logic.

## TypeScript Configuration

Strict TypeScript settings are enabled by default:

```json
{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "strictFunctionTypes": true,
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

## Deployment

### Vercel (Recommended)

```bash
npm run build
vercel deploy
```

### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY . .
RUN npm install
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## Contributing

1. Create a feature branch: `git checkout -b feature/your-feature`
2. Commit changes: `git commit -m "Add your feature"`
3. Push to branch: `git push origin feature/your-feature`
4. Open a pull request

## Troubleshooting

### Husky hooks not running

Reinitialize Husky:

```bash
npx husky install
```

### Environment variables not loading

Ensure your `.env.local` file exists in the root directory and restart the dev server.

### Build errors

```bash
# Clear Next.js cache
rm -rf .next

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Rebuild
npm run build
```

## License

MIT

## Support

For issues and questions, please open a GitHub issue or contact the development team.

---

**Happy coding! 🚀**
