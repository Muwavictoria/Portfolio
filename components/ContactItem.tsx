import { LucideIcon } from "lucide-react"

interface ContactItemProps {
    icon: LucideIcon
    title: string
    value: string
}

export default function ContactItem({
    icon: Icon,
    title,
    value}: ContactItemProps) {
  return (
    <div className="phone flex items-start gap-4 p-3 rounded-xl border bg-muted/40">

              {/* Icon */}
              <div className="p-3 rounded-full bg-primary/10">
              <Icon className="h-5 w-5 text-primary"/>
              </div>

              {/* Text Content */}
              <div className="space-y-1">
                <h4 className="text-sm text-muted-foreground  uppercase ">
                   {title}
                </h4>
                 <p className="text-sm font-semibold tracking-wi">
                {value}
              </p>
              </div>
              </div>
    
  )
}
