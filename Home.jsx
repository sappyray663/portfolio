import { Link } from 'react-router-dom';
import useTitle from '../hooks/useTitle.js';

export default function Home() {
  useTitle('Home');
  return (
    <main className="reveal">
      <section className="hero">
        <div className="container">
          <h1 className="hero-title">Hi, I'm Saptashwa Ray</h1>
          <p className="hero-subtitle">a Front end Developer</p>
          <p className="hero-description">
            I create beautiful, functional web experiences with clean code and modern design.
          </p>
          <div className="btn-row">
            <Link to="/projects" className="btn">View Projects</Link>
            <Link to="/journey" className="btn">My Journey</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
