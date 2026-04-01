import { BookOpen, ArrowRight } from 'lucide-react'

const chapters = [
  {
    number: '01',
    title: 'Agent Loop',
    description: 'The core loop: call LLM → execute tools → repeat',
    file: '01-agent-loop.md',
  },
  {
    number: '02',
    title: 'Tool System',
    description: 'Definition and implementation of 6 core tools',
    file: '02-tools.md',
  },
  {
    number: '03',
    title: 'System Prompt',
    description: 'Prompt engineering to make LLM a capable agent',
    file: '03-system-prompt.md',
  },
  {
    number: '04',
    title: 'Streaming Output',
    description: 'Anthropic + OpenAI dual backend streaming',
    file: '04-streaming.md',
  },
  {
    number: '05',
    title: 'Safety & Permissions',
    description: 'Dangerous command detection + user confirmation',
    file: '05-safety.md',
  },
  {
    number: '06',
    title: 'Context Management',
    description: 'Result truncation + automatic dialogue compression',
    file: '06-context.md',
  },
  {
    number: '07',
    title: 'CLI & Sessions',
    description: 'REPL, Ctrl+C handling, session persistence',
    file: '07-cli-session.md',
  },
  {
    number: '08',
    title: 'Architecture Comparison',
    description: 'Complete comparison + extension directions',
    file: '08-whats-next.md',
  },
]

export default function Documentation() {
  return (
    <section id="docs" className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Step-by-Step Tutorial</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            8 chapters covering everything from core loop to complete CLI, with real code + Claude Code source comparison
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {chapters.map((chapter) => (
            <a
              key={chapter.number}
              href={`https://windy3f3f3f3f.github.io/claude-code-from-scratch/#/docs/${chapter.file}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all hover:shadow-lg"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <span className="text-lg font-bold text-primary">{chapter.number}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                    {chapter.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    {chapter.description}
                  </p>
                  <div className="flex items-center gap-2 text-sm text-primary">
                    <span>Read Chapter</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href="https://windy3f3f3f3f.github.io/claude-code-from-scratch/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity shadow-lg hover:shadow-[var(--shadow-elegant)]"
          >
            <BookOpen className="w-5 h-5" />
            <span>Read Full Documentation</span>
          </a>
        </div>
      </div>
    </section>
  )
}
