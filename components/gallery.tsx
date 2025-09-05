"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"

export function Gallery() {
  const [activeCategory, setActiveCategory] = useState("todos")

  const categories = [
    { id: "todos", name: "Todos" },
    { id: "bodas", name: "Bodas" },
    { id: "quinceaneras", name: "Quinceañeras" },
    { id: "corporativos", name: "Corporativos" },
  ]

  const images = [
    {
      id: 1,
      category: "bodas",
      src: "/elegant-wedding-photography-bride-portrait.png",
      alt: "Retrato de novia elegante",
    },
    {
      id: 2,
      category: "bodas",
      src: "/wedding-ceremony-romantic-moment.png",
      alt: "Ceremonia de boda romántica",
    },
    {
      id: 3,
      category: "quinceaneras",
      src: "/quincea-era-portrait-elegant-dress.png",
      alt: "Retrato de quinceañera",
    },
    {
      id: 4,
      category: "corporativos",
      src: "/corporate-event-professional-photography.png",
      alt: "Evento corporativo",
    },
    {
      id: 5,
      category: "bodas",
      src: "/wedding-rings-detail-shot.png",
      alt: "Detalle de anillos de boda",
    },
    {
      id: 6,
      category: "quinceaneras",
      src: "/quincea-era-celebration-dance.png",
      alt: "Celebración de quinceañera",
    },
  ]

  const filteredImages = activeCategory === "todos" ? images : images.filter((img) => img.category === activeCategory)

  return (
    <section id="galeria" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">Galería de Momentos</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-8">
            Cada fotografía cuenta una historia única. Explora nuestro trabajo y descubre cómo capturamos la esencia de
            cada momento especial.
          </p>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={activeCategory === category.id ? "default" : "outline"}
                onClick={() => setActiveCategory(category.id)}
                className={
                  activeCategory === category.id
                    ? "bg-accent hover:bg-accent/90 text-accent-foreground"
                    : "hover:bg-accent hover:text-accent-foreground"
                }
              >
                {category.name}
              </Button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredImages.map((image) => (
            <div
              key={image.id}
              className="group relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300"
            >
              <img
                src={image.src || "/placeholder.svg"}
                alt={image.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300" />
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
            Ver Galería Completa
          </Button>
        </div>
      </div>
    </section>
  )
}
