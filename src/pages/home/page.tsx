import { useState } from "react";
import { addDays, differenceInDays } from "date-fns";
import type { DateRange } from "react-day-picker";
import { TimelineRocket } from "../timeline-rockets"; 
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertTriangle } from "lucide-react";
import { FilterAsteroids } from "./filter";

export function HomePage() {

  const [date] = useState<DateRange | undefined>({
    from: new Date(),
    to: addDays(new Date(), 5),
  });


  const daysSelected = date?.from && date?.to 
    ? differenceInDays(date.to, date.from) 
    : 0;
  
  const isRangeValid = daysSelected <= 7;

  return (
    <div className="space-y-4 p-8 
    
    
    min-h-screen">
      <div className="mx-auto max-w-4xl flex flex-col gap-4">
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div>
                <h2 className="text-lg font-semibold">Período de Monitoramento</h2>
                <p className="text-sm text-muted-foreground">Selecione um intervalo de até 7 dias</p>
            </div>
            
          <FilterAsteroids/>
        </div>
        {!isRangeValid && (
           <Alert variant="destructive">
             <AlertTriangle className="h-4 w-4" />
             <AlertTitle>Intervalo muito longo ({daysSelected} dias)</AlertTitle>
             <AlertDescription>
               A API da NASA permite buscar no máximo 7 dias de cada vez. Por favor, diminua o intervalo.
             </AlertDescription>
           </Alert>
        )}
        {isRangeValid && (
            <TimelineRocket  />
        )}
        
      </div>
    </div>
  )
}