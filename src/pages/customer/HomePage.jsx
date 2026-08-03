
import {
  ArrowRight,
  Sparkles,
} from "lucide-react";

import { Link } from "react-router-dom";

import "./HomePage.css";

function HomePage() {
  return (
    <main className="home-page">
      <section className="home-hero app-container">
        <div className="hero-copy">
          <div className="hero-kicker">
            <Sparkles size={15} />
            AI-powered discovery
          </div>

          <h1 className="display-font">
            Find what fits
            <span> your world.</span>
          </h1>

          <p>
            Explore products, discover smarter
            recommendations and move from
            inspiration to checkout without the
            noise.
          </p>

          <div className="hero-actions">
            <Link
              className="hero-primary"
              to="/products"
            >
              Explore products
              <ArrowRight size={18} />
            </Link>

            <Link
              className="hero-secondary"
              to="/recommendations"
            >
              Discover with AI
            </Link>
          </div>
        </div>

        <div
          className="hero-scene"
          aria-hidden="true"
        >
          <div className="scene-orbit orbit-one" />
          <div className="scene-orbit orbit-two" />

          <div className="scene-sphere">
            <span>SHOP</span>
          </div>

          <div className="floating-card card-one">
            CURATED
          </div>

          <div className="floating-card card-two">
            INTELLIGENT
          </div>
        </div>
      </section>
    </main>
  );
}

export default HomePage;