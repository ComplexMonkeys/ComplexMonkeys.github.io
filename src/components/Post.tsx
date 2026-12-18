import { posts } from 'virtual:posts';
import { Prompt } from './Prompt';

const Back = () => (
  <a
    href="/blog/"
    className="mt-12 inline-block text-muted hover:text-accent hover:underline"
  >
    cd ../
  </a>
);

export const Post = ({ slug }: { slug: string }) => {
  const post = posts.find((p) => p.slug === slug);

  return (
    <article className="mx-auto w-full max-w-5xl px-6 pt-16">
      <div className="max-w-[72ch]">
        <Prompt command={`cat ./blog/${slug}.tex`} />
        {post ? (
          <>
            <h1
              className="mt-4 text-xl text-neutral-50"
              dangerouslySetInnerHTML={{ __html: post.title }}
            />
            <p className="mt-1 text-muted">
              {post.date} · {post.minutes} min read
            </p>
            <div
              className="post mt-8"
              dangerouslySetInnerHTML={{ __html: post.html }}
            />
          </>
        ) : (
          <p className="mt-4">
            cat: ./blog/{slug}.tex: No such file or directory
          </p>
        )}
        <Back />
      </div>
    </article>
  );
};
