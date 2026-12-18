# verkko

Source code for [verkko.dev](https://verkko.dev), a personal site listing projects with links to their source code and live versions.

React, TypeScript, Vite, Tailwind CSS.

## Development

Requires Node 22.12 or newer (version pinned in `.nvmrc`) and [pandoc](https://pandoc.org/installing.html) for the blog.

```sh
npm install
npm run dev
```

Dev server: http://localhost:5173

## Blog

Posts are LaTeX files kept in a separate private repository, cloned into `posts/` and converted with pandoc at build time. Without it the blog is empty. A post at `posts/<slug>.tex` is published at `/blog/<slug>/`, files starting with `_` are not.

## License

GPL-3.0
