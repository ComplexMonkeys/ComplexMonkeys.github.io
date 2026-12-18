import type { Project } from '../data/projects';

interface ProjectCardProps {
  project: Project;
}

export const ProjectCard = ({ project }: ProjectCardProps) => {
  const { title, slug, type, image, description, sourceUrl, liveUrl } = project;

  return (
    <article className="flex flex-col overflow-hidden rounded-md border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-3.5 py-2.5">
        <h2 className="font-bold text-neutral-50">
          <span className="text-accent">▸</span> {slug}/
        </h2>
        <span className={`text-xs ${liveUrl ? 'text-accent' : 'text-muted'}`}>
          {liveUrl ? `● live · ${type}` : type}
        </span>
      </div>
      <img
        src={image}
        alt={title}
        className="aspect-[16/10] w-full object-cover object-top"
      />
      <div className="flex flex-grow flex-col gap-3 p-3.5">
        <p className="leading-relaxed text-neutral-400"># {description}</p>
        <div className="mt-auto flex gap-4">
          {liveUrl && (
            <a
              href={liveUrl}
              className="flex min-h-11 items-center text-accent hover:underline"
            >
              [ open ]
            </a>
          )}
          <a
            href={sourceUrl}
            className="flex min-h-11 items-center hover:text-neutral-50 hover:underline"
          >
            [ source ]
          </a>
        </div>
      </div>
    </article>
  );
};
