import { Prompt } from './Prompt';

export const NotFound = () => {
  const path = window.location.pathname;

  return (
    <section className="mx-auto w-full max-w-5xl px-6 pt-16">
      <Prompt command={`cd ${path}`} />
      <p className="mt-2">bash: cd: {path}: No such file or directory</p>
      <p className="mt-6 text-muted">
        <span className="text-accent">$</span>{' '}
        <a
          href="/"
          className="text-neutral-50 hover:text-accent hover:underline"
        >
          cd ~
        </a>
      </p>
    </section>
  );
};
