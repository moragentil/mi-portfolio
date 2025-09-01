
import { Mail, MapPin, Phone, Github, Linkedin, Twitter } from "lucide-react";

export default function Contact() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Trabajemos juntos</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              ¿Tienes un proyecto en mente? Me encantaría escuchar tus ideas y ayudarte a convertirlas en realidad
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-card rounded-xl shadow p-8">
              <div className="mb-6">
                <h3 className="text-xl font-semibold mb-2">Envíame un mensaje</h3>
                <p className="text-muted-foreground">Completa el formulario y te responderé lo antes posible</p>
              </div>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="name" className="block font-medium">Nombre</label>
                    <input id="name" placeholder="Tu nombre" className="w-full px-4 py-2 rounded border bg-input text-foreground" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="block font-medium">Email</label>
                    <input id="email" type="email" placeholder="tu@email.com" className="w-full px-4 py-2 rounded border bg-input text-foreground" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label htmlFor="subject" className="block font-medium">Asunto</label>
                  <input id="subject" placeholder="¿En qué puedo ayudarte?" className="w-full px-4 py-2 rounded border bg-input text-foreground" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="message" className="block font-medium">Mensaje</label>
                  <textarea id="message" placeholder="Cuéntame sobre tu proyecto..." className="w-full px-4 py-2 rounded border bg-input text-foreground min-h-[120px]" />
                </div>
                <button type="submit" className="w-full py-3 rounded bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition">
                  Enviar mensaje
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <div className="bg-card rounded-xl shadow p-8">
                <h3 className="text-xl font-semibold mb-4">Información de contacto</h3>
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="bg-accent/10 p-3 rounded-lg">
                      {/* Mail icon */}
                      <svg className="h-6 w-6 text-accent" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M4 4h16v16H4z"/><path d="M22 6l-10 7L2 6"/></svg>
                    </div>
                    <div>
                      <p className="font-medium">Email</p>
                      <p className="text-muted-foreground">tu@email.com</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="bg-accent/10 p-3 rounded-lg">
                      {/* Phone icon */}
                      <svg className="h-6 w-6 text-accent" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M22 16.92V19a2 2 0 0 1-2.18 2A19.86 19.86 0 0 1 3 5.18 2 2 0 0 1 5 3h2.09a2 2 0 0 1 2 1.72c.13 1.13.36 2.25.7 3.34a2 2 0 0 1-.45 2.11l-1.27 1.27a16 16 0 0 0 6.29 6.29l1.27-1.27a2 2 0 0 1 2.11-.45c1.09.34 2.21.57 3.34.7a2 2 0 0 1 1.72 2z"/></svg>
                    </div>
                    <div>
                      <p className="font-medium">Teléfono</p>
                      <p className="text-muted-foreground">+1 (555) 123-4567</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="bg-accent/10 p-3 rounded-lg">
                      {/* MapPin icon */}
                      <svg className="h-6 w-6 text-accent" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 21s-6-5.686-6-10a6 6 0 1 1 12 0c0 4.314-6 10-6 10z"/><circle cx="12" cy="11" r="2"/></svg>
                    </div>
                    <div>
                      <p className="font-medium">Ubicación</p>
                      <p className="text-muted-foreground">Ciudad, País</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-card rounded-xl shadow p-8">
                <h3 className="text-xl font-semibold mb-4">Sígueme en redes</h3>
                <p className="text-muted-foreground mb-4">Conecta conmigo en mis redes sociales</p>
                <div className="flex gap-4">
                  <a href="#" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center h-12 w-12 rounded border border-primary/30 hover:border-primary hover:bg-primary/10 transition">
                    {/* Github icon */}
                    <svg className="h-5 w-5 text-primary" fill="currentColor" viewBox="0 0 24 24"><path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.93.58.11.79-.25.79-.56v-2.02c-3.2.7-3.87-1.54-3.87-1.54-.53-1.34-1.3-1.7-1.3-1.7-1.06-.73.08-.72.08-.72 1.17.08 1.79 1.2 1.79 1.2 1.04 1.78 2.73 1.27 3.4.97.11-.75.41-1.27.75-1.56-2.56-.29-5.26-1.28-5.26-5.7 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.45.11-3.02 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 2.9 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.57.23 2.73.11 3.02.74.8 1.19 1.83 1.19 3.09 0 4.43-2.7 5.41-5.27 5.7.42.36.8 1.09.8 2.2v3.26c0 .31.21.67.8.56C20.71 21.39 24 17.08 24 12c0-6.27-5.23-11.5-12-11.5z"/></svg>
                    <span className="sr-only">GitHub</span>
                  </a>
                  <a href="#" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center h-12 w-12 rounded border border-primary/30 hover:border-primary hover:bg-primary/10 transition">
                    {/* Linkedin icon */}
                    <svg className="h-5 w-5 text-primary" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.76 0-5 2.24-5 5v14c0 2.76 2.24 5 5 5h14c2.76 0 5-2.24 5-5v-14c0-2.76-2.24-5-5-5zm-11 19h-3v-10h3v10zm-1.5-11.25c-.97 0-1.75-.78-1.75-1.75s.78-1.75 1.75-1.75 1.75.78 1.75 1.75-.78 1.75-1.75 1.75zm13.5 11.25h-3v-5.5c0-1.1-.9-2-2-2s-2 .9-2 2v5.5h-3v-10h3v1.5c.41-.77 1.39-1.5 2.5-1.5 1.93 0 3.5 1.57 3.5 3.5v6.5z"/></svg>
                    <span className="sr-only">LinkedIn</span>
                  </a>
                  <a href="#" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center h-12 w-12 rounded border border-primary/30 hover:border-primary hover:bg-primary/10 transition">
                    {/* Twitter icon */}
                    <svg className="h-5 w-5 text-primary" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557a9.93 9.93 0 0 1-2.828.775 4.932 4.932 0 0 0 2.165-2.724c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 0 0-8.384 4.482C7.691 8.094 4.066 6.13 1.64 3.161c-.542.929-.855 2.01-.855 3.17 0 2.188 1.115 4.116 2.823 5.247a4.904 4.904 0 0 1-2.229-.616c-.054 2.281 1.581 4.415 3.949 4.89a4.936 4.936 0 0 1-2.224.084c.627 1.956 2.444 3.377 4.6 3.418A9.867 9.867 0 0 1 0 21.543a13.94 13.94 0 0 0 7.548 2.209c9.142 0 14.307-7.721 13.995-14.646A9.936 9.936 0 0 0 24 4.557z"/></svg>
                    <span className="sr-only">Twitter</span>
                  </a>
                </div>
              </div>

              <div className="bg-accent/5 rounded-lg p-6">
                <h3 className="font-semibold mb-3">¿Listo para empezar?</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Estoy disponible para proyectos freelance y oportunidades de colaboración a tiempo completo.
                </p>
                <a href="#" className="block w-full py-3 rounded border border-primary bg-transparent text-primary font-semibold text-center hover:bg-primary/10 transition">
                  Descargar CV
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}