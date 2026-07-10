interface StatsCardProps {
  icon: React.ReactNode;
  label: string;
  value: string | number;
}

export default function StatsCard({ icon, label, value }: StatsCardProps) {
  return (
    <article className="card-hover flex items-center gap-4 rounded-xl border border-card-border bg-card-bg p-5 backdrop-blur-sm">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-primary/20 to-accent-cyan/20 text-primary">
        <span aria-hidden="true">{icon}</span>
      </div>
      <div className="min-w-0">
        <p className="text-sm text-muted">{label}</p>
        <p className="truncate text-xl font-bold text-foreground">{value}</p>
      </div>
    </article>
  );
}
