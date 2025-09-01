
import { Code, Database, Globe, Smartphone } from "lucide-react";

export default function About() {
  const specialties = [
    {
      icon: Globe,
      title: "Frontend Development",
      description: "React, Next.js, TypeScript, Tailwind CSS",
    },
    {
      icon: Database,
      title: "Backend Development",
      description: "Node.js, Python, PostgreSQL, MongoDB",
    },
    {
      icon: Code,
      title: "Full Stack Solutions",
      description: "Arquitecturas completas y escalables",
    },
    {
      icon: Smartphone,
      title: "Responsive Design",
      description: "Experiencias optimizadas para todos los dispositivos",
    },
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Sobre mí</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              Soy una desarrolladora full stack apasionada por crear soluciones tecnológicas que impacten positivamente
              en la vida de las personas. Con experiencia en múltiples tecnologías y frameworks modernos.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {specialties.map((specialty, index) => (
              <div key={index} className="text-center bg-card rounded-lg shadow hover:shadow-lg transition-shadow p-6">
                <specialty.icon className="h-12 w-12 text-accent mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">{specialty.title}</h3>
                <p className="text-muted-foreground text-sm">{specialty.description}</p>
              </div>
            ))}
          </div>

          <div className="bg-card rounded-lg p-8 md:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl font-bold mb-6">Mi enfoque</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-muted-foreground">
                      <strong className="text-foreground">Código limpio:</strong> Escribo código mantenible y escalable
                      siguiendo las mejores prácticas
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-muted-foreground">
                      <strong className="text-foreground">UX/UI centrado:</strong> Priorizo la experiencia del usuario
                      en cada decisión de diseño
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-muted-foreground">
                      <strong className="text-foreground">Aprendizaje continuo:</strong> Me mantengo actualizada con las
                      últimas tecnologías y tendencias
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-muted rounded-lg p-6">
                <h4 className="text-lg font-semibold mb-4">Tecnologías principales</h4>
                <div className="flex flex-wrap gap-2">
                  {[
                    "JavaScript",
                    "TypeScript",
                    "React",
                    "Next.js",
                    "Node.js",
                    "Python",
                    "PostgreSQL",
                    "MongoDB",
                    "Tailwind CSS",
                    "Git",
                  ].map((tech) => (
                    <span key={tech} className="bg-accent/10 text-accent px-3 py-1 rounded-full text-sm font-medium">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}