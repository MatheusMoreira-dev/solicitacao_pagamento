import {
  Combobox,
  ComboboxGroup,
  ComboboxInput,
} from "@/components/ui/combobox";

import { Button } from "@/components/ui/button";

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  Select,
  SelectTrigger,
  SelectGroup,
  SelectContent,
  SelectValue,
  SelectItem,
} from "@/components/ui/select";

import DatePickerWithRange from "@/components/DatePickerWithRange";
import { form } from "motion/react-client";

const unidades = [
  { cnpj: "123", nome: "Sede" },
  { cnpj: "456", nome: "NAS - Lagoa" },
  { cnpj: "789", nome: "NAS - Pediatria" },
  { cnpj: "534", nome: "HUC" },
];

const status = [
  { key: "em_aberto", label: "Em aberto", icon: "", badgeVariant: "" },
  { key: "cancelada", label: "Cancelada", icon: "", badgeVariant: "" },
  { key: "pago", label: "Pago", icon: "", badgeVariant: "" },
];

export default function FiltersPanel() {
  return (
    <form>
      <Card className="w-full max-w-5xl mx-auto shadow-xl">
        <CardContent className="grid grid-cols-3 gap-4">
          {/*Combobox do prestador*/}
          <Combobox>
            <ComboboxInput
              placeholder="Buscar por prestador..."
              className="col-span-3"
            />
          </Combobox>

          {/*Select Unidades */}
          <Select items={unidades}>
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>

            <SelectContent>
              <SelectGroup>
                {unidades.map((item) => (
                  <SelectItem key={item.cnpj} value={item.nome}>
                    {item.nome}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>

          {/*Select Status*/}
          <Select items={status}>
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>

            <SelectContent>
              <SelectGroup>
                {status.map((item) => (
                  <SelectItem key={item.key} value={item.label}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>

          {/*Intervalor de datas */}
          <DatePickerWithRange />
        </CardContent>

        <CardFooter className="mt-5">
          <div className="w-full max-w-sm mx-auto flex gap-2">
            <Button variant="outline" className="flex-1 w-full">
              Limpar
            </Button>

            <Button className="flex-2 w-full">Buscar</Button>
          </div>
        </CardFooter>
      </Card>
    </form>
  );
}
