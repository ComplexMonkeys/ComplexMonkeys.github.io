const links = [
  { label: 'blog', href: '/blog/' },
  { label: 'github', href: 'https://github.com/ComplexMonkeys' },
  { label: 'media', href: 'https://media.verkko.dev', offline: true },
  { label: 'status', href: 'https://status.verkko.dev', offline: true },
];

// directory shown after the logo
const pagePath = () =>
  window.location.pathname.startsWith('/blog') ? '/blog' : '';

export const Nav = () => {
  const onBlog = window.location.pathname.startsWith('/blog');
  const path = pagePath();

  return (
    <nav className="border-b border-line">
      <div className="mx-auto flex min-h-14 max-w-5xl flex-wrap items-center justify-between gap-3 px-6 py-2">
        <a href="/" className="text-base font-bold text-neutral-50">
          <span className="text-accent">~/</span>verkko.dev
          {path && <span className="font-normal text-muted">{path}</span>}
          <span
            aria-hidden="true"
            className="ml-1 inline-block h-[18px] w-[9px] translate-y-[3px] bg-accent motion-safe:animate-blink"
          />
        </a>
        <ul className="flex gap-5">
          {links.map(({ label, href, offline }) => (
            <li key={label}>
              {offline ? (
                <span
                  title={`${label} is offline for now`}
                  className="cursor-default text-muted line-through decoration-line"
                >
                  {label}
                  <span className="sr-only"> (offline)</span>
                </span>
              ) : (
                <a
                  href={href}
                  aria-current={label === 'blog' && onBlog ? 'page' : undefined}
                  className="hover:text-neutral-50 hover:underline aria-[current=page]:text-accent"
                >
                  {label}
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};
