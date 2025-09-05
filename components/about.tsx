import { Button } from "@/components/ui/button"
import { Award, Users, Camera, Heart } from "lucide-react"

export function About() {
  const stats = [
    { icon: Camera, number: "500+", label: "Eventos Capturados" },
    { icon: Heart, number: "200+", label: "Bodas Documentadas" },
    { icon: Users, number: "1000+", label: "Clientes Satisfechos" },
    { icon: Award, number: "8+", label: "Años de Experiencia" },
  ]

  return (
    <section id="sobre-mi" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6">Sobre Nuestro Estudio</h2>

            <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
              Con más de 8 años de experiencia en fotografía de eventos, nos especializamos en capturar los momentos más
              importantes de tu vida. Nuestro enfoque combina técnica profesional con sensibilidad artística para crear
              imágenes que trascienden el tiempo.
            </p>

            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              Creemos que cada evento es único y merece ser documentado con el cuidado y la atención que se merece.
              Desde la planificación hasta la entrega final, trabajamos contigo para asegurar que cada momento especial
              sea preservado para siempre.
            </p>

            <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
              Conoce Más Sobre Nosotros
            </Button>
          </div>

          {/* Image */}
          <div className="relative">
            <img
              src="/professional-photographer-at-work-wedding-event.png"
              alt="Fotógrafo profesional trabajando"
              className="w-full h-auto rounded-lg shadow-lg"
            />
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="flex justify-center mb-4">
                <stat.icon className="h-8 w-8 text-accent" />
              </div>
              <div className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-2">{stat.number}</div>
              <div className="text-muted-foreground text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
