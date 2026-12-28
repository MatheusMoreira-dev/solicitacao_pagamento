import { Badge } from "@/components/ui/badge";
import { FaCheck, FaXmark } from "react-icons/fa6";

export const badges = {
  paga: { key: "paga", label: "Paga", icon: FaCheck, variant: "primary" },
  pendente: { key: "pendente", label: "Pendente", variant: "destructive" },
  cancelada: {
    key: "cancelada",
    label: "Cancelada",
    icon: FaXmark,
    variant: "destructive",
  },
};

export function ExpenseBadge({ status }) {
  const badge = badges[status];
  const Icon = badges?.[status]?.icon;

  return (
    badge && (
      <Badge variant={badge?.variant} className={badge?.className}>
        {Icon && <Icon />}
        {badge?.label}
      </Badge>
    )
  );
}
