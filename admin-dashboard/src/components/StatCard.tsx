import Card from "./ui/Card";
import Icon from "./ui/Icon";
import type { IconName } from "./ui/Icon";

interface StatCardProps {
  label: string;
  value: number | string;
  hint?: string; // OPTIONAL: small text under the number
  icon: IconName;
}

function StatCard({ label, value, hint, icon }: StatCardProps) {
  return (
    <Card className="p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-600">{label}</p>
        <span className="flex size-9 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
          <Icon name={icon} className="size-5" />
        </span>
      </div>
      <p className="mt-3 text-3xl font-bold tracking-tight text-slate-900">{value}</p>
      {hint && <p className="mt-1 text-xs text-slate-500">{hint}</p>}
    </Card>
  );
}

export default StatCard;