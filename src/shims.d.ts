declare module 'cac' {
  export class CAC {
    constructor(name?: string)
    command(name: string, description?: string): unknown
    help(): this
    version(version: string): this
    parse(argv?: string[]): { args: readonly string[], options: Record<string, unknown> }
    option(name: string, description?: string, config?: Record<string, unknown>): this
  }
  export function cac(_name?: string): CAC
  export default cac
}

declare module 'debug' {
  interface Debug {
    (formatter: string, ...args: unknown[]): void
    enabled: boolean
    namespace: string
  }
  interface DebugFactory {
    (namespace: string): Debug
  }
  const debug: DebugFactory
  export default debug
}
