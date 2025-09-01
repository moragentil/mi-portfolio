import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-background relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,_rgba(168,85,247,0.1)_1px,_transparent_0)] bg-[length:30px_30px]"></div>
      </div>

      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-gradient-to-bl from-primary/20 to-transparent rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-gradient-to-tr from-primary/10 to-transparent rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-6xl md:text-8xl font-black mb-6 text-balance leading-tight">
            Hola, soy <span className="text-gradient">Desarrolladora</span>
            <br />
            <span className="text-primary">Full Stack</span>
          </h1>

          <p className="text-xl md:text-2xl text-foreground/80 mb-8 text-pretty max-w-2xl mx-auto font-medium">
            Creo experiencias digitales completas, desde interfaces elegantes hasta
            sistemas robustos del backend
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <button
              className="text-lg px-8 py-6 rounded bg-primary hover:bg-primary/90 text-primary-foreground font-semibold flex items-center justify-center"
            >
              Ver mis proyectos
              <ArrowDown className="ml-2 h-5 w-5" />
            </button>

            <div className="flex gap-4">
              <a
                href="#"
                className="inline-flex items-center justify-center h-12 w-12 rounded border border-primary/30 bg-transparent hover:border-primary hover:bg-primary/10 transition"
                aria-label="GitHub"
              >
                <Github className="h-6 w-6 text-primary" />
              </a>
              <a
                href="#"
                className="inline-flex items-center justify-center h-12 w-12 rounded border border-primary/30 bg-transparent hover:border-primary hover:bg-primary/10 transition"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-6 w-6 text-primary" />
              </a>
              <a
                href="#"
                className="inline-flex items-center justify-center h-12 w-12 rounded border border-primary/30 bg-transparent hover:border-primary hover:bg-primary/10 transition"
                aria-label="Email"
              >
                <Mail className="h-6 w-6 text-primary" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6 rounded-xl bg-card/50 backdrop-blur-sm border border-primary/20 hover:border-primary/40 transition-colors">
              <div className="text-4xl font-black text-primary mb-2">3+</div>
              <div className="text-foreground/70 font-medium">
                Años de experiencia
              </div>
            </div>
            <div className="p-6 rounded-xl bg-card/50 backdrop-blur-sm border border-primary/20 hover:border-primary/40 transition-colors">
              <div className="text-4xl font-black text-primary mb-2">15+</div>
              <div className="text-foreground/70 font-medium">
                Proyectos completados
              </div>
            </div>
            <div className="p-6 rounded-xl bg-card/50 backdrop-blur-sm border border-primary/20 hover:border-primary/40 transition-colors">
              <div className="text-4xl font-black text-primary mb-2">100%</div>
              <div className="text-foreground/70 font-medium">
                Clientes satisfechos
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}