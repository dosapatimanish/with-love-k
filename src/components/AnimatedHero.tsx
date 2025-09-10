"use client";

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BackgroundHearts } from './BackgroundHearts';
import { FallingHearts } from './FallingHearts';
import { GothicHeroGallery } from './GothicHeroGallery';

if (typeof window !== 'undefined' && gsap.core) {
	gsap.registerPlugin(ScrollTrigger);
}

export function AnimatedHero() {
	const rootRef = useRef<HTMLDivElement | null>(null);

	useEffect(() => {
		if (!rootRef.current) return;
		const ctx = gsap.context(() => {
			const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
			tl.fromTo('.hero-k', { y: 40, opacity: 0 }, { y: 0, opacity: 0.14, duration: 1.2 });
			tl.fromTo('.hero-title-line', { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: 0.12 }, '-=0.6');
			tl.fromTo('.hero-sub', { y: 20, opacity: 0 }, { y: 0, opacity: 0.95, duration: 0.8 }, '-=0.6');
			tl.fromTo('.hero-cta', { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, '-=0.4');
		}, rootRef);
		return () => ctx.revert();
	}, []);

	return (
		<section ref={rootRef} className="section" style={{ position: 'relative', minHeight: '80vh', display: 'grid', placeItems: 'center' }}>
			<FallingHearts />
			<BackgroundHearts />
			<div aria-hidden className="hero-k" style={{
				position: 'absolute', inset: 0, display: 'grid', placeItems: 'center',
				fontFamily: 'Playfair Display, serif', fontSize: '40vw', fontWeight: 800, color: 'white',
				mixBlendMode: 'overlay', letterSpacing: '-0.04em', opacity: 0.1, userSelect: 'none', zIndex: 0
			}}>K</div>
			<div className="container" style={{ position: 'relative', zIndex: 2 }}>
				<div style={{ display: 'grid', gap: 20, textAlign: 'center' }}>
					<h1 style={{ fontSize: 'clamp(34px,8vw,96px)', lineHeight: 1.04, fontWeight: 800 }}>
						<div className="hero-title-line">In black & white,</div>
						<div className="hero-title-line">I found my forever</div>
						<div className="hero-title-line">with K.</div>
					</h1>
					<p className="hero-sub" style={{ color: '#ffffffcc', maxWidth: 720, margin: '0 auto', padding: '0 8px' }}>
						A cinematic love letter in pure monochrome. For the one whose name begins with K.
					</p>
					<div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginTop: 8, flexWrap: 'wrap' }}>
						<a className="button hero-cta" href="#chapters">Explore our chapters</a>
					</div>
				</div>

				<GothicHeroGallery />
			</div>
		</section>
	);
} 