import React from 'react';
import { createRoot } from 'react-dom/client';
import { moments } from './moments.js';
import './styles.css';


const profilePhoto = 'jetsprof.png';

function Moments() {
  return (
    <section id="moments" className="moments" aria-labelledby="moments-title">
      <h2 id="moments-title">My Jets moments</h2>
      <div className="moments-grid">
        {moments.map(({ id, photo, alt, title, caption }) => (
          <figure className="moment" key={id}>
            {photo ? (
              <img className="moment-photo" src={`${import.meta.env.BASE_URL}${photo.slice(1)}`} alt={alt} loading="lazy" />
            ) : (
              <div className="moment-photo moment-placeholder">Your photo here</div>
            )}
            <figcaption>
              <h3>{title || 'Add a title'}</h3>
              <p>{caption || 'Add a short caption about this memory.'}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="topbar">
        <p className="wrap chant"><span>J-E-T-S</span> Jets! Jets! Jets!</p>
      </header>
      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="field" aria-hidden="true"><div className="midfield" /></div>
          <div className="wrap hero-inner">
            <div>
              <h1 id="hero-title">Why I want to join the Jets</h1>
              <p className="intro">I'm Owen Byron, a diehard Jets fan. I built this site to show how much it would mean to work for the team I love.</p>
              <a className="button" href="#moments">See my Jets moments</a>
            </div>
            <div className="profile">
              {profilePhoto ? (
                <img src={`${import.meta.env.BASE_URL}photos/${encodeURIComponent(profilePhoto)}`} alt="Owen" />
              ) : (
                <div className="profile-placeholder">Your profile photo here</div>
              )}
            </div>
          </div>
        </section>
        <div className="wrap story">
          <section id="why" className="story-row">
            <div><h2>I want to give back to the team I love</h2><p>I have been a New York Jets fan since I was six. I grew up loving New York sports, and they are a part of who I am. Football, however, has always been the sport I love the most. My whole family are huge Jets fans, and being able to go to games and share moments with them has made this team even more special to me. This team has brought me countless memories, and has brought me close to a great community of loyal fans. I bleed green, so to be a part of this team in any capacity would be a dream come true.</p></div>
          </section>
          <Moments />
        </div>
      </main>
      <footer aria-hidden="true" />
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
