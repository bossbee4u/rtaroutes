'use client';

import React, { ReactNode } from 'react';

interface AppShellProps {
  children: ReactNode;
  sidebar?: ReactNode;
  header?: ReactNode;
  footer?: ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({
  children,
  sidebar,
  header,
  footer,
}) => {
  return (
    <div className="flex h-screen flex-col bg-background text-foreground dark:bg-dark-background dark:text-dark-foreground">
      {/* Header */}
      {header && (
        <header className="border-b border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-950">
          {header}
        </header>
      )}

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        {sidebar && (
          <aside className="w-64 border-r border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-gray-900">
            {sidebar}
          </aside>
        )}

        {/* Main */}
        <main className="flex-1 overflow-auto">
          <div className="container mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
            {children}
          </div>
        </main>
      </div>

      {/* Footer */}
      {footer && (
        <footer className="border-t border-gray-200 bg-white py-6 dark:border-gray-800 dark:bg-gray-950">
          {footer}
        </footer>
      )}
    </div>
  );
};
