export const Footer = () => {
  return (
    <footer className="mt-16 border-t border-line print:hidden">
      <div className="mx-auto flex max-w-5xl flex-wrap justify-between gap-x-6 gap-y-2 px-6 py-5 text-[13px] text-muted">
        <p>exit 0 · more to come soon</p>
        <p>
          <span className="text-amber-400/80">●</span> media and status are
          offline for now,{' '}
          <span className="whitespace-nowrap">
            back when I am
            <svg
              viewBox="0 0 15 10"
              className="ml-2 inline-block h-2.5 w-[15px] -translate-y-px rounded-[1px] align-middle opacity-70"
              role="img"
              aria-label="Japan"
            >
              <rect width="15" height="10" fill="#f5f5f5" />
              <circle cx="7.5" cy="5" r="3" fill="#bc002d" />
            </svg>
          </span>
        </p>
      </div>
    </footer>
  );
};
