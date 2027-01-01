import {
  Combobox,
  ComboboxGroup,
  ComboboxChips,
  ComboboxChip,
  ComboboxValue,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxList,
  ComboboxItem,
} from "@/components/ui/combobox";

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";

import {
  Select,
  SelectTrigger,
  SelectGroup,
  SelectContent,
  SelectValue,
  SelectItem,
} from "@/components/ui/select";

import DatePickerWithRange from "@/components/DatePickerWithRange";

import { Badge } from "@/components/ui/badge";

import { Field, FieldContent, FieldLabel } from "@/components/ui/field";

import { FaFilter } from "react-icons/fa6";
import { useState } from "react";

import { Controller, useForm } from "react-hook-form";

const unidades = [
  { cnpj: null, nome: "Todas" },
  { cnpj: "123", nome: "Sede" },
  { cnpj: "456", nome: "NAS - Lagoa" },
  { cnpj: "789", nome: "NAS - Pediatria" },
  { cnpj: "534", nome: "HUC" },
];

const defaultValues = {
  prestadores: null,
  unidade: "Todas",
  dataCompetencia: null,
};

const nomes = ["Matheus", "Moreira", "Marcelino"];

export default function FiltersPanel2() {
  const { handleSubmit, control } = useForm({ defaultValues });

  return (
    <form>
      <Card className="shadow-xl">
        <CardHeader className="flex gap-2 items-center">
          <FaFilter />
          <CardTitle>Filtros</CardTitle>
          <Badge>{5}</Badge>
        </CardHeader>

        <CardContent>
          <div className="grid gap-6">
            {/*Combobox do prestador*/}
            <Controller
              name="prestadores"
              control={control}
              render={({ field, fieldState }) => (
                <Field className="col-span-full">
                  <FieldLabel>Prestador</FieldLabel>

                  <FieldContent>
                    <Combobox
                      multiple
                      items={nomes}
                      value={field.value}
                      onValueChange={field.onChange}
                    >
                      <ComboboxChips>
                        <ComboboxValue>
                          {field.value.map((item) => (
                            <ComboboxChip key={item} value={item}>
                              {item}
                            </ComboboxChip>
                          ))}
                        </ComboboxValue>

                        <ComboboxChipsInput placeholder="Buscar por prestador..." />
                      </ComboboxChips>

                      <ComboboxContent>
                        <ComboboxEmpty>
                          Nenhum resultado encontrado.
                        </ComboboxEmpty>

                        <ComboboxList>
                          {(item) => (
                            <ComboboxItem key={item} value={item}>
                              {item}
                            </ComboboxItem>
                          )}
                        </ComboboxList>
                      </ComboboxContent>
                    </Combobox>
                  </FieldContent>
                </Field>
              )}
            />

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

            {/*Intervalo de competência */}
            <Field>
              <FieldLabel>Data de Competência</FieldLabel>
              <FieldContent>
                <DatePickerWithRange />
              </FieldContent>
            </Field>
          </div>
        </CardContent>

        <CardFooter>
          <div className="w-full justify-end flex gap-2">
            <Button variant="outline">Limpar</Button>

            <Button type="submit" className="flex-2">
              Filtrar
            </Button>
          </div>
        </CardFooter>
      </Card>
    </form>
  );
}
