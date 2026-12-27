'use client';

import Link from 'next/link';
import { useState } from 'react';
import styles from './HeroSection.module.css';

const roles = {
  patient: ['Add a sample record', 'Choose a doctor', 'Review sharing permissions'],
  doctor: ['Open shared records', 'Review a sample report', 'Check appointment details'],
};

export default function HeroSection({ preview = false }: { preview?: boolean }) {
  const [role, select] = useState<'patient' | 'doctor'>('patient');
  return <section className={styles.hero}>
    <div className={styles.grid}>
      <div>
        <small>MediChain AI / Research prototype</small>
        <h1>Who can see <em>your records?</em></h1>
        <p>Explore how patients share a record and how doctors review it. Use fictional data only.</p>
        <div className={styles.switch} role="group" aria-label="Choose your role">
          {(['patient','doctor'] as const).map(r=>
            <button key={r} aria-pressed={role===r} onClick={()=>select(r)}>{r==='patient'?'Patient':'Doctor'}</button>)}
        </div>
        {preview ? <a className={styles.action} href="#research">Explore the research ↓</a> : <Link className={styles.action} href={'/register?role='+role}>Register as a {role} →</Link>}
      </div>
      <div className={styles.preview} aria-live="polite">
        <small>{role} workflow</small>
        <svg viewBox="0 0 380 168" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
          {Array.from({length:16},(_,i)=><rect key={i} width="140" height="84" rx="42"
            transform={`translate(${55+i*8} ${55-i*2}) rotate(${role==='patient'?-28:28} 70 42)`}/>)}
        </svg>
        <ol>{roles[role].map((step,i)=><li key={step}><span>0{i+1}</span>{step}</li>)}</ol>
      </div>
    </div>
    <aside id="research" className={styles.paper}>
      <small>Accepted at ICDDS 2026</small>
      <h2>MediChain AI: Post-Quantum Security in Decentralized Health Records</h2>
      <p>The paper explores temporary access to records in emergencies. The prototype demonstrates selected workflows.</p>
      <a href="https://marellavenkatadeepak.github.io/marella-portfolio/medichain-ai.pdf">Read paper (PDF) ↗</a>
      <a href="https://ieeecsbangalorechapter.github.io/icdds/accepted-papers.html">Verify acceptance ↗</a>
    </aside>
  </section>;
}
