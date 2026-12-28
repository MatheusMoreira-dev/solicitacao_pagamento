import {
  Combobox,
  ComboboxGroup,
  ComboboxInput,
} from "@/components/ui/combobox";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import { Card, CardContent } from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";

import { Button } from "@/components/ui/button";

import { Textarea } from "@/components/ui/textarea";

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
import { useState } from "react";
import { badges, ExpenseBadge } from "./ExpenseBadge";

const unidades = [
  { cnpj: null, nome: "Todas" },
  { cnpj: "123", nome: "Sede" },
  { cnpj: "456", nome: "NAS - Lagoa" },
  { cnpj: "789", nome: "NAS - Pediatria" },
  { cnpj: "534", nome: "HUC" },
];

const status = Object.values(badges);

export default function FiltersPanel() {
  const [filters, setFilters] = useState({
    prestadorId: null,
    unidade: null,
    status: null,
    dataInicial: null,
    dataFinal: null,
    descricao: null,
  });

  function handleSetFilter(key, value) {
    const obj = { ...prev };
    obj[key] = value;
    setFilters(obj);
  }

  const enumarateFilters = Object.values(filters).filter(
    (v) => v != null,
  ).length;

  return (
    <Card className="shadow-xl">
      <CardContent>
        <Accordion className="bg-transparent border-none">
          <AccordionItem className="data-open:bg-transparent">
            <AccordionTrigger className="p-0">
              <div className="flex items-center gap-2">
                <FaFilter />
                <h1 className="font-heading text-base font-medium">Filtros</h1>
                {enumarateFilters > 0 && <Badge>{enumarateFilters}</Badge>}
              </div>
            </AccordionTrigger>

            <AccordionContent className="py-4">
              <form>
                <div>
                  <div className="grid grid-cols-3 gap-6">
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
                                  <ExpenseBadge status={item.key} />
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
                  </div>

                  <div className="mt-5">
                    <div className="w-full justify-end flex gap-2">
                      <Button variant="outline">Limpar</Button>

                      <Button type="submit" className="w-60">
                        Filtrar
                      </Button>
                    </div>
                  </div>
                </div>
              </form>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </CardContent>
    </Card>
  );
}
