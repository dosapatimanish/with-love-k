"use client";

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HeartIcon } from './HeartIcon';

if (typeof window !== 'undefined' && gsap.core) {
	gsap.registerPlugin(ScrollTrigger);
}

function HeartRule() {
	return (
		<div className="container" style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '24px auto' }}>
			<div className="hr" style={{ flex: 1 }} />
			<HeartIcon size={18} opacity={0.7} />
			<div className="hr" style={{ flex: 1 }} />
		</div>
	);
}

function RevealSection({ id, title, subtitle, images }: { id: string; title: string; subtitle: string; images: string[]; }) {
	const ref = useRef<HTMLDivElement | null>(null);
	useEffect(() => {
		if (!ref.current) return;
		const ctx = gsap.context(() => {
			gsap.fromTo(ref.current, { opacity: 0, y: 40 }, {
				opacity: 1, y: 0, duration: 1, ease: 'power3.out',
				scrollTrigger: { trigger: ref.current, start: 'top 80%' }
			});
		});
		return () => ctx.revert();
	}, []);
	return (
		<section id={id} ref={ref} className="section">
			<div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 16 }}>
				<div>
					<h2 style={{ fontSize: 'clamp(22px,5vw,56px)', lineHeight: 1.12 }}>{title}</h2>
					<p style={{ color: '#ffffffcc', marginTop: 10 }}>{subtitle}</p>
				</div>
				<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 12 }}>
					{images.map((src, index) => (
						<img key={index} alt={title} src={src} style={{ width: '100%', height: 200, objectFit: 'cover', filter: 'grayscale(100%) contrast(112%)', borderRadius: 18 }} />
					))}
				</div>
			</div>
			<HeartRule />
		</section>
	);
}

export function Sections() {
	const items = [
		{
			id: 'anime',
			title: 'Attack on Titan marathons, notes from Death Note, blades of Demon Slayer',
			subtitle: 'You brace like a Survey Corps heart holding back walls, I scribble our fears in the margins like a weathered Death Note, and between Nichirin steel and moonlight we learn mercy. Titans become metaphors for days too heavy; Kira-like certainty softens when you smile. We promise to fight, to think, to feel—side by side—until the credits roll and the world is quiet.',
			images: [
				'https://images.unsplash.com/photo-1705831156575-a5294d295a31?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
				'https://images.unsplash.com/photo-1709675577960-0b1e7ba55347?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
				'https://images.unsplash.com/photo-1565962522277-d74f8a1db1c6?q=80&w=1093&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
			]
		},
		{
			id: 'mystery',
			title: 'Crime scenes and sharp minds',
			subtitle: 'You devour Rotten Mango and Unseen; I chase spycraft and puzzles. In cold crime scenes and warm cafés we stitch clues together, trade alibis and glances, and still choose each other when the truth finally lands.',
			images: [
				'https://images.unsplash.com/photo-1690400524283-4e410dce7318?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
				'https://images.unsplash.com/photo-1679094837433-32484a621c74?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
				'https://images.unsplash.com/photo-1495576596703-e0063a132b6e?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
			]
		},
		{
			id: 'culture',
			title: 'Between modern neon and old paper doors',
			subtitle: 'We love Japanese culture—the bow, the care, the quiet tea. Lanterns hum over ramen steam while shoji doors breathe in soft light; we walk from neon crossings to mossy shrines, from sleek trains to tatami floors, learning that grace can live in motion and stillness at once. We belong to both worlds, traditional and modern, and our colors agree: black and white.',
			images: [
				'https://plus.unsplash.com/premium_photo-1724336191754-638eb5cbaa46?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
				'https://images.unsplash.com/photo-1751731296876-b8676bb99f12?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
				'https://images.unsplash.com/photo-1692220840388-ab0b79511fd8?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
			]
		},
		{
			id: 'respect',
			title: 'Grace for elders, grace for us',
			subtitle: 'Well‑mannered is a love language. We bow with our words—please, thank you, I’m listening—and we carry small weights for each other: opening doors, sharing chores, calling elders first. Equality is our rule. No dominance, no winner—just two people holding space, meeting in kindness again and again.',
			images: [
				'https://images.unsplash.com/photo-1527628173875-3c7bfd28ad78?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
				'https://images.unsplash.com/photo-1474552226712-ac0f0961a954?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
				'https://plus.unsplash.com/premium_photo-1669050700606-bf8f42f5a76d?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
			]
		},
		{
			id: 'quiet',
			title: 'Your quiet is a lighthouse',
			subtitle: 'You speak less, but everything lands. Your silence is not empty—it is steady water where my storms can rest. I learned to listen for the soft things—the ones that last: the pause before truth, the hand that reaches first, the kind word saved for when it matters most.',
			images: [
				'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1600&h=900&q=80',
				'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&h=900&q=80',
				'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1600&h=900&q=80'
			]
		}
	];

	return (
		<div id="chapters">
			{items.map(s => (
				<RevealSection key={s.id} id={s.id} title={s.title} subtitle={s.subtitle} images={s.images} />
			))}
		</div>
	);
} 