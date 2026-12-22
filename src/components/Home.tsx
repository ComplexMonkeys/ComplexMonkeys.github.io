import { cv, posts } from 'virtual:posts';
import { projects } from '../data/projects';
import { Minimap } from './Minimap';
import { Prompt } from './Prompt';

const latestPosts = 5;

const plural = (n: number, one: string, many: string) =>
  `${n} ${n === 1 ? one : many}`;

const status = (liveUrl: string | undefined, type: string) =>
  liveUrl ? '● live' : `○ ${type}`;

// widest entry in characters, so columns line up like terminal output
const width = (values: string[]) =>
  `${Math.max(...values.map((v) => v.length))}ch`;

const link = 'hover:underline';

// home page lines start lowercase; a leading acronym stays, reword that title instead
const lowerFirst = (html: string) =>
  html.replace(
    /^((?:<[^>]*>)*)(\p{Lu})(?!\p{Lu})/u,
    (_, tags, letter) => tags + letter.toLowerCase(),
  );

export const Home = () => {
  const shown = posts.slice(0, latestPosts);
  const directories = 2 + projects.length;

  const projectColumns = `${width(projects.map((p) => `${p.slug}/`))} ${width(
    projects.map((p) => status(p.liveUrl, p.type)),
  )} 1fr auto`;
  const postColumns = `${width(shown.map((p) => `${p.slug}.tex`))} 10ch 1fr`;

  return (
    <section className="mx-auto w-full max-w-5xl px-6 pt-16">
      <Prompt command="whoami" />
      <h1 className="mt-2 text-xl text-neutral-50">
        ComplexMonkeys. Solutions to problems, big and small.
      </h1>

      <div className="mt-11">
        <Prompt command="tree ~" />
        <div className="tree mt-4">
          <p className="py-1 text-neutral-50">~</p>
          <ul>
            <li>
              <p className="py-1 text-accent">projects/</p>
              <ul>
                {projects.map((p) => (
                  <li key={p.slug}>
                    <div
                      className="flex flex-wrap gap-x-3 py-1 md:grid md:gap-x-4"
                      style={{ gridTemplateColumns: projectColumns }}
                    >
                      <span className="whitespace-nowrap text-neutral-50">
                        {p.slug}/
                      </span>
                      <span
                        className={`whitespace-nowrap ${p.liveUrl ? 'text-accent' : 'text-muted'}`}
                      >
                        {status(p.liveUrl, p.type)}
                      </span>
                      <span className="basis-full text-muted">
                        # {p.description}
                      </span>
                      <span className="flex basis-full gap-3">
                        {p.liveUrl && (
                          <a
                            href={p.liveUrl}
                            className={`flex min-h-11 items-center text-accent md:min-h-0 ${link}`}
                          >
                            [ open ]
                          </a>
                        )}
                        <a
                          href={p.sourceUrl}
                          className={`flex min-h-11 items-center hover:text-neutral-50 md:min-h-0 ${link}`}
                        >
                          [ source ]
                        </a>
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </li>
            <li>
              <a href="/blog/" className={`block py-1 text-accent ${link}`}>
                blog/
              </a>
              <ul>
                {shown.map((p) => (
                  <li key={p.slug}>
                    <div
                      className="flex flex-wrap gap-x-3 py-1 md:grid md:gap-x-4"
                      style={{ gridTemplateColumns: postColumns }}
                    >
                      <a
                        href={`/blog/${p.slug}/`}
                        className={`text-neutral-50 hover:text-accent ${link}`}
                      >
                        {p.slug}.tex
                      </a>
                      <span className="text-muted">{p.date}</span>
                      <span
                        className="basis-full text-muted"
                        dangerouslySetInnerHTML={{
                          __html: `# ${lowerFirst(p.title)}`,
                        }}
                      />
                    </div>
                  </li>
                ))}
                {posts.length > shown.length && (
                  <li>
                    <a
                      href="/blog/"
                      className={`block py-1 text-muted ${link}`}
                    >
                      … {posts.length - shown.length} more
                    </a>
                  </li>
                )}
              </ul>
            </li>
            {cv && (
              <li>
                <a
                  href="/cv/"
                  className={`block py-1 text-neutral-50 hover:text-accent ${link}`}
                >
                  cv.tex
                </a>
              </li>
            )}
          </ul>
          <p className="mt-5 text-muted">
            {plural(directories, 'directory', 'directories')},{' '}
            {plural(posts.length + (cv ? 1 : 0), 'file', 'files')}
          </p>
        </div>
      </div>
      <Minimap />
    </section>
  );
};
