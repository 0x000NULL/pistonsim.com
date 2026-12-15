import Link from 'next/link'
import DocArticle, { docMetadata } from '@/components/DocArticle'
import { cliCommands } from '@/lib/docs'
import { release } from '@/lib/release'

const PATH = '/docs/cli/'
export const metadata = docMetadata(PATH)

const commands = cliCommands('help-all.txt')
const parts = cliCommands('parts-help-all.txt')
const code = 'text-accent-tertiary'
const pre =
  'bg-background-secondary text-accent-tertiary p-4 font-mono text-xs overflow-x-auto mb-6'
const link = 'text-accent-primary hover:text-accent-tertiary underline'

/** One command: what it does, then its help exactly as the release binary prints it */
function Command({ name, summary, help }: { name: string; summary: string; help: string }) {
  return (
    <>
      <p className="text-text-secondary mb-3">{summary}</p>
      <pre className={pre}>{`bin\\piston.exe ${name} [OPTIONS]\n\n${help}`.trimEnd()}</pre>
    </>
  )
}

export default function CliPage(): React.ReactElement {
  return (
    <DocArticle path={PATH} heading="Command-line reference for piston.exe">
      <div className="space-y-4 text-text-secondary leading-relaxed mb-12">
        <p>
          <code className={code}>bin\piston.exe</code> is PISTON&apos;s command-line tool. Run it
          from PowerShell in the PISTON folder (the unzipped folder, or{' '}
          <code className={code}>C:\Program Files\PISTON</code> after the installer), and write
          output files under your home folder (<code className={code}>$HOME</code>), since Program
          Files is not writable without administrator rights.
        </p>
        <p>
          Each command below shows the help that{' '}
          <code className={code}>bin\piston.exe --help-all</code> and{' '}
          <code className={code}>bin\piston.exe parts --help-all</code> print in release{' '}
          {release.version}, unchanged. The first run is in the{' '}
          <Link href="/docs/quick-start/" className={link}>
            quick start
          </Link>
          .
        </p>
        <ul className="flex flex-wrap gap-x-4 gap-y-2 font-mono text-sm">
          {commands.map((c) => (
            <li key={c.name}>
              <a href={`#${c.name}`} className={link}>
                {c.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
      {commands.map((c) => (
        <section key={c.name} id={c.name} className="scroll-mt-24">
          <h2 className="font-mono text-2xl font-bold mb-3">{c.name}</h2>
          <Command {...c} />
          {c.name === 'parts' &&
            parts.map((p) => (
              <section key={p.name} id={`parts-${p.name}`} className="scroll-mt-24">
                <h3 className="font-mono text-xl font-bold mb-3">parts {p.name}</h3>
                <Command {...p} name={`parts ${p.name}`} />
              </section>
            ))}
        </section>
      ))}
    </DocArticle>
  )
}
