import { spawnSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { Plugin } from 'vite';

export interface Post {
  slug: string;
  title: string;
  date: string;
  size: number;
  minutes: number;
  html: string;
}

const postsDir = path.resolve('posts');
const cvFile = path.join(postsDir, 'cv/cv.tex');
const template = fileURLToPath(new URL('./post.template', import.meta.url));
const moduleId = 'virtual:posts';
const resolvedId = '\0' + moduleId;

// layout-only commands that pandoc skips by design
const layoutCommands = [
  'maketitle',
  'hypersetup',
  'lstset',
  'tableofcontents',
  'setcounter',
  'setlength',
  'centering',
];

const stripTags = (html: string) => html.replace(/<[^>]*>/g, '');

const escapeAttr = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// posts and the cv come from a separate private repo, so the folder may be missing
// files starting with _ are drafts or templates
const postFiles = () =>
  existsSync(postsDir)
    ? readdirSync(postsDir).filter(
        (f) => f.endsWith('.tex') && !f.startsWith('_'),
      )
    : [];

const renderTex = (source: string, warn: (msg: string) => void): Post => {
  const file = path.basename(source);
  const result = spawnSync(
    'pandoc',
    [
      source,
      '--from=latex',
      '--to=html',
      '--mathml',
      '--shift-heading-level-by=1',
      `--template=${template}`,
      '--verbose',
    ],
    { encoding: 'utf8' },
  );
  if (result.error) {
    throw new Error(
      'pandoc not found, install it to build the blog and cv (https://pandoc.org/installing.html)',
    );
  }
  if (result.status !== 0) {
    throw new Error(`pandoc failed on ${file}:\n${result.stderr}`);
  }
  // pandoc reports unsupported latex as skipped
  for (const line of result.stderr.split('\n')) {
    const skipped = line.match(/Skipped '\\(\w+)/);
    if (skipped && !layoutCommands.includes(skipped[1])) {
      warn(`${file}: ${line.trim()}`);
    }
  }

  const [title, date, ...body] = result.stdout.split('\n');
  const html = body.join('\n');
  const words = stripTags(html).split(/\s+/).filter(Boolean).length;
  return {
    slug: file.replace(/\.tex$/, ''),
    title: title || file,
    date,
    size: statSync(source).size,
    minutes: Math.max(1, Math.round(words / 200)),
    html,
  };
};

// photos can carry the place they were taken in their metadata
const photoMetadata = /Exif\0\0|eXIf|EXIF|ns\.adobe\.com\/xap/;

// turns the images in the html into imports, so vite serves and bundles them
const withImages = (json: string) => {
  const imports: string[] = [];
  const code = json.replace(
    /(<img src=\\")(?!https?:)([^"\\]+)/g,
    (_, tag: string, src: string) => {
      const file = path.join(postsDir, decodeURI(src));
      if (!existsSync(file)) throw new Error(`image not found: posts/${src}`);
      if (photoMetadata.test(readFileSync(file, 'latin1'))) {
        throw new Error(
          `posts/${src} has photo metadata, remove it with: mogrify -auto-orient -strip posts/${src}`,
        );
      }
      const name = `image${imports.length}`;
      imports.push(`import ${name} from ${JSON.stringify(`${file}?url`)};`);
      return `${tag}" + ${name} + "`;
    },
  );
  return { imports: imports.join('\n'), code };
};

const renderAll = (warn: (msg: string) => void) =>
  postFiles()
    .map((f) => renderTex(path.join(postsDir, f), warn))
    .sort((a, b) => b.date.localeCompare(a.date));

const withNoindex = (html: string) =>
  html.replace(
    '</head>',
    '  <meta name="robots" content="noindex" />\n  </head>',
  );

// sets the page title and preview tags for a static copy of index.html
const withMeta = (html: string, title: string, url: string) => {
  const t = escapeAttr(title);
  return html
    .replace(/<title>.*?<\/title>/, `<title>${t}</title>`)
    .replace(/(property="og:title"\s+content=")[^"]*/, `$1${t}`)
    .replace(/(property="og:url"\s+content=")[^"]*/, `$1${url}`)
    .replace(/(rel="canonical"\s+href=")[^"]*/, `$1${url}`);
};

export const posts = (): Plugin => {
  let rendered: Post[] = [];

  return {
    name: 'posts',
    enforce: 'post',
    resolveId(id) {
      if (id === moduleId) return resolvedId;
    },
    load(id) {
      if (id !== resolvedId) return;
      const warn = (msg: string) => this.warn(msg);
      rendered = renderAll(warn);
      const cv = existsSync(cvFile) ? renderTex(cvFile, warn) : null;
      const { imports, code } = withImages(JSON.stringify(rendered));
      return `${imports}
export const posts = ${code};
export const cv = ${JSON.stringify(cv)};`;
    },
    configureServer(server) {
      server.watcher.add(postsDir);
      const reload = (file: string) => {
        if (!file.startsWith(postsDir) || !file.endsWith('.tex')) return;
        const mod = server.moduleGraph.getModuleById(resolvedId);
        if (mod) server.moduleGraph.invalidateModule(mod);
        server.ws.send({ type: 'full-reload' });
      };
      server.watcher.on('change', reload);
      server.watcher.on('add', reload);
      server.watcher.on('unlink', reload);
    },
    // github pages only serves files that exist, so each route gets its own copy
    generateBundle(_, bundle) {
      const index = bundle['index.html'];
      if (!index || index.type !== 'asset') return;
      const html = String(index.source);
      const pages: {
        file: string;
        title: string;
        url: string;
        noindex?: boolean;
      }[] = [
        { file: '404.html', title: '404 · verkko.dev', url: '/' },
        {
          file: 'cv/index.html',
          title: 'cv · verkko.dev',
          url: '/cv/',
          noindex: true,
        },
        { file: 'blog/index.html', title: 'blog · verkko.dev', url: '/blog/' },
        ...rendered.map((p) => ({
          file: `blog/${p.slug}/index.html`,
          title: `${stripTags(p.title)} · verkko.dev`,
          url: `/blog/${p.slug}/`,
        })),
      ];
      for (const page of pages) {
        const source = withMeta(
          html,
          page.title,
          `https://verkko.dev${page.url}`,
        );
        this.emitFile({
          type: 'asset',
          fileName: page.file,
          source: page.noindex ? withNoindex(source) : source,
        });
      }
    },
  };
};
