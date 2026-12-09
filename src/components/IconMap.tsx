import {
  Blocks,
  CalendarCheck,
  ClipboardList,
  Clock,
  FileSpreadsheet,
  FolderOpen,
  Globe,
  GlobeLock,
  Layers,
  Layout,
  MessageSquare,
  PackageCheck,
  PhoneMissed,
  ReceiptText,
  Repeat,
  ShieldCheck,
  Sparkles,
  Users,
  Workflow,
  Zap,
  type LucideProps,
} from "lucide-react";

const ICON_MAP: Record<string, React.ComponentType<LucideProps>> = {
  Blocks,
  CalendarCheck,
  ClipboardList,
  Clock,
  FileSpreadsheet,
  FolderOpen,
  Globe,
  GlobeLock,
  Layers,
  Layout,
  MessageSquare,
  PackageCheck,
  PhoneMissed,
  ReceiptText,
  Repeat,
  ShieldCheck,
  Sparkles,
  Users,
  Workflow,
  Zap,
};

interface DynamicIconProps extends LucideProps {
  name: string;
}

export function DynamicIcon({ name, ...props }: DynamicIconProps) {
  const Icon = ICON_MAP[name] || Blocks;
  return <Icon {...props} />;
}
