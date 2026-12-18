import { projects } from '../data/projects';
import { ProjectCard } from './ProjectCard';

export const Projects = () => {
  return (
    <>
      <h1 className="font-bold text-4xl text-center mb-8 mt-12 text-amber-500">
        Projects
      </h1>
      <div className="flex flex-wrap justify-center lg:space-x-8 lg:mx-auto max-w-screen-xl">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </>
  );
};
