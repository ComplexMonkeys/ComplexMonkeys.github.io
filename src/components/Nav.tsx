const links = [
  { label: 'github', href: 'https://github.com/ComplexMonkeys' },
  { label: 'media', href: 'https://media.verkko.dev' },
  { label: 'status', href: 'https://status.verkko.dev' },
];

export const Nav = () => {
  return (
    <nav className="border-b border-line">
      <div className="mx-auto flex min-h-14 max-w-5xl flex-wrap items-center justify-between gap-3 px-6 py-2">
        <a href="/" className="text-base font-bold text-neutral-50">
          <span className="text-accent">~/</span>verkko.dev
          <span
            aria-hidden="true"
            className="ml-1 inline-block h-[18px] w-[9px] translate-y-[3px] bg-accent motion-safe:animate-blink"
          />
        </a>
        <ul className="flex gap-5">
          {links.map(({ label, href }) => (
            <li key={label}>
              <a href={href} className="hover:text-neutral-50 hover:underline">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};
