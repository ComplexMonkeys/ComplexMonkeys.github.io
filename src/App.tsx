import { Footer } from './components/Footer';
import { Nav } from './components/Nav';
import { Projects } from './components/Projects';

export const App = () => {
  return (
    <div className="flex flex-col justify-between min-h-screen">
      <div>
        <Nav />
        <Projects />
      </div>
      <Footer />
    </div>
  );
};
