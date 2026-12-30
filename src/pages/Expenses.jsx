import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

import { Badge } from "@/components/ui/badge";

import { FaDollarSign } from "react-icons/fa";

import { Button } from "@/components/ui/button";

import {
  InputGroup,
  InputGroupInput,
  InputGroupAddon,
} from "@/components/ui/input-group";

import { PlusIcon, Search, X } from "lucide-react";

import ExpenseForm from "@/features/expense/components/ExpenseForm";
import ExpensePagination from "@/features/expense/components/ExpensePagination";
import FiltersPanel2 from "@/features/expense/components/FiltersPanel2";

import { useExpenses } from "@/features/expense/hooks/useExpenses";
import { useState } from "react";

function Expenses() {
  const ex = {
    prestador: { razaoSocial: "Matheus", nomeFantasia: "Balões" },
    paid: 1000,
    valorTotal: 100000,
  };

  //const expenses = new Array(20).fill(ex);

  const { expenses, loading, addExpense } = useExpenses();
  const [formOpen, setFormOpen] = useState(false);
  const [formPayment, setFormPayment] = useState(false);

  function handleFormOpen(open) {
    setFormOpen(open);
  }

  function handleFormPayment(open) {
    setFormPayment(open);
  }

  async function handleSubmit(values) {
    addExpense(values);
    setFormOpen(false);
  }

  return (
    <div>
      <div className="flex gap-6">
        <Card className="shadow-xl flex-3">
          <CardHeader className="flex gap-2 items-center">
            <FaDollarSign />

            <CardTitle>Despesas</CardTitle>

            <Badge>{expenses.length}</Badge>

            <Button
              className="ml-auto"
              size="lg"
              onClick={() => handleFormOpen(true)}
            >
              <PlusIcon></PlusIcon>
              Cadastrar
            </Button>
          </CardHeader>

          <CardContent>
            <div className="flex flex-col gap-6">
              <InputGroup className="max-w-lg">
                <InputGroupInput placeholder="Pesquisar por descrição..." />
                <InputGroupAddon>
                  <Search />
                </InputGroupAddon>
              </InputGroup>

              <ToggleGroup
                variant="outline"
                type="single"
                defaultValue="pendentes"
              >
                <ToggleGroupItem value="todas">Todas</ToggleGroupItem>
                <ToggleGroupItem value="pendentes">Pendentes</ToggleGroupItem>
                <ToggleGroupItem value="pagas">Pagas</ToggleGroupItem>
                <ToggleGroupItem value="canceladas">Canceladas</ToggleGroupItem>
              </ToggleGroup>

              <ExpensePagination
                expenses={expenses}
                loading={loading}
                handlePaymentRequest={handleFormPayment}
              />
            </div>
          </CardContent>
        </Card>

        <div className="max-h-64 flex-1 sticky top-16">
          <FiltersPanel2 />
        </div>
      </div>

      {/*Form cadastro de despesa*/}
      <Dialog open={formOpen} onOpenChange={handleFormOpen}>
        <DialogContent className={"max-w-2xl! w-full!"}>
          <DialogHeader>
            <DialogTitle className="text-primary-text font-bold text-xl">
              Cadastrar Despesa
            </DialogTitle>
          </DialogHeader>

          <ExpenseForm onSubmit={handleSubmit} />
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default Expenses;
