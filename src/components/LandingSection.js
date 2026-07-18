import React from 'react';
import './LandingSection.css';

const profileImage = '/profile-brian.jpg';

export default function LandingSection() {
  return (
    <section id="landing" className="landing">
      <div className="landing__inner">
        <div className="landing__avatar-wrap">
          <div className="landing__avatar">
            <img src={profileImage} alt="Brian Bedoya profile avatar" width="260" height="260" />
          </div>
          <div className="landing__status">
            <span className="landing__status-dot" />
            Available for hire
          </div>
        </div>

        <div className="landing__text">
          <h1 className="landing__name">Hello, I am Brian</h1>
          <p className="landing__role">A frontend developer specialised in React</p>
          <p className="landing__bio">
            I build clean, responsive web interfaces with React and modern front-end tools.
            My focus is smooth user experiences, sharp visuals, and code that stays easy to work with.
          </p>
          <div className="landing__tags" aria-label="Skills">
            {['React', 'JavaScript', 'UI Design', 'Responsive Layout', 'Clean Code'].map((tag) => (
              <span key={tag} className="landing__tag">{tag}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
