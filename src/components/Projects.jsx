import { ExternalLink, Github } from "lucide-react";

export default function Projects() {
  const projects = [
    {
      title: "E-commerce Platform",
      description:
        "Plataforma completa de comercio electrónico con panel de administración, gestión de inventario y pasarela de pagos integrada.",
      image: "/modern-ecommerce-dashboard.png",
      technologies: ["Next.js", "TypeScript", "Stripe", "PostgreSQL", "Tailwind CSS"],
      liveUrl: "#",
      githubUrl: "#",
    },
    {
      title: "Task Management App",
      description:
        "Aplicación de gestión de tareas con colaboración en tiempo real, notificaciones push y sincronización multiplataforma.",
      image: "/task-management-interface.png",
      technologies: ["React", "Node.js", "Socket.io", "MongoDB", "Material-UI"],
      liveUrl: "#",
      githubUrl: "#",
    },
    {
      title: "Analytics Dashboard",
      description:
        "Dashboard de analíticas en tiempo real con visualizaciones interactivas y reportes automatizados para empresas.",
      image: "/analytics-dashboard-charts.png",
      technologies: ["Vue.js", "Python", "FastAPI", "Chart.js", "Redis"],
      liveUrl: "#",
      githubUrl: "#",
    },
    {
      title: "Social Media API",
      description:
        "API RESTful escalable para una plataforma de redes sociales con autenticación JWT y sistema de notificaciones.",
      image: "/api-documentation-interface.png",
      technologies: ["Node.js", "Express", "JWT", "PostgreSQL", "Docker"],
      liveUrl: "#",
      githubUrl: "#",
    },
    {
      title: "Learning Management System",
      description:
        "Sistema de gestión de aprendizaje con videoconferencias, evaluaciones automáticas y seguimiento de progreso.",
      image: "/online-learning-platform.png",
      technologies: ["Next.js", "WebRTC", "Prisma", "Supabase", "Tailwind CSS"],
      liveUrl: "#",
      githubUrl: "#",
    },
    {
      title: "IoT Monitoring System",
      description:
        "Sistema de monitoreo IoT para dispositivos industriales con alertas en tiempo real y análisis predictivo.",
      image: "/iot-monitoring-dashboard.png",
      technologies: ["React", "Python", "MQTT", "InfluxDB", "Grafana"],
      liveUrl: "#",
      githubUrl: "#",
    },
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Proyectos destacados</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              Una selección de proyectos que demuestran mi experiencia en desarrollo full stack y mi capacidad para
              crear soluciones innovadoras
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div key={index} className="overflow-hidden bg-card rounded-lg shadow hover:shadow-xl transition-all duration-300 group">
                <div className="relative overflow-hidden">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center px-3 py-2 rounded bg-secondary text-secondary-foreground hover:bg-secondary/80 text-sm font-medium gap-2"
                    >
                      <ExternalLink className="h-4 w-4" />
                      Ver proyecto
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center px-3 py-2 rounded border border-primary text-primary hover:bg-primary/10 text-sm font-medium gap-2"
                    >
                      <Github className="h-4 w-4" />
                      Código
                    </a>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                  <p className="text-pretty text-muted-foreground mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="bg-accent/10 text-accent px-3 py-1 rounded-full text-xs font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}