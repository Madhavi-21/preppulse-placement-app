import React, { useState } from 'react';
import {
  BarChart3,
  BookOpen,
  BookOpenCheck,
  Compass,
  GraduationCap,
  Menu,
  Mic,
  Moon,
  Sun,
  X,
} from 'lucide-react';
import type { AppView } from '../../types/placement';

interface AppShellProps {
  activeView: AppView;
  onNavigate: (view: AppView) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  targetRole: string;
  bookmarkCount: number;
  revisedProgress?: string;
  children: React.ReactNode;
}

const NAV_ITEMS: Array<{
  id: AppView;
  label: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  {
    id: 'dashboard',
    label: 'Readiness',
    subtitle: 'Dashboard & weak spots',
    icon: Compass,
  },
  {
    id: 'learn',
    label: 'Learn',
    subtitle: 'Study guides & formulas',
    icon: BookOpen,
  },
  {
    id: 'exam',
    label: 'Exam Engine',
    subtitle: 'Timed & practice tests',
    icon: BookOpenCheck,
  },
  {
    id: 'interview',
    label: 'Interview Studio',
    subtitle: 'HR, Tech & GD speaking',
    icon: Mic,
  },
  {
    id: 'analytics',
    label: 'History & Saved',
    subtitle: 'Attempts, logs & bookmarks',
    icon: BarChart3,
  },
];

export const AppShell: React.FC<AppShellProps> = ({
  activeView,
  onNavigate,
  theme,
  onToggleTheme,
  targetRole,
  bookmarkCount,
  revisedProgress,
  children,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSelect = (view: AppView) => {
    onNavigate(view);
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      {/* Top Mobile Header */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200 bg-white/90 px-4 py-3 backdrop-blur dark:border-slate-800 dark:bg-slate-900/90 lg:hidden">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-bold tracking-tight">PrepPulse</p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Campus Placement Studio
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle theme"
            className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="border-b border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900 lg:hidden">
          <nav className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition ${
                    active
                      ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
                      : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/70'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon className="h-4 w-4" />
                    <span className="text-sm font-semibold">{item.label}</span>
                  </span>
                  {item.id === 'learn' && revisedProgress && (
                    <span className="rounded-full bg-slate-200 px-2 py-0.5 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                      {revisedProgress}
                    </span>
                  )}
                  {item.id === 'analytics' && bookmarkCount > 0 && (
                    <span className="rounded-full bg-slate-200 px-2 py-0.5 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                      {bookmarkCount}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      )}

      <div className="mx-auto flex max-w-7xl">
        {/* Desktop Sidebar */}
        <aside className="sticky top-0 hidden h-screen w-68 shrink-0 flex-col justify-between border-r border-slate-200 bg-white px-4 py-6 dark:border-slate-800 dark:bg-slate-900 lg:flex">
          <div>
            <div className="mb-8 flex items-center gap-3 px-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <h1 className="text-base font-bold tracking-tight">PrepPulse</h1>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Engineering Placement Prep
                </p>
              </div>
            </div>

            <nav className="space-y-1.5">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = activeView === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelect(item.id)}
                    className={`group flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-left transition ${
                      active
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/70'
                    }`}
                  >
                    <Icon
                      className={`h-4 w-4 shrink-0 ${
                        active
                          ? 'text-white'
                          : 'text-slate-400 group-hover:text-slate-700 dark:text-slate-500 dark:group-hover:text-slate-200'
                      }`}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold">{item.label}</span>
                        {item.id === 'learn' && revisedProgress && (
                          <span
                            className={`rounded-full px-1.5 py-0.5 text-[11px] font-medium ${
                              active
                                ? 'bg-indigo-500 text-white'
                                : 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                            }`}
                          >
                            {revisedProgress}
                          </span>
                        )}
                        {item.id === 'analytics' && bookmarkCount > 0 && (
                          <span
                            className={`rounded-full px-1.5 py-0.5 text-[11px] font-medium ${
                              active
                                ? 'bg-indigo-500 text-white'
                                : 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                            }`}
                          >
                            {bookmarkCount}
                          </span>
                        )}
                      </div>
                      <p
                        className={`truncate text-[11px] ${
                          active
                            ? 'text-indigo-100'
                            : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {item.subtitle}
                      </p>
                    </div>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="space-y-3 border-t border-slate-200 pt-4 dark:border-slate-800">
            <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800/60">
              <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                Target Track
              </p>
              <p className="mt-0.5 truncate text-xs font-semibold text-slate-700 dark:text-slate-200">
                {targetRole}
              </p>
            </div>

            <button
              type="button"
              onClick={onToggleTheme}
              className="flex w-full items-center justify-between rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <span>{theme === 'dark' ? 'Dark Mode' : 'Light Mode'}</span>
              {theme === 'dark' ? (
                <Moon className="h-4 w-4 text-indigo-400" />
              ) : (
                <Sun className="h-4 w-4 text-amber-500" />
              )}
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {children}
        </main>
      </div>
    </div>
  );
};
