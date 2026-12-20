import { Blog } from './components/Blog';
import { Cv } from './components/Cv';
import { Footer } from './components/Footer';
import { Home } from './components/Home';
import { Nav } from './components/Nav';
import { NotFound } from './components/NotFound';
import { Post } from './components/Post';

const page = () => {
  const path = window.location.pathname.replace(/\/+$/, '');
  if (path === '/blog') return <Blog />;
  if (path.startsWith('/blog/')) return <Post slug={path.slice(6)} />;
  if (path === '/cv') return <Cv />;
  if (path === '') return <Home />;
  return <NotFound />;
};

export const App = () => {
  return (
    <div className="relative flex min-h-screen flex-col print:block print:min-h-0">
      <Nav />
      <main className="flex-grow">{page()}</main>
      <Footer />
    </div>
  );
};
