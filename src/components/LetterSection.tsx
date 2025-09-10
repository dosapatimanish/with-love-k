"use client";

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const paragraphs = [
	"K, when the world is loud, you are my quiet.",
	"Your gentleness turns ordinary hours into holy ones—tea breathing, lights low, a hand finding mine without asking.",
	"You love the gravity of stories; I love the leap. Between us, fate learns mercy and courage grows patient.",
	"We stand side by side—never above, never below. Equality is our ritual, and respect is our language.",
	"You speak softly, and everything inside me leans closer. I hear you even when words do not arrive.",
	"If there are lifetimes, grant me the same vow again: sooner, longer, always."
];

export function LetterSection() {
	const rootRef = useRef<HTMLDivElement | null>(null);

	useEffect(() => {
		if (!rootRef.current) return;
		const lines = Array.from(rootRef.current.querySelectorAll<HTMLParagraphElement>('.letter-line'));
		let totalDelay = 0;
		lines.forEach((el, idx) => {
			const text = el.dataset.text || '';
			el.textContent = '';
			el.style.opacity = '1';
			const typingSpeed = 18; // ms per char
			const startDelay = totalDelay + (idx === 0 ? 0 : 300);
			setTimeout(() => {
				let i = 0;
				const timer = setInterval(() => {
					el.textContent = text.slice(0, i++);
					if (i > text.length) clearInterval(timer);
				}, typingSpeed);
			}, startDelay);
			totalDelay += text.length * typingSpeed + 300;
		});

		gsap.fromTo('.letter-caret', { opacity: 0 }, { opacity: 1, duration: 0.8, yoyo: true, repeat: -1, ease: 'sine.inOut' });
	}, []);

	return (
		<section id="letter" ref={rootRef} className="section" style={{ paddingTop: 40, paddingBottom: 40 }}>
			<div className="container" style={{ display: 'grid', gap: 16 }}>
				<h2 style={{ fontSize: 'clamp(26px,3.2vw,48px)', lineHeight: 1.06 }}>Letter to K</h2>
				<div style={{ display: 'grid', gap: 10, maxWidth: 900 }}>
					{paragraphs.map((p, i) => (
						<p
							key={i}
							className="letter-line mono"
							data-text={p}
							style={{ color: '#ffffffe6', fontSize: 16, lineHeight: 1.5, letterSpacing: '0.01em', opacity: 0.99 }}
						/>
					))}
					<div className="letter-caret mono" style={{ width: 10, borderBottom: '2px solid #fff', marginTop: 6 }} />
				</div>
			</div>
		</section>
	);
}
