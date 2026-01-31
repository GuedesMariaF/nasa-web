// src/pages/timeline-rockets/index.tsx
import { useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { format, addDays } from "date-fns";
import { getFeed } from "@/api/get-feed";
import { Timeline, TimelineItem } from "@/components/ui/timeline";
import { Loader2, AlertTriangle, Rocket } from "lucide-react";
import { formatDate } from "@/utils/format-date"; 
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

export function TimelineRocket() {
  const [searchParams] = useSearchParams();


  const defaultStart = format(new Date(), "yyyy-MM-dd");
  const defaultEnd = format(addDays(new Date(), 5), "yyyy-MM-dd");

  const startDate = searchParams.get("start_date") || defaultStart;
  const endDate = searchParams.get("end_date") || defaultEnd;

  const { data, isLoading } = useQuery({
    queryKey: ['asteroids', startDate, endDate],
    queryFn: () => getFeed({ startDate, endDate }),
  });

  const asteroidList = data 
    ? Object.values(data.near_earth_objects).flat() 
    : [];

 
  asteroidList.sort((a, b) => 
    new Date(a.close_approach_data[0].close_approach_date).getTime() - 
    new Date(b.close_approach_data[0].close_approach_date).getTime()
  );

  if (isLoading) {
    return <div className="flex justify-center p-20"><Loader2 className="animate-spin" /></div>;
  }

  return (
     <div className="min-h-screen">
      <div className="mx-auto max-w-4xl">
 
        <div className="mb-8">
            <Card>
                <CardHeader className="pb-2 text-sm">Total no Período</CardHeader>
                <CardContent className="text-2xl font-bold">{data?.element_count || 0}</CardContent>
            </Card>
        </div>

        <Timeline>
          {asteroidList.map((ast, index) => {
      
             const isHazardous = ast.is_potentially_hazardous_asteroid;
             const dateString = ast.close_approach_data[0].close_approach_date;
           const dateRaw = new Date(`${dateString}T00:00:00`); 
           
          
           const isEven = index % 2 === 0;
             const distance = parseInt(ast.close_approach_data[0].miss_distance.kilometers).toLocaleString('pt-BR');
             const diameter = Math.round(ast.estimated_diameter.meters.estimated_diameter_max);

             return (
               <TimelineItem 
                 key={ast.id}
                 position={isEven ? "left" : "right"}
                 status={isHazardous ? "danger" : "default"}
                 icon={isHazardous ? <AlertTriangle size={16}/> : <Rocket size={16}/>}
                 title={ast.name.replace(/[()]/g, '')}
                 date={formatDate(dateRaw)}
                 description={
                    <div className={cn("mt-2 rounded-md border e p-4 shadow-sm text-left")}>
                       <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <p className="text-xs text-muted-foreground uppercase">Distância</p>
                            <p className="font-mono font-medium">{distance} km</p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground uppercase">Diâmetro</p>
                            <p className="font-mono font-medium">{diameter} m</p>
                          </div>
                       </div>
                       {isHazardous && <Badge variant="destructive" className="mt-2">Perigoso</Badge>}
                    </div>
                 }
               />
             )
          })}
        </Timeline>
      </div>
    </div>
  )
}