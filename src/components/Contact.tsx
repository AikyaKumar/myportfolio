import { useState } from 'react';
import { LINKS } from '../data/story';
import { asset } from '../lib/asset';

const PLANE = 'M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z';

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [photoOk, setPhotoOk] = useState(true);
  const copy = () => {
    const done = () => { setCopied(true); setTimeout(() => setCopied(false), 2200); };
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(LINKS.email).then(done, () => { location.href = `mailto:${LINKS.email}`; });
    else location.href = `mailto:${LINKS.email}`;
  };
  return (
    <section className="cta" id="contact">
      <div className="wrap">
        <p className="eyebrow">Gate open</p>
        <h2>Ready for takeoff?</h2>
        <p className="lead">I'm interviewing for full-time Data Science, MLOps and AI Engineering roles in Germany and remote. Tell me where your team is headed.</p>
        <div className="bp glass">
          <div className="bp-main">
            <div className="bp-head mono"><span>Boarding pass</span><span>Data Science class</span></div>
            <div className="bp-route">
              <div><b>LH Group</b><span>Where I've been</span></div>
              <div className="ln"><svg viewBox="0 0 24 24" aria-hidden="true"><path d={PLANE} /></svg></div>
              <div><b>Your team</b><span>Where I'm going</span></div>
            </div>
            <div className="bp-grid">
              <div><span>Passenger</span><b>Sira Kumar / Aikya</b></div>
              <div><span>Role</span><b>Data Scientist · ML &amp; MLOps</b></div>
              <div><span>Status</span><b>Available immediately</b></div>
              <div><span>Work authorisation</span><b>Eligible to work in Germany</b></div>
              <div><span>Languages</span><b>English C1 · German B1</b></div>
              <div><span>Carry-on</span><b>Databricks, PyTorch Geometric, Azure ML, Spark, dbt</b></div>
            </div>
          </div>
          <div className="bp-stub">
            {photoOk && <div className="ph"><img src={asset('contact.jpeg')} alt="Aikya Sira Kumar" loading="lazy" onError={() => setPhotoOk(false)} /></div>}
            <div className="barcode" aria-hidden="true" />
            <small className="mono">Seat: any team</small>
          </div>
        </div>
        <div className="cta-btns">
          <a className="btn main" href={asset('resume.pdf')}>Download resume</a>
          <button className="btn" type="button" onClick={copy}>Copy email</button>
          <span className="copied" role="status">{copied ? 'Copied ✓' : ''}</span>
          <a className="btn ib" href={`mailto:${LINKS.email}`} aria-label="Email" title="Email">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z" /></svg>
          </a>
          <a className="btn ib" href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
          </a>
          <a className="btn ib" href={LINKS.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" /></svg>
          </a>
        </div>
      </div>
    </section>
  );
}
