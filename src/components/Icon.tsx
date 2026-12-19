import {
  AlarmClock, BadgeCheck, BellOff, CalendarX, FileQuestion, FolderLock, FolderSearch, Gauge, GitCommitHorizontal,
  Hourglass, LayoutGrid, Link2, MessagesSquare, PieChart, ScanSearch, Send, ShieldCheck, Stamp, UserPlus, Users,
  CalendarCheck, Filter, Megaphone,
  type LucideIcon,
} from 'lucide-react'

const map: Record<string, LucideIcon> = {
  AlarmClock, BadgeCheck, BellOff, CalendarX, FileQuestion, FolderLock, FolderSearch, Gauge, GitCommitHorizontal,
  Hourglass, LayoutGrid, Link2, MessagesSquare, PieChart, ScanSearch, Send, ShieldCheck, Stamp, UserPlus, Users,
  CalendarCheck, Filter, Megaphone,
}

export function Icon({ name, className, strokeWidth = 1.7 }: { name?: string; className?: string; strokeWidth?: number }) {
  const C = (name && map[name]) || BadgeCheck
  return <C className={className} strokeWidth={strokeWidth} />
}
