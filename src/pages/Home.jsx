import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Globe, Layout } from 'lucide-react';
import './Home.css';

const Home = () => {
  return (
    <div className="home-container">
      <section className="hero-section">
        <h1 className="hero-title">
          Everything You Are.<br/>
          In One <span className="gradient-text">Simple Link.</span>
        </h1>
        <p className="hero-subtitle">
          Join photographers, gamers, writers, and creators who use MyLinks to share their digital presence.
        </p>
        <div className="hero-actions">
          <Link to="/register" className="btn btn-primary btn-lg">
            Get started for free <ArrowRight size={20} />
          </Link>
        </div>
      </section>

      <section className="features-grid">
        <div className="feature-card glass-panel">
          <div className="feature-icon"><Zap className="text-accent" /></div>
          <h3>Lightning Fast</h3>
          <p>Built on modern tech so your links load instantly.</p>
        </div>
        <div className="feature-card glass-panel">
          <div className="feature-icon"><Layout className="text-accent" /></div>
          <h3>Beautiful Design</h3>
          <p>We provide a premium feel layout right out of the box.</p>
        </div>
        <div className="feature-card glass-panel">
          <div className="feature-icon"><Globe className="text-accent" /></div>
          <h3>Connect Everywhere</h3>
          <p>One link to share across all your social media profiles.</p>
        </div>
      </section>
    </div>
  );
};

export default Home;
