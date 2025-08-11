import { Hero, Categories, FeatureProducts, PromoBanner } from '../components';
import './Home.css';

function Home() {
  return (
    <>
      <Hero />
      <div className="home-container">
        <section className="home-section after-hero">
          <Categories />
        </section>
        
        <section className="home-section">
          <FeatureProducts />
        </section>
        
        <section className="home-section">
          <PromoBanner />
        </section>
      </div>
    </>
  )
}

export default Home;
