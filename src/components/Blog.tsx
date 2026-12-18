import { posts } from 'virtual:posts';
import { Prompt } from './Prompt';

const kilobytes = (bytes: number) => `${(bytes / 1024).toFixed(1)}k`;

export const Blog = () => {
  return (
    <section className="mx-auto w-full max-w-5xl px-6 pt-16">
      <Prompt command="ls -l ./blog" />
      <table className="mt-4">
        <tbody>
          {posts.map((post) => (
            <tr key={post.slug}>
              <td className="py-1 pr-5 align-top text-muted">{post.date}</td>
              <td className="hidden py-1 pr-5 align-top text-muted sm:table-cell">
                {kilobytes(post.size)}
              </td>
              <td className="py-1 align-top">
                <a
                  href={`/blog/${post.slug}/`}
                  className="text-neutral-50 hover:text-accent hover:underline"
                >
                  {post.slug}.tex
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-6 text-muted">
        {posts.length} {posts.length === 1 ? 'post' : 'posts'}
      </p>
      <a
        href="/"
        className="mt-12 inline-block text-muted hover:text-accent hover:underline"
      >
        cd ../
      </a>
    </section>
  );
};
