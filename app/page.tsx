'use client';

import Link from "next/link";
import styles from './styles/home.module.css';
import { instrumentSans } from './fonts';
import { useState, useEffect } from 'react';

export default function Home() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [trail, setTrail] = useState([
    { x: 0, y: 0 },
    { x: 0, y: 0 },
    { x: 0, y: 0 }
  ]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const updateTrail = () => {
      setTrail(prevTrail => {
        const newTrail = [...prevTrail];
        newTrail.unshift({ x: mousePos.x, y: mousePos.y });
        newTrail.pop();
        return newTrail;
      });
    };

    const intervalId = setInterval(updateTrail, 50);
    return () => clearInterval(intervalId);
  }, [mousePos]);

  // Add your prototypes to this array
  const prototypes = [
    {
      title: 'Getting started',
      description: 'How to create a prototype',
      path: '/prototypes/example'
    },
    {
      title: 'Confetti button',
      description: 'An interactive button that creates a colorful confetti explosion',
      path: '/prototypes/confetti-button'
    },
    // Add your new prototypes here like this:
    // {
    //   title: 'Your new prototype',
    //   description: 'A short description of what this prototype does',
    //   path: '/prototypes/my-new-prototype'
    // },
  ];

  return (
    <div className={`${styles.container} ${instrumentSans.className}`}>
      <div className={styles.gridBackground}></div>
      <div className={styles.scanlines}></div>
      
      {/* Cursor trail sparkles */}
      {trail.map((pos, index) => (
        <img
          key={index}
          src="/playground/sparkles.gif"
          alt=""
          className={styles.cursorSparkle}
          style={{
            left: `${pos.x}px`,
            top: `${pos.y}px`,
            width: `${60 - index * 15}px`,
            opacity: 1 - index * 0.3,
          }}
        />
      ))}
      
      <header className={styles.header}>
        <img 
          src="/playground/blob-hearts.gif" 
          alt="" 
          className={styles.blobHeart1}
        />
        <img 
          src="/playground/blob-hearts.gif" 
          alt="" 
          className={styles.blobHeart2}
        />
        <img 
          src="/playground/blob-hearts.gif" 
          alt="" 
          className={styles.blobHeart3}
        />
        <h1 className={styles.glitchTitle} data-text="HELEN'S PROTOTYPES">
          HELEN'S PROTOTYPES
        </h1>
        <div className={styles.subtitle}>エ ス テ テ ィ ッ ク ✧ AESTHETIC</div>
      </header>

      <main className={styles.main}>
        <div className={styles.grid}>
          {/* Goes through the prototypes list (array) to create cards */}
          {prototypes.map((prototype, index) => (
            <Link 
              key={index}
              href={prototype.path} 
              className={styles.card}
            >
              <div className={styles.cardGlow}></div>
              <img 
                src="/playground/sparkles.gif" 
                alt="" 
                className={styles.cardSparkles}
              />
              <div className={styles.cardContent}>
                <div className={styles.cardIcon}>⟡</div>
                <h3 className={styles.cardTitle}>{prototype.title}</h3>
                <p className={styles.cardDescription}>{prototype.description}</p>
                <div className={styles.cardFooter}>► LAUNCH</div>
              </div>
            </Link>
          ))}
        </div>
      </main>

      <footer className={styles.footer}>
        <span>ＶＡＰＯＲ　ＷＡＶＥ</span>
        <span>♡</span>
        <span>Ｙ２Ｋ</span>
      </footer>
    </div>
  );
}
