import {
  Combobox,
  ComboboxGroup,
  ComboboxInput,
} from "@/components/ui/combobox";

import { Badge } from "@/components/ui/badge";

import { Button } from "@/components/ui/button";

import { Textarea } from "@/components/ui/textarea";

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

import { Field, FieldContent, FieldLabel } from "@/components/ui/field";

import { FaFilter } from "react-icons/fa";

const unidades = [
  { cnpj: null, nome: "Todas" },
  { cnpj: "123", nome: "Sede" },
  { cnpj: "456", nome: "NAS - Lagoa" },
  { cnpj: "789", nome: "NAS - Pediatria" },
  { cnpj: "534", nome: "HUC" },
];

const status = [
  { key: null, label: "Todos", icon: "", BadgeVariant: "" },
  { key: "em_aberto", label: "Em aberto", icon: "", badgeVariant: "" },
  { key: "cancelada", label: "Cancelada", icon: "", badgeVariant: "" },
  { key: "pago", label: "Pago", icon: "", badgeVariant: "" },
];

export default function FiltersPanel() {
  return (
    <form>
      <Card className="shadow-xl">
        <CardHeader className="flex items-center gap-2">
          <FaFilter />
          <CardTitle>Filtros</CardTitle>
          <Badge>5</Badge>
        </CardHeader>

        <CardContent className="grid grid-cols-3 gap-6">
          {/*Combobox do prestador*/}
          <Field className="col-span-full">
            <FieldLabel>Prestador</FieldLabel>

            <FieldContent>
              <Combobox>
                <ComboboxInput placeholder="Buscar por prestador..." />
              </Combobox>
            </FieldContent>
          </Field>

          {/*Select Unidades */}
          <Field>
            <FieldLabel>Unidade</FieldLabel>

            <FieldContent>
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
            </FieldContent>
          </Field>

          {/*Select Status*/}
          <Field>
            <FieldLabel>Status</FieldLabel>

            <FieldContent>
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
            </FieldContent>
          </Field>

          {/*Intervalo de competência */}
          <Field>
            <FieldLabel>Data de Competência</FieldLabel>
            <FieldContent>
              <DatePickerWithRange />
            </FieldContent>
          </Field>

          <Field className="col-span-full">
            <FieldLabel>Descrição</FieldLabel>
            <FieldContent>
              <Textarea className="max-h-16" />
            </FieldContent>
          </Field>
        </CardContent>

        <CardFooter className="mt-5">
          <div className="w-full justify-end flex gap-2">
            <Button variant="outline">Limpar</Button>

            <Button type="submit" className="w-60">
              Filtrar
            </Button>
          </div>
        </CardFooter>
      </Card>
    </form>
  );
}
