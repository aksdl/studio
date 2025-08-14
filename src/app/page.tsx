import { TaskManager } from '@/components/task-manager';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="sticky top-0 z-10 w-full bg-background/80 backdrop-blur-sm border-b">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <svg
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
              className="h-8 w-8 text-primary"
              fill="currentColor"
            >
              <path d="m10.25 2c-1.4137 0-2.61358 0.9416-3.03125 2.25h-1.46875c-0.41421 0-0.75 0.33579-0.75 0.75s0.33579 0.75 0.75 0.75h1.46875c0.41767 1.3084 1.61755 2.25 3.03125 2.25s2.6136-0.9416 3.0312-2.25h8.4688c0.4142 0 0.75-0.33579 0.75-0.75s-0.3358-0.75-0.75-0.75h-8.4688c-0.4176-1.3084-1.6175-2.25-3.0312-2.25zm0 1.5c0.69036 0 1.25 0.55964 1.25 1.25s-0.55964 1.25-1.25 1.25-1.25-0.55964-1.25-1.25 0.55964-1.25 1.25-1.25zm-4.5 7.5c-1.41372 0-2.61358 0.9416-3.03125 2.25h-1.46875c-0.41421 0-0.75 0.3358-0.75 0.75s0.33579 0.75 0.75 0.75h1.46875c0.41767 1.3084 1.61753 2.25 3.03125 2.25s2.6136-0.9416 3.0312-2.25h14.469c0.414 0 0.75-0.3358 0.75-0.75s-0.336-0.75-0.75-0.75h-14.469c-0.4176-1.3084-1.6176-2.25-3.0312-2.25zm0 1.5c0.69036 0 1.25 0.5596 1.25 1.25s-0.55964 1.25-1.25 1.25-1.25-0.5596-1.25-1.25 0.55964-1.25 1.25-1.25z"/>
            </svg>
            <h1 className="text-xl font-bold font-headline text-foreground">Taskify</h1>
          </div>
        </div>
      </header>
      <main className="flex-grow container mx-auto p-4 sm:p-6 md:p-8">
        <TaskManager />
      </main>
      <footer className="w-full bg-background/80 backdrop-blur-sm border-t">
        <div className="container mx-auto p-4 text-center text-sm text-muted-foreground">
          Built with 💜 by an AI assistant.
        </div>
      </footer>
    </div>
  );
}
