import { Card, CardContent } from "@/components/ui/card"
import { Heart, Sparkles, Users, Camera } from "lucide-react"

export function Services() {
  const services = [
    {
      icon: Heart,
      title: "Bodas",
      description:
        "Capturamos cada momento especial de tu día más importante, desde los preparativos hasta la celebración.",
      features: ["Ceremonia completa", "Sesión de pareja", "Recepción", "Álbum digital"],
    },
    {
      icon: Sparkles,
      title: "Quinceañeras",
      description:
        "Celebramos esta transición única con fotografías que reflejan la elegancia y la alegría del momento.",
      features: ["Sesión pre-evento", "Ceremonia religiosa", "Fiesta", "Retratos familiares"],
    },
    {
      icon: Users,
      title: "Eventos Corporativos",
      description: "Documentamos tus eventos empresariales con profesionalismo y discreción.",
      features: ["Conferencias", "Lanzamientos", "Celebraciones", "Retratos ejecutivos"],
    },
    {
      icon: Camera,
      title: "Sesiones Personalizadas",
      description: "Creamos experiencias fotográficas únicas adaptadas a tus necesidades específicas.",
      features: ["Retratos familiares", "Maternidad", "Graduaciones", "Aniversarios"],
    },
  ]

  return (
    <section id="servicios" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">Nuestros Servicios</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Especializados en capturar los momentos más importantes de tu vida con un enfoque artístico y profesional.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all duration-300 border-border/50">
              <CardContent className="p-6">
                <div className="mb-4">
                  <service.icon className="h-12 w-12 text-accent group-hover:scale-110 transition-transform duration-300" />
                </div>

                <h3 className="font-serif text-xl font-semibold text-foreground mb-3">{service.title}</h3>

                <p className="text-muted-foreground mb-4 leading-relaxed">{service.description}</p>

                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="text-sm text-muted-foreground flex items-center">
                      <div className="w-1.5 h-1.5 bg-accent rounded-full mr-2" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
