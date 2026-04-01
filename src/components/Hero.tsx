import { Terminal, Github, BookOpen } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative overflow-hidden py-20 px-4 sm:px-6 lg:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,hsl(var(--primary)/0.1),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,hsl(var(--primary)/0.08),transparent_50%)]" />
      
      <div className="relative max-w-5xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-8">
          <Terminal className="w-4 h-4" />
          <span>~1,300 Lines of TypeScript</span>
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
          Claude Code
          <br />
          <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
            From Scratch
          </span>
        </h1>

        <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-12">
          A step-by-step tutorial to build a coding agent from the ground up. 
          Learn how Claude Code works by recreating its core capabilities in minimal code.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="#docs"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity shadow-lg hover:shadow-[var(--shadow-elegant)]"
          >
            <BookOpen className="w-5 h-5" />
            <span>Read Tutorial</span>
          </a>
          <a
            href="https://github.com/Windy3f3f3f3f/claude-code-from-scratch"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-secondary text-secondary-foreground font-semibold hover:bg-secondary/80 transition-colors"
          >
            <Github className="w-5 h-5" />
            <span>View on GitHub</span>
          </a>
        </div>

        <div className="mt-16 p-6 rounded-2xl bg-card border border-border shadow-xl">
          <pre className="text-left text-sm overflow-x-auto">
            <code className="text-muted-foreground">
              <span className="text-primary">$</span> npm install
              {'\n'}
              <span className="text-primary">$</span> export ANTHROPIC_API_KEY=sk-ant-xxx
              {'\n'}
              <span className="text-primary">$</span> npm start
              {'\n\n'}
              <span className="text-foreground">{'  '}Mini Claude Code — A minimal coding agent</span>
              {'\n\n'}
              <span className="text-muted-foreground">{'  '}Type your request, or 'exit' to quit.</span>
              {'\n'}
              <span className="text-muted-foreground">{'  '}Commands: /clear /cost /compact</span>
              {'\n\n'}
              <span className="text-primary">{'>'}</span> <span className="text-foreground">read src/agent.ts and explain the main loop</span>
            </code>
          </pre>
        </div>
      </div>
    </section>
  )
}
