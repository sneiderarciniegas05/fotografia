import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Phone, Mail, MapPin, Clock } from "lucide-react"

export function Contact() {
  return (
    <section id="contacto" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">Hablemos de Tu Evento</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Estamos aquí para hacer realidad la fotografía de tus sueños. Contáctanos y comencemos a planificar juntos
            tu sesión especial.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card>
            <CardContent className="p-8">
              <h3 className="font-serif text-2xl font-semibold text-foreground mb-6">Solicita Tu Cotización</h3>

              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Nombre</label>
                    <Input placeholder="Tu nombre completo" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Teléfono</label>
                    <Input placeholder="Tu número de teléfono" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Email</label>
                  <Input type="email" placeholder="tu@email.com" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Tipo de Evento</label>
                  <select className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground">
                    <option>Selecciona tu evento</option>
                    <option>Boda</option>
                    <option>Quinceañera</option>
                    <option>Evento Corporativo</option>
                    <option>Sesión Personal</option>
                    <option>Otro</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Fecha del Evento</label>
                  <Input type="date" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Cuéntanos sobre tu evento</label>
                  <Textarea
                    placeholder="Describe tu evento, ubicación, número de invitados, y cualquier detalle especial que quieras compartir..."
                    rows={4}
                  />
                </div>

                <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">Enviar Solicitud</Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="font-serif text-2xl font-semibold text-foreground mb-6">Información de Contacto</h3>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <Phone className="h-6 w-6 text-accent mt-1" />
                  <div>
                    <h4 className="font-medium text-foreground">Teléfono</h4>
                    <p className="text-muted-foreground">+52 (55) 1234-5678</p>
                    <p className="text-muted-foreground">+52 (55) 8765-4321</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Mail className="h-6 w-6 text-accent mt-1" />
                  <div>
                    <h4 className="font-medium text-foreground">Email</h4>
                    <p className="text-muted-foreground">info@estudiofotografico.com</p>
                    <p className="text-muted-foreground">contacto@estudiofotografico.com</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <MapPin className="h-6 w-6 text-accent mt-1" />
                  <div>
                    <h4 className="font-medium text-foreground">Ubicación</h4>
                    <p className="text-muted-foreground">
                      Av. Reforma 123, Col. Centro
                      <br />
                      Ciudad de México, CDMX 06000
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Clock className="h-6 w-6 text-accent mt-1" />
                  <div>
                    <h4 className="font-medium text-foreground">Horarios</h4>
                    <p className="text-muted-foreground">
                      Lunes - Viernes: 9:00 AM - 7:00 PM
                      <br />
                      Sábados: 10:00 AM - 6:00 PM
                      <br />
                      Domingos: Solo citas programadas
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA Card */}
            <Card className="bg-accent text-accent-foreground">
              <CardContent className="p-6 text-center">
                <h4 className="font-serif text-xl font-semibold mb-3">¿Listo para comenzar?</h4>
                <p className="mb-4 opacity-90">Agenda una consulta gratuita y hablemos sobre tu evento especial.</p>
                <Button variant="secondary" className="bg-white text-accent hover:bg-white/90">
                  Agendar Consulta
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
