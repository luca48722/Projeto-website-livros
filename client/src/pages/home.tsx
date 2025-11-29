import { motion } from "framer-motion";
import { Book, Search, Library, Info } from "lucide-react";
import { useState } from "react";
import libraryBg from "@assets/generated_images/grand_classic_library_interior_with_gold_accents.png";

const classics = [
  {
    id: 1,
    title: "Dom Quixote",
    author: "Miguel de Cervantes",
    year: "1605",
    description: "O engenhoso fidalgo que luta contra moinhos de vento em nome da cavalaria.",
    color: "from-red-900 to-red-950"
  },
  {
    id: 2,
    title: "A Divina Comédia",
    author: "Dante Alighieri",
    year: "1320",
    description: "Uma jornada épica através do Inferno, Purgatório e Paraíso.",
    color: "from-emerald-900 to-emerald-950"
  },
  {
    id: 3,
    title: "Orgulho e Preconceito",
    author: "Jane Austen",
    year: "1813",
    description: "Um estudo espirituoso sobre maneiras, educação e casamento na sociedade inglesa.",
    color: "from-blue-900 to-blue-950"
  },
  {
    id: 4,
    title: "Crime e Castigo",
    author: "Fiódor Dostoiévski",
    year: "1866",
    description: "O dilema moral e a angústia mental de um ex-estudante pobre em São Petersburgo.",
    color: "from-amber-900 to-amber-950"
  },
  {
    id: 5,
    title: "1984",
    author: "George Orwell",
    year: "1949",
    description: "Uma visão distópica de um futuro totalitário sob a vigilância do Grande Irmão.",
    color: "from-slate-800 to-slate-950"
  },
  {
    id: 6,
    title: "O Grande Gatsby",
    author: "F. Scott Fitzgerald",
    year: "1925",
    description: "A trágica história de Jay Gatsby e seu sonho americano na Era do Jazz.",
    color: "from-purple-900 to-purple-950"
  },
  {
    id: 7,
    title: "Cem Anos de Solidão",
    author: "G. García Márquez",
    year: "1967",
    description: "A saga da família Buendía na cidade fictícia de Macondo.",
    color: "from-yellow-900 to-yellow-950"
  },
  {
    id: 8,
    title: "Moby Dick",
    author: "Herman Melville",
    year: "1851",
    description: "A obsessiva busca do Capitão Ahab pela baleia branca.",
    color: "from-cyan-900 to-cyan-950"
  }
];

export default function Home() {
  const [hoveredBook, setHoveredBook] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary selection:text-primary-foreground">
      {/* Hero Section */}
      <header className="relative h-[60vh] flex items-center justify-center overflow-hidden border-b border-border/30">
        <div className="absolute inset-0 z-0">
          <img 
            src={libraryBg} 
            alt="Classic Library" 
            className="w-full h-full object-cover opacity-40 scale-105 animate-in fade-in duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="h-[1px] w-12 bg-primary/60" />
              <Book className="w-6 h-6 text-primary" />
              <div className="h-[1px] w-12 bg-primary/60" />
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-bold text-primary tracking-tight mb-4 drop-shadow-lg">
              Biblioteca Aurea
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto font-serif italic leading-relaxed">
              "Um clássico é um livro que nunca terminou de dizer aquilo que tinha para dizer."
              <span className="block text-sm mt-2 not-italic text-primary/80">— Italo Calvino</span>
            </p>
          </motion.div>
        </div>
      </header>

      {/* Navigation / Filter Bar (Decorative) */}
      <div className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border/40 py-4">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <div className="flex items-center gap-2 font-display text-xl text-primary">
            <Library className="w-5 h-5" />
            <span>Coleção</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
            <span className="text-primary cursor-pointer">Todos</span>
            <span className="hover:text-primary transition-colors cursor-pointer">Ficção</span>
            <span className="hover:text-primary transition-colors cursor-pointer">Poesia</span>
            <span className="hover:text-primary transition-colors cursor-pointer">Filosofia</span>
          </div>
          <button className="p-2 hover:bg-secondary rounded-full transition-colors text-primary">
            <Search className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Book Grid */}
      <main className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {classics.map((book, index) => (
            <motion.div
              key={book.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group relative perspective-1000"
              onMouseEnter={() => setHoveredBook(book.id)}
              onMouseLeave={() => setHoveredBook(null)}
            >
              {/* Book Spine/Cover Design */}
              <div className={`
                relative aspect-[2/3] rounded-sm shadow-2xl transition-all duration-500 ease-out transform-gpu
                ${hoveredBook === book.id ? '-translate-y-4 rotate-y-[-5deg] scale-105 shadow-primary/20' : 'shadow-black'}
              `}>
                {/* Cover Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${book.color} rounded-sm border border-white/5 overflow-hidden`}>
                  {/* Texture overlay */}
                  <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/leather.png')] mix-blend-overlay" />
                  
                  {/* Gold Border Ornament */}
                  <div className="absolute inset-3 border border-primary/30 rounded-sm flex flex-col justify-between p-4">
                    <div className="text-center">
                      <div className="w-8 h-[1px] bg-primary/50 mx-auto mb-2" />
                      <span className="text-[10px] tracking-widest uppercase text-primary/70 font-sans">Clássico</span>
                    </div>
                    
                    <div className="text-center space-y-2">
                      <h3 className="font-display text-2xl text-primary/90 leading-tight line-clamp-3 group-hover:text-white transition-colors">
                        {book.title}
                      </h3>
                      <p className="font-serif italic text-white/60 text-sm">
                        {book.author}
                      </p>
                    </div>

                    <div className="text-center">
                      <span className="text-xs font-mono text-primary/40">{book.year}</span>
                      <div className="w-8 h-[1px] bg-primary/50 mx-auto mt-2" />
                    </div>
                  </div>

                  {/* Shine effect */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                </div>

                {/* Book Side (3D effect) */}
                <div className="absolute left-0 top-[2px] bottom-[2px] w-3 bg-gradient-to-r from-black/40 to-transparent rounded-l-sm" />
              </div>

              {/* Description / Details below */}
              <div className="mt-6 text-center opacity-80 group-hover:opacity-100 transition-opacity">
                 <p className="text-sm text-muted-foreground line-clamp-2 font-medium leading-relaxed">
                   {book.description}
                 </p>
                 <button className="mt-4 text-xs uppercase tracking-widest text-primary hover:text-white transition-colors flex items-center justify-center gap-2 mx-auto border-b border-transparent hover:border-primary pb-1">
                   Ler Sinopse <Info className="w-3 h-3" />
                 </button>
              </div>
            </motion.div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/30 py-12 bg-black/20">
        <div className="container mx-auto px-4 text-center">
          <Book className="w-8 h-8 text-primary/40 mx-auto mb-4" />
          <p className="text-muted-foreground font-serif italic">
            "A leitura de todos os bons livros é uma conversação com as mais honestas pessoas dos séculos passados."
          </p>
          <p className="text-xs text-primary/30 mt-4 font-mono">
            © 2025 Biblioteca Aurea. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}
