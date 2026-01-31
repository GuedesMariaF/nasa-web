import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { addDays, differenceInDays, format, parseISO } from "date-fns";
import { FilterIcon } from "lucide-react";
import type { DateRange } from "react-day-picker";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { DatePickerWithRange } from "@/components/ui/date-range-picker"; 
import { Badge } from "@/components/ui/badge";

export function FilterAsteroids() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [open, setOpen] = useState(false);
  
 
  const [date, setDate] = useState<DateRange | undefined>();


  useEffect(() => {
    const startParam = searchParams.get("start_date");
    const endParam = searchParams.get("end_date");

    if (startParam && endParam) {
      setDate({
        from: parseISO(startParam),
        to: parseISO(endParam),
      });
    } else {
     
      setDate({
        from: new Date(),
        to: addDays(new Date(), 5),
      });
    }
  }, [searchParams, open]);


  const daysSelected = date?.from && date?.to 
    ? differenceInDays(date.to, date.from) 
    : 0;
  const isRangeValid = daysSelected <= 7 && daysSelected >= 0;


  function handleApplyFilter() {
    if (!date?.from || !date?.to || !isRangeValid) return;

  
    setSearchParams((state) => {
      if (date.from) state.set("start_date", format(date.from, "yyyy-MM-dd"));
      if (date.to) state.set("end_date", format(date.to, "yyyy-MM-dd"));
      return state;
    });

    setOpen(false); 
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="gap-2">
          <FilterIcon className="h-4 w-4" />
          Filtros
          {searchParams.get("start_date") && (
            <Badge variant="secondary" className="ml-1 h-5 px-1 text-[10px]">
              Ativo
            </Badge>
          )}
        </Button>
      </DialogTrigger>
      
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Filtrar por Período</DialogTitle>
          <DialogDescription>
            Selecione um intervalo de datas para buscar (Máx: 7 dias).
          </DialogDescription>
        </DialogHeader>
        
        <div className="grid gap-4 py-4">
          <div className="flex flex-col gap-2">
            <span className="text-sm font-medium">Intervalo:</span>
            
          
            <DatePickerWithRange date={date} setDate={setDate} />
            
            {!isRangeValid && (
              <span className="text-xs text-red-500 font-medium mt-1">
                Intervalo de {daysSelected} dias excede o limite da NASA.
              </span>
            )}
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>Cancelar</Button>

          <Button onClick={handleApplyFilter} disabled={!isRangeValid || !date?.from || !date?.to}>
            Aplicar Filtros
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}