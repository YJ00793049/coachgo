import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import '../components/field-notes.css';

const team = [
  { name: 'Yuvraj Jindal', role: 'Founder', photo: '/yuvi.jpg', story: 'Yuvraj spent years playing travel ball and varsity baseball. Whenever he needed a coach for a specific part of his game, he found himself starting the search from scratch. That experience led him to start CoachGo.' },
  { name: 'Ethan Wong', role: 'Founding engineer', photo: '/ethan.jpeg', story: 'Ethan knew the same frustration from playing baseball. When Yuvraj shared the idea, Ethan helped build a place where players could find and contact a specialist.' },
];

const TEAM_PHOTO = {
  src: '/about/coachgo-team-on-field.webp',
  width: 1206,
  height: 876,
  alt: 'Yuvraj Jindal and Ethan Wong standing with a baseball team on the field at dusk',
  caption: 'The CoachGo team on the field. Yuvraj Jindal is in the blue shirt, with Ethan Wong on his right.',
};

export default function AboutPage() {
  return (
    <div className="field-page">
      <div className="field-wrap">
        <section className="field-hero">
          <div>
            <p className="field-kicker mb-5">About CoachGo</p>
            <h1>Why we built CoachGo</h1>
            <p className="field-copy mt-6">Growing up playing baseball, we found coaches through teammates and word of mouth. Finding someone who could help with a specific part of the game took trial and error. We built CoachGo to give players a clearer place to start.</p>
            <p className="field-copy mt-4">The field is where the idea started, and players are who we build it for: anyone who wants to sharpen one part of their game and needs to know who can help.</p>
          </div>
          <figure className="about-team-photo">
            <img src={TEAM_PHOTO.src} alt={TEAM_PHOTO.alt} width={TEAM_PHOTO.width} height={TEAM_PHOTO.height} />
            <figcaption>{TEAM_PHOTO.caption}</figcaption>
          </figure>
        </section>
        <section className="field-section">
          <h2 className="mb-7">Meet the team</h2>
          <div className="grid gap-7 md:grid-cols-2">
            {team.map(person => (
              <article key={person.name} className="field-cta">
                <img src={person.photo} alt={person.name} width={112} height={112} loading="lazy" className="h-28 w-28 rounded-3xl object-cover object-top mb-5" />
                <h3>{person.name}</h3>
                <p className="font-medium mt-1">{person.role}</p>
                <p className="mt-3">{person.story}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="field-section">
          <div className="about-closing">
            <h2>Built by players, for players</h2>
            <div>
              <p className="field-copy">We are still close to the game we are building for. Every coach on CoachGo has a profile a player can read, compare and reach out to directly, so the first conversation starts with the right person.</p>
              <p className="field-copy mt-4">We are starting in San Diego and growing one coach and one player at a time.</p>
              <div className="field-actions mt-6">
                <Link to="/coaches" className="field-button">Find a coach <ArrowRight size={16} /></Link>
                <Link to="/contact" className="field-button field-button--outline">Get in touch</Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
