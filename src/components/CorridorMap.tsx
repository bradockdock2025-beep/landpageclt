"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Ship, Train, Truck, Building2, Users, TrendingUp } from "lucide-react"

const CorridorMap = () => {
  const [isLoaded, setIsLoaded] = useState(false)
  const [activeCity, setActiveCity] = useState<string | null>(null)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  // City data with coordinates relative to the map
  const cities = [
    {
      id: "lobito",
      name: "Lobito",
      country: "Angola",
      type: "port",
      position: { left: "12%", top: "52%" },
      description: "Porto principal do Corredor Lobito",
      stats: { cargo: "2.1M ton", connections: "Internacional" }
    },
    {
      id: "luanda",
      name: "Luanda",
      country: "Angola", 
      type: "capital",
      position: { left: "12%", top: "32%" },
      description: "Capital de Angola",
      stats: { population: "8.3M", status: "Hub Administrativo" }
    },
    {
      id: "huambo",
      name: "Huambo",
      country: "Angola",
      type: "city",
      position: { left: "18%", top: "62%" },
      description: "Centro de distribuição terrestre",
      stats: { elevation: "1,700m", role: "Distribuição" }
    },
    {
      id: "cuito",
      name: "Cuito",
      country: "Angola",
      type: "city", 
      position: { left: "22%", top: "52%" },
      description: "Ponto de conexão ferroviária",
      stats: { railways: "3 linhas", cargo: "850K ton" }
    },
    {
      id: "luena",
      name: "Luena",
      country: "Angola",
      type: "city",
      position: { left: "28%", top: "55%" },
      description: "Centro logístico regional",
      stats: { storage: "500K m³", facilities: "12 armazéns" }
    },
    {
      id: "mucussuje",
      name: "Mucussuje",
      country: "Angola/RDC",
      type: "border",
      position: { left: "32%", top: "48%" },
      description: "Fronteira Angola-RDC",
      stats: { crossings: "2.5K/dia", customs: "24h" }
    },
    {
      id: "luau",
      name: "Luau",
      country: "Angola/RDC", 
      type: "border",
      position: { left: "35%", top: "42%" },
      description: "Posto fronteiriço principal",
      stats: { trade: "$1.2B", processing: "Automatizado" }
    },
    {
      id: "kolwezi",
      name: "Kolwezi",
      country: "RDC",
      type: "mining",
      position: { left: "42%", top: "42%" },
      description: "Centro de mineração de cobre",
      stats: { copper: "400K ton", cobalt: "25K ton" }
    },
    {
      id: "calombo",
      name: "Calombo",
      country: "RDC",
      type: "city",
      position: { left: "38%", top: "48%" },
      description: "Hub de processamento",
      stats: { processing: "300K ton", workers: "15K" }
    },
    {
      id: "lubumbashi",
      name: "Lubumbashi",
      country: "RDC/Zâmbia",
      type: "major",
      position: { left: "52%", top: "48%" },
      description: "Principal centro econômico da região",
      stats: { gdp: "$2.8B", population: "2.5M" }
    }
  ]

  const getCityIcon = (type: string) => {
    switch (type) {
      case "port": return <Ship className="w-4 h-4" />
      case "capital": return <Building2 className="w-4 h-4" />
      case "mining": return <TrendingUp className="w-4 h-4" />
      case "border": return <Users className="w-4 h-4" />
      case "major": return <Building2 className="w-4 h-4" />
      default: return <MapPin className="w-4 h-4" />
    }
  }

  const getCityColor = (type: string) => {
    switch (type) {
      case "port": return "bg-blue-500"
      case "capital": return "bg-purple-500" 
      case "mining": return "bg-orange-500"
      case "border": return "bg-green-500"
      case "major": return "bg-red-500"
      default: return "bg-gray-500"
    }
  }

  return (
    <section className="py-16 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className={`text-center mb-12 transform transition-all duration-1000 ease-out ${
          isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Mapa do Corredor Lobito Digital
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Conectando Angola, RDC e Zâmbia através de uma rede integrada de transporte e logística
          </p>
        </div>

        {/* Map Container */}
        <div className={`relative max-w-6xl mx-auto transform transition-all duration-1200 delay-300 ease-out ${
          isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}>
          <Card className="overflow-hidden shadow-2xl border-0">
            <CardContent className="p-0">
              {/* Map Background */}
              <div className="relative w-full h-[600px] bg-gradient-to-br from-blue-100 to-blue-200">
                {/* Map Image Placeholder - You'll need to save the actual image */}
                <div 
                  className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 400'%3E%3Crect width='800' height='400' fill='%23e2e8f0'/%3E%3Ctext x='400' y='200' text-anchor='middle' fill='%2364748b' font-size='24' font-family='Arial'%3ELobito Corridor Map%3C/text%3E%3C/svg%3E")`
                  }}
                />
                
                {/* Interactive City Markers */}
                {cities.map((city, index) => (
                  <div
                    key={city.id}
                    className={`absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-300 ${
                      isLoaded ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
                    }`}
                    style={{ 
                      left: city.position.left, 
                      top: city.position.top,
                      transitionDelay: `${600 + index * 100}ms`
                    }}
                    onMouseEnter={() => setActiveCity(city.id)}
                    onMouseLeave={() => setActiveCity(null)}
                  >
                    {/* City Marker */}
                    <div className={`
                      w-8 h-8 rounded-full ${getCityColor(city.type)} 
                      flex items-center justify-center text-white shadow-lg
                      hover:scale-125 transition-transform duration-300
                      ${activeCity === city.id ? 'ring-4 ring-white ring-opacity-50' : ''}
                    `}>
                      {getCityIcon(city.type)}
                    </div>
                    
                    {/* City Label */}
                    <div className="absolute top-10 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
                      <Badge 
                        variant="secondary" 
                        className="bg-white/90 text-gray-800 shadow-md hover:bg-white transition-colors duration-300"
                      >
                        {city.name}
                      </Badge>
                    </div>

                    {/* City Info Card */}
                    {activeCity === city.id && (
                      <div className="absolute top-12 left-1/2 transform -translate-x-1/2 z-10 mt-4">
                        <Card className="w-64 shadow-xl border-0 bg-white/95 backdrop-blur-sm">
                          <CardHeader className="pb-3">
                            <CardTitle className="text-sm font-semibold flex items-center gap-2">
                              {getCityIcon(city.type)}
                              {city.name}, {city.country}
                            </CardTitle>
                          </CardHeader>
                          <CardContent className="pt-0">
                            <p className="text-xs text-gray-600 mb-3">{city.description}</p>
                            <div className="space-y-1">
                              {Object.entries(city.stats).map(([key, value]) => (
                                <div key={key} className="flex justify-between text-xs">
                                  <span className="text-gray-500 capitalize">{key}:</span>
                                  <span className="font-medium text-gray-800">{value}</span>
                                </div>
                              ))}
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    )}
                  </div>
                ))}

                {/* Route Lines Animation */}
                <div className="absolute inset-0 pointer-events-none">
                  {/* Main Railway Route */}
                  <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <path
                      d="M12,52 Q18,62 22,52 Q28,55 32,48 Q35,42 42,42 Q52,48 52,48"
                      stroke="#ef4444"
                      strokeWidth="0.3"
                      strokeDasharray="2,1"
                      fill="none"
                      className="animate-pulse"
                    />
                    <path
                      d="M35,42 Q38,48 42,42"
                      stroke="#3b82f6"
                      strokeWidth="0.3"
                      strokeDasharray="1,1"
                      fill="none"
                      className="animate-pulse"
                      style={{ animationDelay: '1s' }}
                    />
                  </svg>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Legend */}
          <div className={`mt-8 grid grid-cols-2 md:grid-cols-5 gap-4 transform transition-all duration-1200 delay-600 ease-out ${
            isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}>
            {[
              { type: "port", label: "Portos", color: "bg-blue-500" },
              { type: "capital", label: "Capitais", color: "bg-purple-500" },
              { type: "mining", label: "Mineração", color: "bg-orange-500" },
              { type: "border", label: "Fronteiras", color: "bg-green-500" },
              { type: "major", label: "Centros", color: "bg-red-500" }
            ].map((item) => (
              <div key={item.type} className="flex items-center gap-2 bg-white rounded-lg p-3 shadow-sm">
                <div className={`w-4 h-4 rounded-full ${item.color}`} />
                <span className="text-sm font-medium text-gray-700">{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className={`mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 transform transition-all duration-1200 delay-900 ease-out ${
          isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}>
          <Card className="text-center hover:shadow-lg transition-shadow duration-300">
            <CardContent className="p-6">
              <Train className="w-12 h-12 text-blue-500 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-2">1,344 km</h3>
              <p className="text-gray-600">Extensão Total da Ferrovia</p>
            </CardContent>
          </Card>
          
          <Card className="text-center hover:shadow-lg transition-shadow duration-300">
            <CardContent className="p-6">
              <Truck className="w-12 h-12 text-green-500 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-2">3 Países</h3>
              <p className="text-gray-600">Angola, RDC e Zâmbia</p>
            </CardContent>
          </Card>
          
          <Card className="text-center hover:shadow-lg transition-shadow duration-300">
            <CardContent className="p-6">
              <TrendingUp className="w-12 h-12 text-orange-500 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-2">$4.2B</h3>
              <p className="text-gray-600">Volume de Comércio Anual</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}

export default CorridorMap
