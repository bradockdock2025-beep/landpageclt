"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Star, 
  Quote, 
  Building2, 
  Truck, 
  Factory,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import { useState } from "react";

const Testimonials = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      name: "Dr. António Silva",
      position: "CEO",
      company: "Mineração Katanga Ltd.",
      country: "🇨🇩 RDC",
      image: "/api/placeholder/80/80",
      rating: 5,
      quote: "O Corredor Lobito Digital revolucionou nossa operação. Reduzimos o tempo de exportação em 40% e aumentamos a transparência com nossos parceiros internacionais.",
      metrics: {
        improvement: "40%",
        metric: "Redução no tempo de trânsito"
      },
      industry: "Mineração",
      icon: <Factory className="w-5 h-5" />
    },
    {
      name: "Maria Fernandes",
      position: "Diretora de Logística",
      company: "TransAfrica Logistics",
      country: "🇦🇴 Angola",
      image: "/api/placeholder/80/80",
      rating: 5,
      quote: "A plataforma nos permitiu otimizar rotas e reduzir custos operacionais significativamente. A conformidade regulatória automatizada é um diferencial único.",
      metrics: {
        improvement: "25%",
        metric: "Redução de custos"
      },
      industry: "Logística",
      icon: <Truck className="w-5 h-5" />
    },
    {
      name: "John Mwamba",
      position: "Managing Director",
      company: "Copper Belt Trading Co.",
      country: "🇿🇲 Zâmbia",
      image: "/api/placeholder/80/80",
      rating: 5,
      quote: "Conseguimos expandir nosso mercado para novos países com total segurança jurídica. A plataforma facilita toda a documentação e rastreamento.",
      metrics: {
        improvement: "3x",
        metric: "Expansão de mercados"
      },
      industry: "Comércio",
      icon: <Building2 className="w-5 h-5" />
    },
    {
      name: "Sarah Kimaro",
      position: "Export Manager",
      company: "East Africa Commodities",
      country: "🇹🇿 Tanzânia",
      image: "/api/placeholder/80/80",
      rating: 5,
      quote: "A integração regional nunca foi tão eficiente. Processamos mais de 200 transações por mês com total rastreabilidade e conformidade.",
      metrics: {
        improvement: "200+",
        metric: "Transações mensais"
      },
      industry: "Exportação",
      icon: <Building2 className="w-5 h-5" />
    }
  ];

  const successMetrics = [
    {
      title: "Empresas Ativas",
      value: "500+",
      description: "Operadores certificados na plataforma",
      color: "text-blue-600"
    },
    {
      title: "Satisfação do Cliente",
      value: "98.5%",
      description: "Taxa de satisfação dos usuários",
      color: "text-green-600"
    },
    {
      title: "Tempo Médio Poupado",
      value: "35%",
      description: "Redução no tempo de processamento",
      color: "text-purple-600"
    },
    {
      title: "Conformidade",
      value: "100%",
      description: "Taxa de conformidade regulatória",
      color: "text-orange-600"
    }
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const current = testimonials[currentTestimonial];

  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4 text-blue-700 border-blue-300">
            Casos de Sucesso
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Transformando Negócios Regionais
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Descubra como empresas líderes estão revolucionando suas operações 
            com o Corredor Lobito Digital
          </p>
        </div>

        {/* Main Testimonial */}
        <div className="max-w-5xl mx-auto mb-16">
          <Card className="bg-white shadow-lg border-0 rounded-2xl overflow-hidden">
            <CardContent className="p-0">
              <div className="flex items-center gap-8 p-8">
                {/* Navigation Left */}
                <button
                  onClick={prevTestimonial}
                  className="flex-shrink-0 w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
                >
                  <ChevronLeft className="w-5 h-5 text-gray-600" />
                </button>

                {/* Profile Image */}
                <div className="flex-shrink-0">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-400 to-purple-600 flex items-center justify-center text-white font-bold text-xl shadow-lg">
                    {current.name.split(' ').map(n => n[0]).join('')}
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  {/* Name and Title */}
                  <div className="mb-4">
                    <h3 className="text-lg font-bold text-gray-900 mb-1">
                      {current.name}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {current.position} at {current.company}
                    </p>
                  </div>

                  {/* Quote */}
                  <blockquote className="text-gray-700 text-base leading-relaxed">
                    "{current.quote}"
                  </blockquote>

                  {/* Metrics Badge */}
                  <div className="mt-4 flex items-center gap-3">
                    <Badge variant="secondary" className="bg-blue-50 text-blue-700 border-blue-200">
                      {current.metrics.improvement} {current.metrics.metric}
                    </Badge>
                    <span className="text-sm text-gray-500">{current.country}</span>
                  </div>
                </div>

                {/* Navigation Right */}
                <button
                  onClick={nextTestimonial}
                  className="flex-shrink-0 w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
                >
                  <ChevronRight className="w-5 h-5 text-gray-600" />
                </button>
              </div>

              {/* Dots Navigation */}
              <div className="flex justify-center gap-2 pb-6">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentTestimonial(index)}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      index === currentTestimonial ? 'bg-blue-600' : 'bg-gray-300'
                    }`}
                  />
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Success Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {successMetrics.map((metric, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className={`text-3xl font-bold mb-2 ${metric.color}`}>
                  {metric.value}
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{metric.title}</h3>
                <p className="text-sm text-gray-600">{metric.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

      
      </div>
    </section>
  );
};

export default Testimonials;
