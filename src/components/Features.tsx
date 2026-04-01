import { Code2, Zap, Shield, Database, Terminal, RefreshCw } from 'lucide-react'

const features = [
  {
    icon: RefreshCw,
    title: 'Agent Loop',
    description: 'Automatic tool calling, result processing, and continuous iteration until task completion',
  },
  {
    icon: Code2,
    title: '6 Core Tools',
    description: 'Read/write files, edit code, search files/content, and execute shell commands',
  },
  {
    icon: Zap,
    title: 'Streaming Output',
    description: 'Real-time character-by-character display with Anthropic + OpenAI dual backend support',
  },
  {
    icon: Database,
    title: 'Context Management',
    description: 'Automatic token tracking with dialogue compression when context gets too long',
  },
  {
    icon: Shield,
    title: 'Safety Confirmation',
    description: 'Dangerous commands require user confirmation, with --yolo mode to skip',
  },
  {
    icon: Terminal,
    title: 'Session Persistence',
    description: 'Auto-save conversations and resume previous sessions with --resume flag',
  },
]

export default function Features() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Core Capabilities</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to build a functional coding agent, nothing more
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all hover:shadow-lg"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
