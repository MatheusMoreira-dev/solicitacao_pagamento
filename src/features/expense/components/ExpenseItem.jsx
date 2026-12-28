import {
  Item,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemHeader,
  ItemTitle,
  ItemActions,
} from "../../../components/ui/item";

import { Badge } from "../../../components/ui/badge";
import { ExpenseBadge } from "./ExpenseBadge";
import { FaRegTrashAlt } from "react-icons/fa";

import { Button } from "../../../components/ui/button";

import { formatarMoedaPTBR } from "@/services/utils";

function ExpenseItem({ expense, handlePaymentRequest }) {
  const paid = expense?.paid === expense?.valorTotal;

  return (
    <Item
      variant="outline"
      size="sm"
      className="relative hover:ring-1 hover:ring-secondary transition-transform duration-500 cursor-pointer"
    >
      <ItemHeader>
        <Badge variant="ghost" className="p-0">
          {expense.unidade?.nome || "SEDE"}
        </Badge>

        <ExpenseBadge status={"cancelada"} />
      </ItemHeader>

      <ItemContent>
        <ItemTitle>{expense.prestador?.razaoSocial}</ItemTitle>
        {!paid ? (
          <p className="text-muted-foreground text-sm">{`${formatarMoedaPTBR(expense.paid || 0)} de ${formatarMoedaPTBR(expense.valorTotal)}`}</p>
        ) : (
          <p className="text-muted-foreground text-sm">{`${formatarMoedaPTBR(expense.valorTotal)}`}</p>
        )}

        <ItemDescription className="mt-1">{expense.descricao}</ItemDescription>
      </ItemContent>

      <ItemFooter>
        <ItemActions className="justify-end w-full">
          <Button variant="destructive" size="icon">
            <FaRegTrashAlt />
          </Button>
        </ItemActions>
      </ItemFooter>
    </Item>
  );
}

export default ExpenseItem;
