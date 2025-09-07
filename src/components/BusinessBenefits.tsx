"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Shield, 
  Clock, 
  DollarSign, 
  Globe, 
  TrendingUp,
  CheckCircle,
  ArrowRight,
  Zap,
  Users,
  BarChart3
} from "lucide-react";

const BusinessBenefits = () => {
  const mainBenefits = [
    {
      icon: <Clock className="w-12 h-12" />,
      title: "Redução de Tempo",
      subtitle: "Até 40% mais rápido",
      description: "Automatização de processos e documentação digital aceleram significativamente as operações comerciais",
      color: "from-blue-500 to-blue-600",
      stats: [
        { label: "Processamento de documentos", value: "5x mais rápido" },
        { label: "Aprovações regulatórias", value: "60% redução" },
        { label: "Tempo de trânsito", value: "12.5 dias média" }
      ]
    },
    {
      icon: <DollarSign className="w-12 h-12" />,
      title: "Redução de Custos",
      subtitle: "Economia de até 35%",
      description: "Otimização de rotas, redução de papelada e eliminação de intermediários desnecessários",
      color: "from-green-500 to-green-600",
      stats: [
        { label: "Custos operacionais", value: "-25%" },
        { label: "Taxas administrativas", value: "-50%" },
        { label: "Multas por não conformidade", value: "-90%" }
      ]
    },
    {
      icon: <Shield className="w-12 h-12" />,
      title: "Conformidade Total",
      subtitle: "100% regulamentado",
      description: "Garantia de conformidade com todas as regulamentações dos 4 países membros",
      color: "from-purple-500 to-purple-600",
      stats: [
        { label: "Taxa de conformidade", value: "99.8%" },
        { label: "Auditorias aprovadas", value: "100%" },
        { label: "Certificações válidas", value: "500+" }
      ]
    }
  ];

  const processSteps = [
    {
      step: "01",
      title: "Registro na Plataforma",
      description: "Cadastro simples e verificação de credenciais empresariais",
      icon: <Users className="w-6 h-6" />
    },
    {
      step: "02", 
      title: "Certificação Digital",
      description: "Obtenção automática de certificações regulatórias necessárias",
      icon: <Shield className="w-6 h-6" />
    },
    {
      step: "03",
      title: "Operação Integrada",
      description: "Gestão completa de logística, documentação e rastreamento",
      icon: <BarChart3 className="w-6 h-6" />
    },
    {
      step: "04",
      title: "Expansão Regional",
      description: "Acesso facilitado a mercados dos 4 países membros",
      icon: <Globe className="w-6 h-6" />
    }
  ];

  const keyFeatures = [
    "Rastreamento em tempo real",
    "Conformidade automática",
    "Documentação digital",
    "Suporte multilíngue",
    "Integração bancária",
    "Relatórios avançados",
    "API para sistemas ERP",
    "Suporte 24/7"
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
      

        {/* Process Flow */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-bold text-black  mb-4">
              Como Funciona
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Processo simples e eficiente para começar a operar na plataforma
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((step, index) => (
              <div key={index} className="relative">
                <Card className=" rounded-0 border bg-gradient-to-br from-slate-900 to-blue-900  text-center hover:shadow-lg transition-shadow  text-white ">
                  <CardContent className="p-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-slate-900 to-blue-900 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">
                      {step.step}
                    </div>
                    
                    <h4 className="font-bold text-white mb-2">{step.title}</h4>
                    <p className="text-sm text-white">{step.description}</p>
                  </CardContent>
                </Card>
                
                
              </div>
            ))}
          </div>
        </div>

      
     
      </div>
    </section>
  );
};

export default BusinessBenefits;
