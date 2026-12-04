import React from 'react';
import { createRoot } from 'react-dom/client';
import { moments } from './moments.js';
import './styles.css';

function Moments() {
  return (
    <section id="moments" className="moments" aria-labelledby="moments-title">
      <h2 id="moments-title">My Jets moments</h2>
      <div className="moments-grid">
        {moments.map(({ id, photo, alt, title, caption }) => (
          <figure className="moment" key={id}>
            {photo ? (
              <img className="moment-photo" src={photo} alt={alt} loading="lazy" />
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
        <div className="wrap topbar-inner">
          <a className="wordmark" href="#main"><span aria-hidden="true" /> OWEN</a>
          <nav aria-label="Main navigation"><a href="#why">Why the Jets</a><a href="#moments">My moments</a><a href="#project">The project</a></nav>
        </div>
      </header>
      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="field" aria-hidden="true"><div className="midfield" /></div>
          <div className="wrap hero-inner">
            <p className="eyebrow">A note to the New York Jets</p>
            <h1 id="hero-title">Built for<br /><em>Sundays.</em></h1>
            <p className="intro">I'm Owen, a diehard Jets fan. I built this site to show how much it would mean to bring my work to the team I root for.</p>
            <a className="button" href="#why">Why I want to join</a>
          </div>
        </section>
        <div className="wrap story">
          <section id="why" className="story-row">
            <p className="eyebrow">Why the Jets</p>
            <div><h2>I want to give back to the team I root for.</h2><p>As a fan, I know how much a Sunday can mean. I'd love to help create those moments for the people who make the Jets part of their lives, the same way I've made them part of mine.</p></div>
          </section>
          <Moments />
          <section id="project" className="story-row">
            <p className="eyebrow">The project</p>
            <div><h2>A small site I made for this application.</h2><p>I used React to build a single page with a football-field motif and a layout that works on phones and desktops.</p></div>
          </section>
        </div>
      </main>
      <footer><div className="wrap footer-inner"><p>Thanks for taking a look.<br /><strong>Owen</strong></p><p>Personal application project</p></div></footer>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
