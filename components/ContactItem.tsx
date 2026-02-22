import { LucideIcon } from "lucide-react";

interface ContactItemProps {
  icon: LucideIcon;
  title: string;
  value: string;
}

export default function ContactItem({
  icon: Icon,
  title,
  value,
}: ContactItemProps) {
  return (
    <div className="flex items-start gap-4 rounded-2xl border border-border/70 bg-background/35 p-4 transition duration-300 hover:bg-background/55">
      <div className="rounded-full bg-primary/12 p-3 text-primary">
        <Icon className="size-4" />
      </div>

      <div className="space-y-1">
        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          {title}
        </p>
        <p className="text-sm font-medium text-foreground/95">{value}</p>
      </div>
    </div>
  );
}
