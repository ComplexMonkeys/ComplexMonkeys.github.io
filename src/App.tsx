import { Blog } from './components/Blog';
import { Footer } from './components/Footer';
import { Nav } from './components/Nav';
import { NotFound } from './components/NotFound';
import { Post } from './components/Post';
import { Projects } from './components/Projects';

const page = () => {
  const path = window.location.pathname.replace(/\/+$/, '');
  if (path === '/blog') return <Blog />;
  if (path.startsWith('/blog/')) return <Post slug={path.slice(6)} />;
  if (path === '') return <Projects />;
  return <NotFound />;
};

export const App = () => {
  return (
    <div className="flex min-h-screen flex-col">
      <Nav />
      <main className="flex-grow">{page()}</main>
      <Footer />
    </div>
  );
};
