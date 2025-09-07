import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Shield, Building, Eye, Users } from "lucide-react";
import CountryFlags from "./CountryFlags";

const Governance = () => {
 
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-5">
         
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Propriedade dos Estados Membros
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Plataforma regulada pela <span className="font-semibold text-primary">Comissão Executiva</span>, 
            com conformidade fiscal e regulatória assegurada pelos estados participantes.
          </p>
        </div>

       {/* Countries Representation */}
       <CountryFlags /> 
       

       
      </div>
    </section>
  );
};

export default Governance;