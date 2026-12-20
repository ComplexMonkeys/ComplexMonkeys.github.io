import { cv } from 'virtual:posts';
import { Prompt } from './Prompt';

export const Cv = () => (
  <article className="mx-auto w-full max-w-5xl px-6 pt-16 print:p-0">
    <div className="max-w-[72ch] print:max-w-none">
      <div className="print:hidden">
        <Prompt command="cat cv.tex" />
      </div>
      {cv ? (
        <>
          <h1
            className="mt-4 text-xl text-neutral-50"
            dangerouslySetInnerHTML={{ __html: cv.title }}
          />
          <div
            className="post cv mt-2"
            dangerouslySetInnerHTML={{ __html: cv.html }}
          />
          <p className="mt-10 text-muted print:hidden">
            last updated {cv.date}
          </p>
        </>
      ) : (
        <p className="mt-4">cat: cv.tex: No such file or directory</p>
      )}
      <a
        href="/"
        className="mt-12 inline-block text-muted hover:text-accent hover:underline print:hidden"
      >
        cd ../
      </a>
    </div>
  </article>
);
