import { Footer } from './components/Footer';
import { Nav } from './components/Nav';
import { Projects } from './components/Projects';

export const App = () => {
  return (
    <div className="flex min-h-screen flex-col">
      <Nav />
      <main className="flex-grow">
        <Projects />
      </main>
      <Footer />
    </div>
  );
};
