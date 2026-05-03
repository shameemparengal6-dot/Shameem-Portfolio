"use client"

import { motion } from "framer-motion"
import { ArrowUpRight, Mail, Instagram, Linkedin } from "lucide-react"

const skills = ["Product Design", "Visual Design", "Sketching", "Illustration", "UI/UX", "Research"]
const tools = ["Photoshop", "Lightroom", "Premiere Pro", "CapCut", "Canva", "Figma"]

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium">Shameem Parengal</p>
            <p className="text-xs text-muted-foreground">Aspiring Designer</p>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm">
            <a href="#work" className="text-muted-foreground hover:text-foreground transition-colors">Work</a>
            <a href="#about" className="text-muted-foreground hover:text-foreground transition-colors">About</a>
            <a href="#contact" className="text-muted-foreground hover:text-foreground transition-colors">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="pt-32 pb-24 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-sm text-muted-foreground mb-6">Hello</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl leading-relaxed max-w-3xl text-balance">
              {"I'm"} an aspiring designer driven by curiosity and hands-on creativity. 
              I find beauty in everyday objects and believe understanding how things work 
              leads to more thoughtful designs.
            </h1>
          </motion.div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-20 px-6 border-t border-border">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid md:grid-cols-2 gap-16"
          >
            <div>
              <div className="aspect-[3/4] bg-secondary mb-6">
                <img
                  src="/images/portrait.jpg"
                  alt="Shameem Parengal"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            
            <div className="flex flex-col justify-center">
              <p className="text-sm text-muted-foreground mb-6">About</p>
              <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p>
                  {"I'm"} Shameem, a curious explorer at the intersection of design and engineering. 
                  My journey started with taking apart gadgets to understand how they work, and has 
                  evolved into a passion for creating thoughtful, human-centered designs.
                </p>
                <p>
                  When {"I'm"} not sketching or designing, you{"'"}ll find me disassembling old electronics, 
                  exploring architecture, or documenting everyday observations that spark new ideas.
                </p>
              </div>
              
              <div className="mt-10">
                <p className="text-sm text-muted-foreground mb-4">Skills</p>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-sm px-3 py-1.5 border border-border"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8">
                <p className="text-sm text-muted-foreground mb-4">Tools</p>
                <div className="flex flex-wrap gap-2">
                  {tools.map((tool) => (
                    <span
                      key={tool}
                      className="text-sm px-3 py-1.5 border border-border"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Work Section Header */}
      <section id="work" className="py-12 px-6 border-t border-border">
        <div className="max-w-6xl mx-auto">
          <p className="text-sm text-muted-foreground">Selected work</p>
        </div>
      </section>

      {/* Project 1: Disassembly */}
      <section className="py-20 px-6 border-t border-border">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Project Header */}
            <div className="mb-16">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">01</p>
                  <h2 className="text-3xl md:text-4xl font-medium">Disassembly</h2>
                </div>
                <div className="flex gap-2">
                  <span className="text-xs px-3 py-1 border border-border text-muted-foreground">Product Study</span>
                  <span className="text-xs px-3 py-1 border border-border text-muted-foreground">Art</span>
                </div>
              </div>
              <p className="text-lg text-muted-foreground max-w-2xl">
                Exploring the hidden beauty within technology by carefully deconstructing 
                an iPhone 4S and transforming its components into a piece of art.
              </p>
            </div>

            {/* iPhone 4 Original Image */}
            <div className="mb-8">
              <div className="aspect-[16/9] bg-secondary flex items-center justify-center">
                <img
                  src="/images/disassembly-1.jpg"
                  alt="iPhone 4S - Original device"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-sm text-muted-foreground mt-3">The iPhone 4S before disassembly</p>
            </div>

            {/* Project Description */}
            <div className="grid md:grid-cols-2 gap-12 mb-16">
              <div>
                <h3 className="font-medium mb-4">The Process</h3>
                <p className="text-muted-foreground leading-relaxed">
                  What started as curiosity about how devices work became an exploration of 
                  the artistry hidden inside everyday technology. Each screw removed revealed 
                  another layer of engineering precision and thoughtful design decisions.
                </p>
              </div>
              <div>
                <h3 className="font-medium mb-4">The Learning</h3>
                <p className="text-muted-foreground leading-relaxed">
                  This project taught me that great design exists at every scale. The internal 
                  layout of an iPhone is as carefully considered as its external form. Every 
                  component has its place, every millimeter is optimized.
                </p>
              </div>
            </div>

            {/* Disassembly Process Images */}
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div>
                <div className="aspect-square bg-secondary flex items-center justify-center">
                  <img
                    src="/images/disassembly-2.jpg"
                    alt="Components laid out"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-sm text-muted-foreground mt-3">Components carefully extracted and organized</p>
              </div>
              <div>
                <div className="aspect-square bg-secondary flex items-center justify-center">
                  <span className="text-muted-foreground text-sm">Disassembly process image</span>
                </div>
                <p className="text-sm text-muted-foreground mt-3">The meticulous disassembly process</p>
              </div>
            </div>

            {/* Final Artwork */}
            <div>
              <div className="aspect-[16/9] bg-secondary flex items-center justify-center">
                <span className="text-muted-foreground text-sm">Final framed artwork image</span>
              </div>
              <p className="text-sm text-muted-foreground mt-3">The final piece: components mounted and framed as art</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Project 2: SketchUp House Design */}
      <section className="py-20 px-6 border-t border-border">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Project Header */}
            <div className="mb-16">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">02</p>
                  <h2 className="text-3xl md:text-4xl font-medium">House Design</h2>
                </div>
                <div className="flex gap-2">
                  <span className="text-xs px-3 py-1 border border-border text-muted-foreground">Architecture</span>
                  <span className="text-xs px-3 py-1 border border-border text-muted-foreground">3D Modeling</span>
                </div>
              </div>
              <p className="text-lg text-muted-foreground max-w-2xl">
                A residential house concept designed and modeled in SketchUp, exploring spatial relationships and architectural form.
              </p>
            </div>

            {/* Main Render */}
            <div className="mb-8">
              <div className="aspect-[16/9] bg-secondary flex items-center justify-center">
                <span className="text-muted-foreground text-sm">House exterior render - Main view</span>
              </div>
              <p className="text-sm text-muted-foreground mt-3">Front elevation view</p>
            </div>

            {/* Software Used */}
            <div className="mb-12">
              <p className="text-sm text-muted-foreground mb-4">Software Used</p>
              <div className="flex flex-wrap gap-2">
                <span className="text-sm px-3 py-1.5 border border-border">SketchUp</span>
                <span className="text-sm px-3 py-1.5 border border-border">V-Ray</span>
              </div>
            </div>

            {/* Project Description */}
            <div className="grid md:grid-cols-2 gap-12 mb-16">
              <div>
                <h3 className="font-medium mb-4">The Concept</h3>
                <p className="text-muted-foreground leading-relaxed">
                  This project explores the relationship between indoor and outdoor spaces, 
                  focusing on natural light flow and functional living areas. The design 
                  prioritizes simplicity while maintaining visual interest through material contrast.
                </p>
              </div>
              <div>
                <h3 className="font-medium mb-4">The Process</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Starting with hand sketches to explore initial ideas, the concept was then 
                  developed in SketchUp to understand spatial proportions and refine the form. 
                  V-Ray was used for realistic rendering of materials and lighting.
                </p>
              </div>
            </div>

            {/* Additional Views */}
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div>
                <div className="aspect-[4/3] bg-secondary flex items-center justify-center">
                  <span className="text-muted-foreground text-sm">Interior view</span>
                </div>
                <p className="text-sm text-muted-foreground mt-3">Living space interior</p>
              </div>
              <div>
                <div className="aspect-[4/3] bg-secondary flex items-center justify-center">
                  <span className="text-muted-foreground text-sm">Side elevation</span>
                </div>
                <p className="text-sm text-muted-foreground mt-3">Side view showing material palette</p>
              </div>
            </div>

            {/* Floor Plan */}
            <div>
              <div className="aspect-[16/9] bg-secondary flex items-center justify-center">
                <span className="text-muted-foreground text-sm">Floor plan / Top view</span>
              </div>
              <p className="text-sm text-muted-foreground mt-3">Floor plan showing spatial layout</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Project 3: Character Doodles */}
      <section className="py-20 px-6 border-t border-border">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Project Header */}
            <div className="mb-16">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">03</p>
                  <h2 className="text-3xl md:text-4xl font-medium">Character Doodles</h2>
                </div>
                <div className="flex gap-2">
                  <span className="text-xs px-3 py-1 border border-border text-muted-foreground">Illustration</span>
                  <span className="text-xs px-3 py-1 border border-border text-muted-foreground">Ink</span>
                </div>
              </div>
              <p className="text-lg text-muted-foreground max-w-2xl">
                Playful character explorations and visual storytelling through spontaneous ink drawings.
              </p>
            </div>

            {/* Doodle Images */}
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div>
                <div className="aspect-square bg-secondary flex items-center justify-center">
                  <img
                    src="/images/doodles-1.jpg"
                    alt="Character doodles collection"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div>
                <div className="aspect-square bg-secondary flex items-center justify-center">
                  <span className="text-muted-foreground text-sm">Doodle image 2</span>
                </div>
              </div>
              <div>
                <div className="aspect-square bg-secondary flex items-center justify-center">
                  <span className="text-muted-foreground text-sm">Doodle image 3</span>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="max-w-2xl">
              <p className="text-muted-foreground leading-relaxed">
                These characters emerge from moments of pure imagination, each one telling 
                its own story through expressive lines and minimal color. Doodling is my way 
                of thinking visually and exploring ideas without constraints.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Project 4: Live Sketching */}
      <section className="py-20 px-6 border-t border-border">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Project Header */}
            <div className="mb-16">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">04</p>
                  <h2 className="text-3xl md:text-4xl font-medium">Live Sketching</h2>
                </div>
                <div className="flex gap-2">
                  <span className="text-xs px-3 py-1 border border-border text-muted-foreground">Sketching</span>
                  <span className="text-xs px-3 py-1 border border-border text-muted-foreground">Observation</span>
                </div>
              </div>
              <p className="text-lg text-muted-foreground max-w-2xl">
                Architectural and nature studies capturing moments in real-time, training the eye to see and the hand to translate.
              </p>
            </div>

            {/* Sketch Images */}
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div>
                <div className="aspect-[4/3] bg-secondary flex items-center justify-center">
                  <img
                    src="/images/sketch-guitar.jpg"
                    alt="Guitar sketch"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-sm text-muted-foreground mt-3">Guitar with plants study</p>
              </div>
              <div>
                <div className="aspect-[4/3] bg-secondary flex items-center justify-center">
                  <img
                    src="/images/sketch-building.jpg"
                    alt="Building sketch"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-sm text-muted-foreground mt-3">Traditional architecture study</p>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <div className="aspect-square bg-secondary flex items-center justify-center">
                  <span className="text-muted-foreground text-sm">Sketch image 3</span>
                </div>
              </div>
              <div>
                <div className="aspect-square bg-secondary flex items-center justify-center">
                  <span className="text-muted-foreground text-sm">Sketch image 4</span>
                </div>
              </div>
              <div>
                <div className="aspect-square bg-secondary flex items-center justify-center">
                  <span className="text-muted-foreground text-sm">Sketch image 5</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Project 5: Pencil Studies */}
      <section className="py-20 px-6 border-t border-border">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Project Header */}
            <div className="mb-16">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">05</p>
                  <h2 className="text-3xl md:text-4xl font-medium">Pencil Studies</h2>
                </div>
                <div className="flex gap-2">
                  <span className="text-xs px-3 py-1 border border-border text-muted-foreground">Portrait</span>
                  <span className="text-xs px-3 py-1 border border-border text-muted-foreground">Pencil</span>
                </div>
              </div>
              <p className="text-lg text-muted-foreground max-w-2xl">
                Detailed pencil portraits and figure studies exploring light, shadow, and human expression.
              </p>
            </div>

            {/* Pencil Study Images */}
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div>
                <div className="aspect-[3/4] bg-secondary flex items-center justify-center">
                  <img
                    src="/images/pencil-einstein.jpg"
                    alt="Einstein caricature"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-sm text-muted-foreground mt-3">Einstein caricature study</p>
              </div>
              <div>
                <div className="aspect-[3/4] bg-secondary flex items-center justify-center">
                  <img
                    src="/images/pencil-cat.jpg"
                    alt="Cat portrait"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-sm text-muted-foreground mt-3">Cat portrait study</p>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <div className="aspect-square bg-secondary flex items-center justify-center">
                  <span className="text-muted-foreground text-sm">Pencil study 3</span>
                </div>
              </div>
              <div>
                <div className="aspect-square bg-secondary flex items-center justify-center">
                  <span className="text-muted-foreground text-sm">Pencil study 4</span>
                </div>
              </div>
              <div>
                <div className="aspect-square bg-secondary flex items-center justify-center">
                  <span className="text-muted-foreground text-sm">Pencil study 5</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Project 6: Random Thoughts */}
      <section className="py-20 px-6 border-t border-border">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Project Header */}
            <div className="mb-16">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">06</p>
                  <h2 className="text-3xl md:text-4xl font-medium">Random Thoughts</h2>
                </div>
                <div className="flex gap-2">
                  <span className="text-xs px-3 py-1 border border-border text-muted-foreground">Journal</span>
                  <span className="text-xs px-3 py-1 border border-border text-muted-foreground">Mixed Media</span>
                </div>
              </div>
              <p className="text-lg text-muted-foreground max-w-2xl">
                A visual journal of fleeting ideas, observations, and creative experiments without boundaries.
              </p>
            </div>

            {/* Random Thoughts Images */}
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div>
                <div className="aspect-[4/3] bg-secondary flex items-center justify-center">
                  <img
                    src="/images/random-thoughts.jpg"
                    alt="Airplane window sketch"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-sm text-muted-foreground mt-3">View from above</p>
              </div>
              <div>
                <div className="aspect-[4/3] bg-secondary flex items-center justify-center">
                  <span className="text-muted-foreground text-sm">Random thought 2</span>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-4 gap-6">
              <div>
                <div className="aspect-square bg-secondary flex items-center justify-center">
                  <span className="text-muted-foreground text-sm">Thought 3</span>
                </div>
              </div>
              <div>
                <div className="aspect-square bg-secondary flex items-center justify-center">
                  <span className="text-muted-foreground text-sm">Thought 4</span>
                </div>
              </div>
              <div>
                <div className="aspect-square bg-secondary flex items-center justify-center">
                  <span className="text-muted-foreground text-sm">Thought 5</span>
                </div>
              </div>
              <div>
                <div className="aspect-square bg-secondary flex items-center justify-center">
                  <span className="text-muted-foreground text-sm">Thought 6</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 px-6 border-t border-border">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-sm text-muted-foreground mb-6">Contact</p>
            <h2 className="text-2xl md:text-3xl max-w-xl mb-8">
              If you{"'"}d like to discuss a project or just say hi, {"I'm"} always open to chat.
            </h2>
            
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-border pb-4">
                <span className="text-muted-foreground">Mail</span>
                <a 
                  href="mailto:shameemparengal6@gmail.com" 
                  className="flex items-center gap-2 hover:text-muted-foreground transition-colors"
                >
                  shameemparengal6@gmail.com
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
              
              <div className="flex items-center justify-between border-b border-border pb-4">
                <span className="text-muted-foreground">Instagram</span>
                <a 
                  href="https://instagram.com/s.h" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-muted-foreground transition-colors"
                >
                  @s.h
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
              
              <div className="flex items-center justify-between border-b border-border pb-4">
                <span className="text-muted-foreground">LinkedIn</span>
                <a 
                  href="https://linkedin.com/in/shameemparengal" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-muted-foreground transition-colors"
                >
                  @shameemparengal
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-border">
        <div className="max-w-6xl mx-auto flex items-center justify-between text-sm text-muted-foreground">
          <p>2025. Crafted by Shameem</p>
          <div className="flex items-center gap-6">
            <a href="mailto:shameemparengal6@gmail.com" className="hover:text-foreground transition-colors">
              <Mail className="w-4 h-4" />
            </a>
            <a href="https://instagram.com/s.h" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="https://linkedin.com/in/shameemparengal" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">
              <Linkedin className="w-4 h-4" />
            </a>
          </div>
        </div>
      </footer>
    </main>
  )
}
