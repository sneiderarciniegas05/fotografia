import { Camera, Instagram, Facebook, Twitter, Mail } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Camera className="h-8 w-8 text-accent" />
              <span className="font-serif font-bold text-xl">Estudio Fotográfico</span>
            </div>
            <p className="text-primary-foreground/80 mb-6 max-w-md">
              Especializados en capturar los momentos más importantes de tu vida. Cada fotografía cuenta una historia
              única que perdurará para siempre.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-primary-foreground/80 hover:text-accent transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-primary-foreground/80 hover:text-accent transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-primary-foreground/80 hover:text-accent transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-primary-foreground/80 hover:text-accent transition-colors">
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Servicios</h3>
            <ul className="space-y-2 text-primary-foreground/80">
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Bodas
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Quinceañeras
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Eventos Corporativos
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Sesiones Personales
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Retratos Familiares
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Contacto</h3>
            <ul className="space-y-2 text-primary-foreground/80">
              <li>+52 (55) 1234-5678</li>
              <li>info@estudiofotografico.com</li>
              <li>
                Av. Reforma 123
                <br />
                Ciudad de México, CDMX
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-primary-foreground/60">
          <p>&copy; 2024 Estudio Fotográfico. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
