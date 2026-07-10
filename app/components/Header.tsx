export default function Header() {
  return (
    <header className="border-b border-card-border bg-card-bg px-6 py-4 md:px-8">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-foreground sm:text-2xl">
            FocusForge
          </h2>
          <p className="text-sm text-muted">
            Plan smarter. Study better. Track your progress.
          </p>
        </div>
      </div>
    </header>
  );
}
