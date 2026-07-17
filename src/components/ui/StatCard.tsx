import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: string;
  icon: LucideIcon;
  trend?: string;
  trendUp?: boolean;
  delay?: number;
}

export function StatCard({ label, value, icon: Icon, trend, trendUp, delay = 0 }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="card p-5 flex flex-col gap-4"
    >
      <div className="flex items-center justify-between">
        <span className="text-sm text-ink-muted">{label}</span>
        <div className="h-8 w-8 rounded-lg bg-magenta/10 border border-magenta/20 flex items-center justify-center">
          <Icon className="h-4 w-4 text-magenta" strokeWidth={2} />
        </div>
      </div>
      <div className="flex items-end justify-between">
        <span className="font-display text-2xl font-semibold tracking-tight">{value}</span>
        {trend && (
          <span
            className={cn(
              "text-xs font-medium",
              trendUp ? "text-status-available" : "text-ink-muted"
            )}
          >
            {trend}
          </span>
        )}
      </div>
    </motion.div>
  );
}
