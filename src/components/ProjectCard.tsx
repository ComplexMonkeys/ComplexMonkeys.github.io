import type { Project } from '../data/projects';

interface ProjectCardProps {
  project: Project;
}

export const ProjectCard = ({ project }: ProjectCardProps) => {
  const { title, image, description, sourceUrl, liveUrl } = project;

  return (
    <div className="max-w-sm rounded overflow-hidden shadow-2xl border-neutral-700 border my-4 lg:my-0 mx-4 lg:mx-0">
      <img
        className="w-full h-max border-b border-neutral-700"
        src={image}
        alt={title}
      />
      <div className="px-6 py-4 text-center">
        <div className="font-bold text-xl mb-2 text-amber-500">{title}</div>
        <p className="text-white text-base min-h-12">{description}</p>
        <div
          className={`mt-4 flex ${
            liveUrl ? 'justify-between' : 'justify-center'
          }`}
        >
          <a
            href={sourceUrl}
            className="bg-blue-500 hover:brightness-75 text-white font-bold py-2 px-4 rounded"
          >
            Source Code
          </a>
          {liveUrl && (
            <a
              href={liveUrl}
              className="bg-green-500 hover:brightness-75 text-white font-bold py-2 px-4 rounded"
            >
              Deployment
            </a>
          )}
        </div>
      </div>
    </div>
  );
};
