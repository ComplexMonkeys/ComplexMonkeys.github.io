import { projects } from '../data/projects';
import { ProjectCard } from './ProjectCard';

const Prompt = ({ command }: { command: string }) => (
  <p className="text-muted">
    <span className="text-accent">$</span> {command}
  </p>
);

export const Projects = () => {
  return (
    <section className="mx-auto w-full max-w-5xl px-6">
      <header className="flex flex-col gap-2 pb-10 pt-16">
        <Prompt command="whoami" />
        <h1 className="text-xl text-neutral-50">
          ComplexMonkeys. Solutions to problems, big and small.
        </h1>
        <div className="mt-5">
          <Prompt command="ls ./projects" />
        </div>
      </header>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-5">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
        <div className="flex min-h-[200px] items-center justify-center rounded-md border border-dashed border-line text-muted">
          mkdir next-project/ …
        </div>
      </div>
    </section>
  );
};
