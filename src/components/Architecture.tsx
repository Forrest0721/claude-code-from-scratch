import { ArrowDown } from 'lucide-react'

export default function Architecture() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Architecture Overview</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            6 files, each with a single responsibility
          </p>
        </div>

        <div className="space-y-6">
          <div className="p-6 rounded-xl bg-card border border-border">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-32 text-right">
                <span className="font-mono text-sm text-primary">agent.ts</span>
                <div className="text-xs text-muted-foreground">~575 lines</div>
              </div>
              <div className="flex-1">
                <h4 className="font-semibold mb-2">Agent Main Loop</h4>
                <p className="text-sm text-muted-foreground">
                  Message construction, API calls, tool orchestration, context compression
                </p>
              </div>
            </div>
          </div>

          <div className="flex justify-center">
            <ArrowDown className="w-5 h-5 text-muted-foreground" />
          </div>

          <div className="p-6 rounded-xl bg-card border border-border">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-32 text-right">
                <span className="font-mono text-sm text-primary">tools.ts</span>
                <div className="text-xs text-muted-foreground">~325 lines</div>
              </div>
              <div className="flex-1">
                <h4 className="font-semibold mb-2">Tool System</h4>
                <p className="text-sm text-muted-foreground">
                  Tool definitions + execution: 6 tools with permission checks
                </p>
              </div>
            </div>
          </div>

          <div className="flex justify-center">
            <ArrowDown className="w-5 h-5 text-muted-foreground" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-6 rounded-xl bg-card border border-border">
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-mono text-sm text-primary">cli.ts</span>
                  <span className="text-xs text-muted-foreground">~215 lines</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  CLI entry, argument parsing, REPL interaction
                </p>
              </div>
            </div>

            <div className="p-6 rounded-xl bg-card border border-border">
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-mono text-sm text-primary">ui.ts</span>
                  <span className="text-xs text-muted-foreground">~103 lines</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Terminal output: colors, formatting
                </p>
              </div>
            </div>

            <div className="p-6 rounded-xl bg-card border border-border">
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-mono text-sm text-primary">prompt.ts</span>
                  <span className="text-xs text-muted-foreground">~65 lines</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  System Prompt: template + variable injection
                </p>
              </div>
            </div>

            <div className="p-6 rounded-xl bg-card border border-border">
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-mono text-sm text-primary">session.ts</span>
                  <span className="text-xs text-muted-foreground">~64 lines</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Session persistence: save/restore/list
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 p-8 rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20">
          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-2">~1,300</div>
            <div className="text-muted-foreground">Total lines of code</div>
          </div>
        </div>
      </div>
    </section>
  )
}
