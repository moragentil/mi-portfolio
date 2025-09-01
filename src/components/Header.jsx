export default function Header() {
  return (
    <header className="w-full bg-card border-b border-border mb-16">
      <div className="container mx-auto px-4 py-6 flex flex-col md:flex-row items-center justify-between">
        <h1 className="text-3xl md:text-4xl font-bold text-gradient">Mi Portfolio</h1>
        <nav className="mt-4 md:mt-0 flex gap-6 text-lg font-medium">
          <a href="#about" className="text-muted-foreground hover:text-primary transition">Sobre mí</a>
          <a href="#skills" className="text-muted-foreground hover:text-primary transition">Habilidades</a>
          <a href="#projects" className="text-muted-foreground hover:text-primary transition">Proyectos</a>
          <a href="#contact" className="text-muted-foreground hover:text-primary transition">Contacto</a>
        </nav>
      </div>
    </header>
  );
}