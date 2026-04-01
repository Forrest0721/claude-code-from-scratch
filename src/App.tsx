import { Terminal, Github } from 'lucide-react'
import Hero from './components/Hero'
import Features from './components/Features'
import Architecture from './components/Architecture'
import Documentation from './components/Documentation'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/20">
      <nav className="fixed top-0 w-full bg-background/80 backdrop-blur-md border-b border-border z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <Terminal className="w-6 h-6 text-primary" />
              <span className="text-xl font-bold">Mini Claude Code</span>
            </div>
            <div className="flex items-center gap-6">
              <a
                href="#docs"
                className="text-foreground/80 hover:text-foreground transition-colors"
              >
                Documentation
              </a>
              <a
                href="https://github.com/Windy3f3f3f3f/claude-code-from-scratch"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-foreground/80 hover:text-foreground transition-colors"
              >
                <Github className="w-5 h-5" />
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </div>
      </nav>

      <main className="pt-16">
        <Hero />
        <Features />
        <Architecture />
        <Documentation />
      </main>

      <Footer />
    </div>
  )
}

export default App
