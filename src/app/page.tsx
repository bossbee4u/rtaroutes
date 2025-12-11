'use client';

import { AppShell, Container, Button } from '@/components';
import { useSessionStore } from '@/lib/stores/sessionStore';
import { useAppSettingsStore } from '@/lib/stores/appSettingsStore';
import { useNetworkStore } from '@/lib/stores/networkStore';

export default function Home() {
  const { user } = useSessionStore();
  const { theme, language } = useAppSettingsStore();
  const { isOnline } = useNetworkStore();

  return (
    <AppShell
      header={
        <div className="flex items-center justify-between px-6 py-4">
          <h1 className="text-2xl font-bold">Next.js App</h1>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600 dark:text-gray-400">
              {isOnline ? '🟢 Online' : '🔴 Offline'}
            </span>
          </div>
        </div>
      }
    >
      <Container>
        <div className="space-y-8">
          <section className="space-y-4">
            <h2 className="text-3xl font-bold">Welcome to Your Project</h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              This is a fully configured Next.js + TypeScript workspace with
              TailwindCSS, ESLint, Prettier, and Husky.
            </p>
          </section>

          <section className="space-y-4">
            <h3 className="text-xl font-semibold">App Status</h3>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-lg border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-950">
                <p className="text-sm text-gray-600 dark:text-gray-400">User</p>
                <p className="text-lg font-semibold">
                  {user ? user.email : 'Not logged in'}
                </p>
              </div>
              <div className="rounded-lg border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-950">
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Theme
                </p>
                <p className="text-lg font-semibold capitalize">{theme}</p>
              </div>
              <div className="rounded-lg border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-950">
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Language
                </p>
                <p className="text-lg font-semibold capitalize">{language}</p>
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <h3 className="text-xl font-semibold">Features</h3>
            <ul className="space-y-2">
              <li className="flex items-center gap-2">
                <span>✓</span> Next.js 16 with App Router
              </li>
              <li className="flex items-center gap-2">
                <span>✓</span> TypeScript with strict mode
              </li>
              <li className="flex items-center gap-2">
                <span>✓</span> TailwindCSS with dark mode
              </li>
              <li className="flex items-center gap-2">
                <span>✓</span> ESLint & Prettier
              </li>
              <li className="flex items-center gap-2">
                <span>✓</span> Husky pre-commit hooks
              </li>
              <li className="flex items-center gap-2">
                <span>✓</span> Supabase integration
              </li>
              <li className="flex items-center gap-2">
                <span>✓</span> Context/Provider architecture
              </li>
              <li className="flex items-center gap-2">
                <span>✓</span> RTL support for Arabic
              </li>
            </ul>
          </section>

          <section className="space-y-4">
            <h3 className="text-xl font-semibold">Components</h3>
            <div className="flex flex-wrap gap-4">
              <Button variant="primary" size="md">
                Primary Button
              </Button>
              <Button variant="secondary" size="md">
                Secondary Button
              </Button>
              <Button variant="outline" size="md">
                Outline Button
              </Button>
              <Button variant="ghost" size="md">
                Ghost Button
              </Button>
            </div>
          </section>

          <section className="space-y-4">
            <h3 className="text-xl font-semibold">Next Steps</h3>
            <ol className="space-y-2 pl-5 list-decimal">
              <li>Configure your environment variables (.env.local)</li>
              <li>Set up your Supabase project</li>
              <li>Customize the theme and components</li>
              <li>Add your feature routes</li>
              <li>Deploy your application</li>
            </ol>
          </section>
        </div>
      </Container>
    </AppShell>
  );
}
