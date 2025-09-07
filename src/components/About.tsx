import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Package, DollarSign, Truck, FileCheck, Lock } from "lucide-react";
import LiveStats from "@/components/LiveStats";
import corridorImage from "@/assets/corredor1.jpg";

const About = () => {
  const features = [
    {
      icon: <Package className="w-8 h-8 text-primary" />,
      title: "Produtos & Serviços",
      description: "Catálogo unificado com padrões internacionais de qualidade"
    },
    {
      icon: <DollarSign className="w-8 h-8 text-secondary" />,
      title: "Preços Regulados",
      description: "Valores acordados pelos estados membros em USD"
    },
    {
      icon: <Truck className="w-8 h-8 text-accent" />,
      title: "Logística Integrada",
      description: "Rastreamento completo do Corredor de Lobito"
    },
    {
      icon: <FileCheck className="w-8 h-8 text-primary-glow" />,
      title: "Conformidade Fiscal",
      description: "Automatização de processos regulatórios por país"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-muted/20 to-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-secondary/10 text-secondary border-secondary/20">
            <Package className="w-4 h-4 mr-2" />
            Ecossistema Integrado
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Sobre a Plataforma
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          A Plataforma Digital Corredor do Lobito  conecta <span className="font-semibold text-primary">empresas, produtores,vendedores, Compradores Corporativos, clientes, operadores, despachantes, governos</span>.
          </p>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          A plataforma integra <span className="font-semibold text-muted-foreground ">produtos, serviços, preços, logística e  conformidade fiscal</span> em um só ecossistema.
          </p>
         
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {features.map((feature, index) => (
            <div key={index} className="bg-gradient-to-br from-slate-900 to-blue-900 text-white rounded-lg p-6 hover:bg-blue-400/10 transition-all duration-300 group">
              <div className="mb-4">
                <div className="text-orange-400 mb-3">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-bold text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-white text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
        {/* LiveStats */}
          <LiveStats />
      </div>
      
      {/* Call to Action - Full Width */}
      <div 
        className="relative bg-gradient-to-br from-slate-900 to-blue-900 text-white text-white py-16 px-8 text-center mt-16 bg-cover bg-center bg-no-repeat"
        
      >
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 to-blue-900 text-white"></div>
        <div className="container mx-auto relative z-10">
          <h3 className="text-3xl font-bold mb-4">
            Junte-se aos Líderes do Mercado
          </h3>
          <p className="text-white mb-8 max-w-2xl mx-auto text-lg">
            Transforme sua operação e expanda seus negócios com a plataforma mais confiável da região
          </p>
          <button className="bg-blue-900 hover:bg-white hover:text-blue-900 hover:border-blue-900 border-white text-white px-8 py-3 rounded-full font-semibold transition-colors shadow-lg hover:shadow-xl">
            Começar Agora
          </button>
        </div>
      </div>
    
    </section>
  );
};

export default About;