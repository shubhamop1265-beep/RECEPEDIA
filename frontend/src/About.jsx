import React from 'react';
import { ChefHat, Heart, Zap, Coffee, ChevronRight } from 'lucide-react';
import './About.css';

// About Us Page Component for Recipedia
const About = () => {
    return (
        <div className="about-container">

            {/* Header Banner */}
            <header className="about-header">
                <div className="about-header-overlay"></div>
                <h1>The Heart Behind Recipedia</h1>
            </header>

            <div className="about-content">
                {/* Our Story */}
                <section className="story-section">
                    <h2>Our Culinary Journey</h2>
                    <div className="story-text">
                        <p>
                            **Recipedia** was born from a simple idea: to create the ultimate gathering place for food lovers, whether you're a seasoned chef or just boiling your first egg. We believe that every dish tells a story, and every cook, regardless of skill, deserves a platform to share their passion.
                        </p>
                        <p>
                            The digital world was cluttered with complex, confusing recipe sites. We wanted to build something intuitive, vibrant, and focused purely on the joy of cooking. By connecting home cooks with professional-grade recipes and easy-to-follow guides, Recipedia quickly grew into a thriving, global kitchen community.
                        </p>
                        <p>
                            From authentic street food secrets to modern, healthy twists on classics, our platform is constantly evolving thanks to the incredible creativity of our users. We're more than just recipes; we are a movement dedicated to making every meal memorable.
                        </p>
                    </div>
                </section>

                {/* Our Mission */}
                <section>
                    <h2 style={{ textAlign: 'center', color: 'var(--recipedia-orange)', fontSize: '32px', marginBottom: '40px' }}>
                        What We Believe
                    </h2>
                    <div className="mission-grid">
                        <div className="mission-card">
                            <div className="icon-container"><ChefHat size={36} /></div>
                            <h3>Empower Every Cook</h3>
                            <p>To provide clear, concise, and trustworthy cooking instructions that empower anyone to succeed in the kitchen, regardless of their experience level.</p>
                        </div>
                        <div className="mission-card">
                            <div className="icon-container"><Heart size={36} /></div>
                            <h3>Foster Community</h3>
                            <p>To build a welcoming space where users can share their dishes, exchange honest feedback, and celebrate the diverse flavors of the world.</p>
                        </div>
                        <div className="mission-card">
                            <div className="icon-container"><Zap size={36} /></div>
                            <h3>Inspire Creativity</h3>
                            <p>To constantly feature new and innovative recipes, seasonal collections, and culinary trends that spark imagination and encourage experimentation.</p>
                        </div>
                    </div>
                </section>

                {/* Call to Action */}
                <section className="cta-section">
                    <h2>Ready to Join the Recipedia Family?</h2>
                    <p>Start your culinary adventure today by submitting your favorite recipe or exploring a new cuisine.</p>
                    <a href="#" className="cta-button">
                        Explore Recipes
                        <ChevronRight size={20} className="icon" />
                    </a>
                </section>
            </div>
        </div>
    );
};

export default About;
