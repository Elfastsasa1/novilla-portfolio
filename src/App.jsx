import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";

/* ─── INLINE STYLES ─────────────────────────────────────── */
const globalCSS = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;0,700;1,400;1,600&family=DM+Sans:wght@300;400;500;600&display=swap');

  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  :root {
    --cream: #FAF7F2;
    --ivory: #F3EDE3;
    --bone: #E8DDD0;
    --wine: #7C2D3E;
    --wine-lt: #A04054;
    --wine-pale: #F5E8EB;
    --navy: #1A1A2E;
    --navy-mid: #2E2E4A;
    --text: #2A2035;
    --text-mid: #5A4E6A;
    --text-lt: #9A8FAA;
    --gold: #C9A96E;
    --glass: rgba(250,247,242,0.75);
    --shadow: 0 8px 40px rgba(42,32,53,0.10);
    --shadow-sm: 0 4px 16px rgba(42,32,53,0.08);
  }

  html {
    scroll-behavior: smooth;
  }

  body {
    font-family: 'DM Sans', sans-serif;
    background: var(--cream);
    color: var(--text);
    overflow-x: hidden;
  }

  ::-webkit-scrollbar {
    width: 5px;
  }

  ::-webkit-scrollbar-track {
    background: var(--ivory);
  }

  ::-webkit-scrollbar-thumb {
    background: var(--wine);
    border-radius: 99px;
  }

  /* NAVBAR */
  .navbar {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 100;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 20px 5%;
    transition: all 0.4s ease;
  }

  .nav-scrolled {
    background: rgba(250,247,242,0.9);
    backdrop-filter: blur(16px);
    padding: 14px 5%;
    box-shadow: 0 2px 20px rgba(42,32,53,0.08);
    border-bottom: 1px solid rgba(201,169,110,0.2);
  }

  .nav-brand {
    font-family: 'Cormorant Garamond', serif;
    font-size: 1.6rem;
    font-weight: 700;
    color: var(--wine);
    letter-spacing: 0.05em;
  }

  .nav-links {
    display: flex;
    gap: 32px;
  }

  .nav-links a {
    font-size: 0.875rem;
    color: var(--text-mid);
    text-decoration: none;
    font-weight: 500;
    letter-spacing: 0.04em;
    transition: color 0.3s;
    position: relative;
  }

  .nav-links a::after {
    content: '';
    position: absolute;
    bottom: -3px;
    left: 0;
    right: 0;
    height: 1px;
    background: var(--wine);
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.3s;
  }

  .nav-links a:hover {
    color: var(--wine);
  }

  .nav-links a:hover::after {
    transform: scaleX(1);
  }

  /* SHARED */
  .eyebrow {
    display: inline-block;
    font-size: 0.72rem;
    font-weight: 600;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: var(--wine);
    border: 1px solid rgba(124,45,62,0.25);
    padding: 4px 14px;
    border-radius: 99px;
    margin-bottom: 16px;
  }

  .eyebrow-lt {
    color: rgba(245,232,235,0.8);
    border-color: rgba(245,232,235,0.3);
  }

  .sec-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(1.9rem,4vw,2.8rem);
    font-weight: 600;
    color: var(--text);
    line-height: 1.2;
    margin-bottom: 48px;
  }

  /* ORB */
  .orb {
    position: absolute;
    border-radius: 50%;
    filter: blur(80px);
    pointer-events: none;
    z-index: 0;
  }

  .o1 {
    width: 520px;
    height: 520px;
    background: radial-gradient(circle,rgba(124,45,62,0.13),transparent 70%);
    top: -100px;
    right: -80px;
  }

  .o2 {
    width: 400px;
    height: 400px;
    background: radial-gradient(circle,rgba(201,169,110,0.10),transparent 70%);
    bottom: 80px;
    left: -100px;
  }

  .o3 {
    width: 300px;
    height: 300px;
    background: radial-gradient(circle,rgba(124,45,62,0.07),transparent 70%);
    top: 50%;
    left: 40%;
  }

  .oc1 {
    width: 500px;
    height: 500px;
    background: radial-gradient(circle,rgba(201,169,110,0.14),transparent 70%);
    top: -60px;
    right: -100px;
  }

  .oc2 {
    width: 380px;
    height: 380px;
    background: radial-gradient(circle,rgba(245,232,235,0.18),transparent 70%);
    bottom: 0;
    left: -80px;
  }

  /* HERO */
  .hero {
    position: relative;
    min-height: 100vh;
    background: linear-gradient(160deg,var(--cream) 0%,var(--ivory) 50%,#EDE3D8 100%);
    overflow: hidden;
  }

  .hero-inner {
    position: relative;
    z-index: 1;
    max-width: 1160px;
    margin: 0 auto;
    padding: 140px 5% 80px;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 60px;
    align-items: center;
  }

  .badge {
    display: inline-block;
    width: fit-content;
    font-size: 0.72rem;
    font-weight: 600;
    letter-spacing: 0.12em;
    color: var(--gold);
    background: rgba(201,169,110,0.12);
    border: 1px solid rgba(201,169,110,0.3);
    padding: 6px 16px;
    border-radius: 99px;
    margin-bottom: 20px;
  }

  .hero-name {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(3rem,7vw,5.5rem);
    font-weight: 700;
    line-height: 1.05;
    color: var(--text);
    letter-spacing: -0.01em;
    margin-bottom: 24px;
  }

  .name-accent {
    color: var(--wine);
    font-style: italic;
  }

  .hero-hl {
    font-size: 1.05rem;
    font-weight: 500;
    line-height: 1.7;
    color: var(--text-mid);
    margin-bottom: 16px;
    max-width: 460px;
  }

  .hero-sub {
    font-size: 0.9rem;
    color: var(--text-lt);
    line-height: 1.8;
    max-width: 420px;
    margin-bottom: 36px;
  }

  .cta-row {
    display: flex;
    gap: 14px;
    flex-wrap: wrap;
  }

  .btn-p {
    display: inline-block;
    background: var(--wine);
    color: #fff;
    font-size: 0.875rem;
    font-weight: 600;
    letter-spacing: 0.05em;
    padding: 14px 30px;
    border-radius: 99px;
    text-decoration: none;
    transition: all 0.3s;
    box-shadow: 0 4px 20px rgba(124,45,62,0.28);
  }

  .btn-p:hover {
    background: var(--wine-lt);
    transform: translateY(-2px);
    box-shadow: 0 8px 30px rgba(124,45,62,0.36);
  }

  .btn-o {
    display: inline-block;
    background: transparent;
    color: var(--wine);
    font-size: 0.875rem;
    font-weight: 600;
    letter-spacing: 0.05em;
    padding: 13px 28px;
    border-radius: 99px;
    border: 1.5px solid rgba(124,45,62,0.5);
    text-decoration: none;
    transition: all 0.3s;
  }

  .btn-o:hover {
    background: rgba(124,45,62,0.06);
    border-color: var(--wine);
    transform: translateY(-2px);
  }

  /* HERO CARD */
  .card-wrap {
    display: flex;
    justify-content: center;
    perspective: 1000px;
  }

  .hero-card {
    position: relative;
    background: var(--glass);
    backdrop-filter: blur(24px);
    border: 1px solid rgba(255,255,255,0.85);
    border-radius: 28px;
    padding: 28px;
    width: 340px;
    box-shadow: var(--shadow),inset 0 1px 0 rgba(255,255,255,0.9);
    cursor: default;
    transform-style: preserve-3d;
  }

  .hero-photo {
    width: 100%;
    height: 260px;
    border-radius: 24px;
    overflow: hidden;
    margin-bottom: 22px;
    border: 1px solid rgba(201,169,110,0.35);
    box-shadow: 0 12px 36px rgba(42,32,53,0.14);
    background: var(--wine-pale);
  }

  .hero-photo img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  .c-name {
    display: block;
    font-family: 'Cormorant Garamond', serif;
    font-size: 1.4rem;
    font-weight: 700;
    color: var(--text);
  }

  .c-role {
    display: block;
    font-size: 0.78rem;
    color: var(--wine);
    font-weight: 500;
    letter-spacing: 0.06em;
    margin-top: 4px;
    margin-bottom: 20px;
  }

  .c-div {
    height: 1px;
    background: linear-gradient(90deg,transparent,rgba(201,169,110,0.4),transparent);
    margin-bottom: 24px;
  }

  .c-stats {
    display: flex;
    margin-bottom: 24px;
  }

  .stat {
    flex: 1;
    text-align: center;
    padding: 0 8px;
    border-right: 1px solid rgba(42,32,53,0.08);
  }

  .stat:last-child {
    border-right: none;
  }

  .stat-n {
    display: block;
    font-family: 'Cormorant Garamond', serif;
    font-size: 1.8rem;
    font-weight: 700;
    color: var(--wine);
    line-height: 1;
  }

  .stat-l {
    display: block;
    font-size: 0.65rem;
    color: var(--text-lt);
    letter-spacing: 0.06em;
    margin-top: 4px;
    text-transform: uppercase;
  }

  .c-q {
    font-family: 'Cormorant Garamond', serif;
    font-style: italic;
    font-size: 0.92rem;
    color: var(--text-mid);
    text-align: center;
    border-top: 1px solid rgba(42,32,53,0.06);
    padding-top: 18px;
  }

  .cdot {
    position: absolute;
    border-radius: 50%;
    background: var(--gold);
    opacity: 0.35;
    animation: fdot 4s ease-in-out infinite;
  }

  .cd1 {
    width: 10px;
    height: 10px;
    top: 20px;
    right: 28px;
    animation-delay: 0s;
  }

  .cd2 {
    width: 6px;
    height: 6px;
    bottom: 30px;
    right: 18px;
    animation-delay: 1.2s;
  }

  .cd3 {
    width: 8px;
    height: 8px;
    top: 50%;
    left: 14px;
    animation-delay: 2.4s;
  }

  @keyframes fdot {
    0%,100% {
      transform: translateY(0);
    }

    50% {
      transform: translateY(-8px);
    }
  }

  /* ABOUT */
  .about {
    position: relative;
    z-index: 1;
    background: linear-gradient(180deg,transparent 0%,rgba(232,221,208,0.5) 30%,var(--ivory) 100%);
    border-top: 1px solid rgba(201,169,110,0.2);
    padding: 80px 5%;
  }

  .about-inner {
    max-width: 1160px;
    margin: 0 auto;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 80px;
    align-items: center;
  }

  .about-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(1.8rem,3.5vw,2.6rem);
    font-weight: 600;
    color: var(--text);
    line-height: 1.25;
    margin-bottom: 20px;
  }

  .about-body {
    font-size: 0.95rem;
    color: var(--text-mid);
    line-height: 1.9;
  }

  .qblock {
    background: var(--glass);
    backdrop-filter: blur(16px);
    border: 1px solid rgba(201,169,110,0.3);
    border-radius: 24px;
    padding: 40px;
    position: relative;
    box-shadow: var(--shadow-sm);
  }

  .qmark {
    font-family: 'Cormorant Garamond', serif;
    font-size: 6rem;
    color: rgba(124,45,62,0.12);
    position: absolute;
    top: 0;
    left: 20px;
    line-height: 1;
  }

  .qtext {
    font-family: 'Cormorant Garamond', serif;
    font-size: 1.22rem;
    font-style: italic;
    color: var(--text);
    line-height: 1.7;
    margin-bottom: 16px;
    position: relative;
    z-index: 1;
  }

  .qauthor {
    font-size: 0.8rem;
    font-weight: 600;
    letter-spacing: 0.1em;
    color: var(--wine);
    text-transform: uppercase;
  }

  /* GALLERY */
  .gallery-sec {
    background: linear-gradient(180deg, var(--ivory), var(--cream));
    padding: 90px 5%;
    border-top: 1px solid rgba(201,169,110,0.18);
  }

  .gallery-inner {
    max-width: 1160px;
    margin: 0 auto;
    text-align: center;
  }

  .gallery-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 18px;
  }

  .gallery-card {
    height: 280px;
    border-radius: 24px;
    overflow: hidden;
    background: var(--wine-pale);
    border: 1px solid rgba(201,169,110,0.28);
    box-shadow: var(--shadow-sm);
  }

  .gallery-card img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    transition: transform 0.5s ease;
  }

  .gallery-card:hover img {
    transform: scale(1.08);
  }

  /* SKILLS */
  .skills-sec {
    background: var(--ivory);
    padding: 100px 5%;
    border-top: 1px solid rgba(232,221,208,0.8);
  }

  .skills-inner {
    max-width: 1160px;
    margin: 0 auto;
  }

  .skills-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill,minmax(140px,1fr));
    gap: 14px;
    margin-bottom: 100px;
  }

  .sk-card {
    background: var(--glass);
    border: 1px solid rgba(232,221,208,0.9);
    border-radius: 18px;
    padding: 22px 16px;
    text-align: center;
    cursor: default;
    box-shadow: var(--shadow-sm);
    backdrop-filter: blur(10px);
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    transition: all 0.3s;
  }

  .sk-card:hover {
    border-color: rgba(124,45,62,0.25);
    background: rgba(245,232,235,0.5);
    box-shadow: 0 12px 40px rgba(124,45,62,0.12);
    transform: translateY(-4px) scale(1.03);
  }

  .sk-icon {
    font-size: 1.5rem;
  }

  .sk-label {
    font-size: 0.82rem;
    font-weight: 600;
    color: var(--text);
    letter-spacing: 0.02em;
  }

  .sk-cat {
    font-size: 0.65rem;
    font-weight: 500;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--text-lt);
    background: rgba(42,32,53,0.05);
    padding: 2px 8px;
    border-radius: 99px;
  }

  /* TIMELINE */
  .tl-wrap {
    position: relative;
    max-width: 740px;
    margin: 0 auto 60px;
  }

  .tl-wrap::before {
    content: '';
    position: absolute;
    left: 16px;
    top: 0;
    bottom: 0;
    width: 1.5px;
    background: linear-gradient(180deg,var(--wine),rgba(124,45,62,0.1) 100%);
  }

  .tl-item {
    display: flex;
    align-items: flex-start;
    gap: 24px;
    padding-bottom: 28px;
  }

  .tl-dot {
    flex-shrink: 0;
    width: 33px;
    height: 33px;
    border-radius: 50%;
    background: linear-gradient(135deg,var(--wine),var(--wine-lt));
    border: 3px solid var(--cream);
    box-shadow: 0 0 0 2px rgba(124,45,62,0.2);
    position: relative;
    z-index: 1;
    margin-top: 4px;
  }

  .tl-card {
    background: var(--glass);
    border: 1px solid rgba(232,221,208,0.9);
    border-radius: 16px;
    padding: 20px 24px;
    flex: 1;
    box-shadow: var(--shadow-sm);
    transition: all 0.3s;
  }

  .tl-card:hover {
    border-color: rgba(124,45,62,0.2);
    box-shadow: var(--shadow);
  }

  .tl-tag {
    display: inline-block;
    font-size: 0.65rem;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--wine);
    background: rgba(124,45,62,0.08);
    padding: 3px 10px;
    border-radius: 99px;
    margin-bottom: 8px;
  }

  .tl-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: 1.15rem;
    font-weight: 700;
    color: var(--text);
    margin-bottom: 6px;
    line-height: 1.3;
  }

  .tl-desc {
    font-size: 0.85rem;
    color: var(--text-mid);
    line-height: 1.7;
  }

  /* SENECA */
  .seneca {
    background: linear-gradient(135deg,var(--wine) 0%,#5A1A28 100%);
    border-radius: 24px;
    padding: 52px 60px;
    text-align: center;
    box-shadow: 0 20px 60px rgba(124,45,62,0.25);
    max-width: 760px;
    margin: 0 auto;
  }

  .seneca-t {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(1.1rem,2.5vw,1.5rem);
    font-style: italic;
    color: rgba(255,255,255,0.95);
    line-height: 1.75;
    margin-bottom: 16px;
  }

  .seneca-a {
    font-size: 0.78rem;
    font-weight: 600;
    letter-spacing: 0.12em;
    color: rgba(255,255,255,0.5);
    text-transform: uppercase;
  }

  /* CONTACT */
  .contact-sec {
    position: relative;
    background: linear-gradient(160deg,var(--navy),var(--navy-mid));
    padding: 120px 5% 80px;
    overflow: hidden;
  }

  .contact-inner {
    position: relative;
    z-index: 1;
    max-width: 900px;
    margin: 0 auto;
    text-align: center;
  }

  .motto-t {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(1.5rem,3.5vw,2.4rem);
    font-style: italic;
    font-weight: 600;
    color: rgba(255,255,255,0.95);
    line-height: 1.6;
    margin-bottom: 32px;
    max-width: 780px;
    margin-left: auto;
    margin-right: auto;
  }

  .gandhi-row {
    display: flex;
    align-items: center;
    gap: 20px;
    justify-content: center;
    margin-bottom: 52px;
  }

  .g-line {
    flex: 1;
    max-width: 120px;
    height: 1px;
    background: rgba(201,169,110,0.3);
  }

  .g-q {
    font-size: 0.8rem;
    color: rgba(201,169,110,0.65);
    font-style: italic;
  }

  .cta-badge {
    display: inline-block;
    font-size: 1rem;
    font-weight: 600;
    color: var(--gold);
    letter-spacing: 0.08em;
    border: 1px solid rgba(201,169,110,0.3);
    padding: 12px 32px;
    border-radius: 99px;
    margin-bottom: 52px;
  }

  .social-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(1.6rem, 3vw, 2.2rem);
    color: rgba(255,255,255,0.95);
    margin-bottom: 24px;
    letter-spacing: 0.04em;
  }

  .social-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 16px;
    margin-bottom: 56px;
  }

  .social-card {
    background: rgba(255,255,255,0.05);
    border: 1px solid rgba(255,255,255,0.1);
    border-radius: 22px;
    padding: 24px 18px;
    text-decoration: none;
    color: #fff;
    transition: all 0.3s ease;
  }

  .social-card:hover {
    background: rgba(255,255,255,0.09);
    border-color: rgba(201,169,110,0.38);
    transform: translateY(-5px);
  }

  .social-icon {
    width: 54px;
    height: 54px;
    border-radius: 50%;
    margin: 0 auto 14px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(255,255,255,0.08);
    color: var(--gold);
  }

  .social-icon svg {
    width: 26px;
    height: 26px;
    fill: currentColor;
  }

  .social-name {
    display: block;
    font-size: 0.9rem;
    font-weight: 700;
    margin-bottom: 6px;
    letter-spacing: 0.04em;
  }

  .social-click {
    display: block;
    font-size: 0.72rem;
    color: rgba(255,255,255,0.45);
    text-transform: uppercase;
    letter-spacing: 0.12em;
  }

  .cc-grid {
    display: grid;
    grid-template-columns: repeat(3,1fr);
    gap: 16px;
    margin-bottom: 48px;
  }

  .cc {
    background: rgba(255,255,255,0.05);
    border: 1px solid rgba(255,255,255,0.1);
    border-radius: 20px;
    padding: 28px 20px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
    text-decoration: none;
    transition: all 0.3s;
    cursor: pointer;
  }

  .cc:hover {
    background: rgba(255,255,255,0.09);
    border-color: rgba(201,169,110,0.3);
    transform: translateY(-4px);
  }

  .cc-icon {
    font-size: 1.5rem;
    width: 52px;
    height: 52px;
    border-radius: 50%;
    background: rgba(255,255,255,0.07);
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .cc-label {
    display: block;
    font-size: 0.68rem;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: rgba(255,255,255,0.35);
    margin-bottom: 4px;
  }

  .cc-val {
    display: block;
    font-size: 0.82rem;
    color: rgba(255,255,255,0.8);
    font-weight: 500;
    word-break: break-word;
  }

  .btn-hub {
    display: inline-block;
    background: linear-gradient(135deg,var(--wine),var(--wine-lt));
    color: #fff;
    font-size: 0.9rem;
    font-weight: 600;
    letter-spacing: 0.06em;
    padding: 16px 44px;
    border-radius: 99px;
    text-decoration: none;
    box-shadow: 0 6px 30px rgba(124,45,62,0.4);
    transition: all 0.3s;
    margin-bottom: 60px;
  }

  .btn-hub:hover {
    box-shadow: 0 10px 40px rgba(124,45,62,0.5);
    transform: translateY(-2px);
  }

  .footer-n {
    font-size: 0.75rem;
    color: rgba(255,255,255,0.2);
    letter-spacing: 0.08em;
    border-top: 1px solid rgba(255,255,255,0.06);
    padding-top: 32px;
  }

  /* RESPONSIVE */
  @media(max-width:768px) {
    .hero-inner {
      grid-template-columns: 1fr;
      padding: 110px 5% 60px;
      gap: 40px;
    }

    .card-wrap {
      display: flex;
    }

    .hero-card {
      width: 100%;
      max-width: 360px;
    }

    .about-inner {
      grid-template-columns: 1fr;
      gap: 36px;
    }

    .gallery-grid {
      grid-template-columns: repeat(2, 1fr);
    }

    .skills-grid {
      grid-template-columns: repeat(auto-fill,minmax(110px,1fr));
      gap: 10px;
    }

    .social-grid {
      grid-template-columns: repeat(2, 1fr);
    }

    .cc-grid {
      grid-template-columns: 1fr;
    }

    .seneca {
      padding: 36px 24px;
    }

    .nav-links {
      gap: 20px;
    }

    .tl-wrap::before {
      left: 12px;
    }

    .tl-dot {
      width: 27px;
      height: 27px;
    }

    .gandhi-row {
      flex-direction: column;
      gap: 8px;
    }

    .g-line {
      display: none;
    }
  }

  @media(max-width:480px) {
    .nav-links a {
      font-size: 0.8rem;
    }

    .hero-name {
      font-size: 2.8rem;
    }

    .gallery-grid {
      grid-template-columns: 1fr;
    }

    .gallery-card {
      height: 340px;
    }

    .skills-grid {
      grid-template-columns: repeat(2,1fr);
    }

    .social-grid {
      grid-template-columns: 1fr;
    }

    .contact-sec {
      padding: 80px 5% 60px;
    }
  }
`;

/* ─── DATA ──────────────────────────────────────────────── */
const skills = [
  { label: "CapCut", icon: "🎬", cat: "Digital" },
  { label: "Canva", icon: "🎨", cat: "Digital" },
  { label: "Edit Video", icon: "📹", cat: "Digital" },
  { label: "Edit Foto", icon: "🖼", cat: "Digital" },
  { label: "Desain Poster", icon: "✦", cat: "Digital" },
  { label: "MS Word", icon: "📄", cat: "Office" },
  { label: "PowerPoint", icon: "📊", cat: "Office" },
  { label: "Komunikasi", icon: "💬", cat: "Soft" },
  { label: "Public Speaking", icon: "🎙", cat: "Soft" },
  { label: "Kerja Tim", icon: "🤝", cat: "Soft" },
  { label: "Manajemen Waktu", icon: "⏱", cat: "Soft" },
  { label: "Problem Solving", icon: "💡", cat: "Soft" },
  { label: "Adaptasi", icon: "🌱", cat: "Soft" },
];

const experiences = [
  {
    title: "Pengajar Tari Tradisional",
    desc: "Melatih gerakan dan ekspresi seni dengan sabar dan penuh dedikasi.",
    tag: "Seni & Pendidikan",
  },
  {
    title: "Pengajar TPA",
    desc: "Membimbing anak-anak dalam pembelajaran agama, membangun karakter sejak dini.",
    tag: "Pendidikan",
  },
  {
    title: "Pendamping Baca-Tulis TK–SD Kelas 3",
    desc: "Mendampingi anak belajar membaca & menulis dengan pendekatan menyenangkan.",
    tag: "Pendidikan",
  },
  {
    title: "Staf Marketing & Sales",
    desc: "Mengelola promosi, membangun relasi pelanggan, dan mencapai target penjualan.",
    tag: "Marketing",
  },
  {
    title: "Staf HRD & ECR",
    desc: "Mendukung pengelolaan SDM dan layanan pelanggan secara profesional.",
    tag: "Administrasi",
  },
  {
    title: "Resepsionis",
    desc: "Melayani tamu dengan ramah dan komunikatif, mencerminkan citra perusahaan.",
    tag: "Layanan",
  },
  {
    title: "Muse / Event Talent",
    desc: "Tampil percaya diri di berbagai acara, mewakili brand dengan penampilan terbaik.",
    tag: "Event",
  },
  {
    title: "Bendahara & Sekretaris",
    desc: "Mengelola keuangan dan administrasi organisasi dengan teliti dan bertanggung jawab.",
    tag: "Organisasi",
  },
  {
    title: "Aktif Organisasi & Kemasyarakatan",
    desc: "Berkontribusi aktif dalam kegiatan sosial dan mempererat hubungan komunitas.",
    tag: "Sosial",
  },
];

const photos = {
  main: "/images/novilla-main.jpg",
  gallery: [
    "/images/novilla-gallery-1.jpg",
    "/images/novilla-gallery-2.jpg",
    "/images/novilla-gallery-3.jpg",
    "/images/novilla-gallery-4.jpg",
  ],
};

const socialLinks = [
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/novilla-fiyandraa-0677ba40b",
    icon: "linkedin",
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/novillafiyandra",
    icon: "instagram",
  },
  {
    name: "X / Twitter",
    url: "https://x.com/fiyandra9",
    icon: "x",
  },
  {
    name: "Threads",
    url: "https://www.threads.com/@novillafiyandra",
    icon: "threads",
  },
];

/* ─── COMPONENTS ────────────────────────────────────────── */
function SocialIcon({ type }) {
  if (type === "linkedin") {
    return (
      <svg viewBox="0 0 24 24">
        <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8h4V24h-4V8zm7.5 0h3.8v2.2h.05c.53-1 1.82-2.2 3.75-2.2 4 0 4.75 2.63 4.75 6.05V24h-4v-8.7c0-2.08-.04-4.75-2.9-4.75-2.9 0-3.35 2.26-3.35 4.6V24h-4V8z" />
      </svg>
    );
  }

  if (type === "instagram") {
    return (
      <svg viewBox="0 0 24 24">
        <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm10 2H7a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3zm-5 4.2A3.8 3.8 0 1 1 12 15.8 3.8 3.8 0 0 1 12 8.2zm0 2A1.8 1.8 0 1 0 13.8 12 1.8 1.8 0 0 0 12 10.2zM17.5 6.5a1 1 0 1 1-1 1 1 1 0 0 1 1-1z" />
      </svg>
    );
  }

  if (type === "x") {
    return (
      <svg viewBox="0 0 24 24">
        <path d="M18.9 2h3.3l-7.2 8.2L23.5 22h-6.7l-5.2-6.8L5.6 22H2.3l7.7-8.8L1.8 2h6.9l4.7 6.2L18.9 2zm-1.2 18h1.8L7.7 3.9H5.8L17.7 20z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24">
      <path d="M12.2 2C6.4 2 2.5 5.8 2.5 11.3c0 5.7 3.9 9.7 9.8 9.7 4.8 0 7.6-2.4 7.6-5.6 0-2.2-1.3-3.6-3.4-4.1-.4-3.2-2.1-5.1-5-5.1-2.8 0-4.8 1.9-4.8 4.6 0 2.8 1.9 4.6 4.8 4.6 1.2 0 2.3-.3 3.2-.9-.4 1.2-1.5 2-3.2 2-2.9 0-5-2.1-5-5.1s2.2-5.2 5.4-5.2c3.4 0 5.3 2.1 5.6 5.7l.1.8h.8c1.2.1 1.8.8 1.8 1.9 0 2-2 3.7-5.7 3.7-4.7 0-7.8-3.2-7.8-7.9C4.7 6.9 7.7 4 12.2 4c2.3 0 4.3.7 5.8 2l1.3-1.5C17.5 2.9 15 2 12.2 2zm-.6 6.2c1.7 0 2.8 1.1 3.1 3.2-.7-.4-1.7-.6-2.8-.6-1.5 0-2.5.5-2.5 1.4 0 .8.8 1.3 2.2 1.3 1.1 0 2.1-.3 2.9-.9-.4.9-1.3 1.5-2.8 1.5-1.8 0-3-1.2-3-3.2 0-1.8 1.2-2.7 2.9-2.7z" />
    </svg>
  );
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <motion.nav
      className={`navbar ${scrolled ? "nav-scrolled" : ""}`}
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <span className="nav-brand">NF</span>

      <div className="nav-links">
        <a href="#hero">Beranda</a>
        <a href="#skills">Profil</a>
        <a href="#contact">Kontak</a>
      </div>
    </motion.nav>
  );
}

function Section1() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, -60]);
  const y2 = useTransform(scrollY, [0, 500], [0, -30]);
  const op = useTransform(scrollY, [0, 300], [1, 0.3]);

  return (
    <>
      <section id="hero" className="hero">
        <div className="orb o1" />
        <div className="orb o2" />
        <div className="orb o3" />

        <div className="hero-inner">
          <motion.div style={{ y: y1, opacity: op }}>
            <motion.span
              className="badge"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              ✦ CV Digital · Jakarta Selatan, Setiabudi
            </motion.span>

            <motion.h1
              className="hero-name"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.4,
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              Novilla
              <br />
              <span className="name-accent">Fiyandra</span>
            </motion.h1>

            <motion.p
              className="hero-hl"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              Lulusan SMA yang siap berkembang, bekerja dengan disiplin, dan
              berkontribusi penuh tanggung jawab.
            </motion.p>

            <motion.p
              className="hero-sub"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              Pribadi yang komunikatif, mudah beradaptasi, dan mampu bekerja
              dalam tim maupun mandiri.
            </motion.p>

            <motion.div
              className="cta-row"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
            >
              <a href="#skills" className="btn-p">
                Lihat Profil
              </a>
              <a href="#contact" className="btn-o">
                Hubungi Saya
              </a>
            </motion.div>
          </motion.div>

          <motion.div className="card-wrap" style={{ y: y2 }}>
            <motion.div
              className="hero-card"
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                delay: 0.5,
                duration: 1,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ rotateY: -4, rotateX: 4, scale: 1.02 }}
            >
              <div className="hero-photo">
                <img src={photos.main} alt="Novilla Fiyandra" />
              </div>

              <span className="c-name">Novilla Fiyandra</span>
              <span className="c-role">Multi-Talented · Siap Kerja</span>

              <div className="c-div" />

              <div className="c-stats">
                {[
                  ["13+", "Pengalaman"],
                  ["13", "Keahlian"],
                  ["∞", "Semangat"],
                ].map(([n, l]) => (
                  <div key={l} className="stat">
                    <span className="stat-n">{n}</span>
                    <span className="stat-l">{l}</span>
                  </div>
                ))}
              </div>

              <div className="c-q">"Keunggulan adalah kebiasaan."</div>

              <div className="cdot cd1" />
              <div className="cdot cd2" />
              <div className="cdot cd3" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      <div className="about">
        <motion.div
          className="about-inner"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8 }}
        >
          <div>
            <span className="eyebrow">Tentang Saya</span>
            <h2 className="about-title">
              Pribadi yang Bertumbuh,
              <br />
              Setiap Harinya.
            </h2>

            <p className="about-body">
              Saya adalah lulusan SMA dengan semangat belajar yang tinggi. Saya
              percaya bahwa karakter yang baik — disiplin, tanggung jawab, dan
              kemampuan beradaptasi — adalah fondasi dari setiap karier yang
              sukses. Saya siap membawa energi positif dan komitmen penuh ke
              lingkungan kerja baru.
            </p>
          </div>

          <div className="qblock">
            <span className="qmark">"</span>

            <p className="qtext">
              Kita adalah apa yang kita lakukan berulang kali. Maka keunggulan
              bukanlah tindakan, melainkan kebiasaan.
            </p>

            <span className="qauthor">— Aristoteles</span>
          </div>
        </motion.div>
      </div>

      <GallerySection />
    </>
  );
}

function GallerySection() {
  return (
    <section className="gallery-sec">
      <div className="gallery-inner">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="eyebrow">Galeri</span>
          <h2 className="sec-title">Potret Profesional</h2>
        </motion.div>

        <div className="gallery-grid">
          {photos.gallery.map((photo, i) => (
            <motion.div
              key={photo}
              className="gallery-card"
              initial={{ opacity: 0, y: 30, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.08, duration: 0.55 }}
              whileHover={{ y: -6 }}
            >
              <img src={photo} alt={`Galeri Novilla ${i + 1}`} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Section2() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="skills" className="skills-sec" ref={ref}>
      <div className="skills-inner">
        <motion.div
          style={{ textAlign: "center" }}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="eyebrow">Keahlian Utama</span>
          <h2 className="sec-title">Yang Bisa Saya Lakukan</h2>
        </motion.div>

        <div className="skills-grid">
          {skills.map((s, i) => (
            <motion.div
              key={s.label}
              className="sk-card"
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ delay: i * 0.05 + 0.2, duration: 0.5 }}
            >
              <span className="sk-icon">{s.icon}</span>
              <span className="sk-label">{s.label}</span>
              <span className="sk-cat">{s.cat}</span>
            </motion.div>
          ))}
        </div>

        <motion.div
          style={{ textAlign: "center" }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="eyebrow">Pengalaman</span>
          <h2 className="sec-title">Perjalanan Saya</h2>
        </motion.div>

        <div className="tl-wrap">
          {experiences.map((e, i) => (
            <motion.div
              key={e.title}
              className="tl-item"
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.06, duration: 0.6 }}
            >
              <div className="tl-dot" />

              <div className="tl-card">
                <span className="tl-tag">{e.tag}</span>
                <h3 className="tl-title">{e.title}</h3>
                <p className="tl-desc">{e.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="seneca"
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="seneca-t">
            "Bukan karena segala sesuatu sulit maka kita tidak berani, tetapi
            karena kita tidak berani maka segala sesuatu menjadi sulit."
          </p>
          <span className="seneca-a">— Seneca</span>
        </motion.div>
      </div>
    </section>
  );
}

function Section3() {
  return (
    <section id="contact" className="contact-sec">
      <div className="orb oc1" />
      <div className="orb oc2" />

      <div className="contact-inner">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="eyebrow eyebrow-lt">Moto Hidup</span>

          <p className="motto-t">
            "Bekerja dengan disiplin, belajar dengan tekun, dan terus
            berkembang menjadi pribadi yang lebih baik."
          </p>

          <div className="gandhi-row">
            <span className="g-line" />
            <span className="g-q">
              "Masa depan bergantung pada apa yang kita lakukan hari ini." —
              Gandhi
            </span>
            <span className="g-line" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <div className="cta-badge">✦ Siap Bekerja dan Berkembang</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.35, duration: 0.7 }}
        >
          <h2 className="social-title">GET IN TOUCH:</h2>

          <div className="social-grid">
            {socialLinks.map((s) => (
              <motion.a
                key={s.name}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="social-card"
                whileHover={{ y: -5 }}
              >
                <div className="social-icon">
                  <SocialIcon type={s.icon} />
                </div>

                <span className="social-name">{s.name}</span>
                <span className="social-click">click here</span>
              </motion.a>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="cc-grid"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.7 }}
        >
          <motion.a
            href="mailto:Novillafiyandraa@gmail.com"
            className="cc"
            whileHover={{ y: -5 }}
          >
            <div className="cc-icon">✉</div>
            <div>
              <span className="cc-label">Email</span>
              <span className="cc-val">Novillafiyandraa@gmail.com</span>
            </div>
          </motion.a>

          <motion.a
            href="https://wa.me/6285777695328"
            target="_blank"
            rel="noopener noreferrer"
            className="cc"
            whileHover={{ y: -5 }}
          >
            <div className="cc-icon">💬</div>
            <div>
              <span className="cc-label">WhatsApp</span>
              <span className="cc-val">085777695328</span>
            </div>
          </motion.a>

          <motion.div className="cc" whileHover={{ y: -5 }}>
            <div className="cc-icon">📍</div>
            <div>
              <span className="cc-label">Lokasi</span>
              <span className="cc-val">Jakarta Selatan, Setiabudi</span>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          <motion.a
            href="https://wa.me/6285777695328"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-hub"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
          >
            Hubungi Novilla →
          </motion.a>
        </motion.div>

        <div className="footer-n">© 2025 Novilla Fiyandra · CV Digital</div>
      </div>
    </section>
  );
}

/* ─── APP ───────────────────────────────────────────────── */
export default function App() {
  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = globalCSS;
    document.head.appendChild(style);

    return () => document.head.removeChild(style);
  }, []);

  return (
    <div>
      <Navbar />
      <Section1 />
      <Section2 />
      <Section3 />
    </div>
  );
}
