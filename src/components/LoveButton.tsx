"use client";

import React, { useRef } from 'react';
import gsap from 'gsap';

export function LoveButton() {
	const wrapRef = useRef<HTMLDivElement | null>(null);

	const spawnHearts = () => {
		if (!wrapRef.current) return;
		for (let i = 0; i < 10; i++) {
			const span = document.createElement('span');
			span.textContent = '❤';
			span.style.position = 'absolute';
			span.style.left = `${gsap.utils.random(40, 60)}%`;
			span.style.top = `${gsap.utils.random(40, 60)}%`;
			span.style.fontSize = `${gsap.utils.random(14, 28)}px`;
			span.style.opacity = '0.9';
			span.style.filter = 'drop-shadow(0 2px 8px rgba(255,255,255,0.2))';
			wrapRef.current.appendChild(span);
			gsap.to(span, { y: -gsap.utils.random(120, 220), x: gsap.utils.random(-60, 60), opacity: 0, duration: gsap.utils.random(1.2, 1.8), ease: 'power1.out', onComplete: () => span.remove() });
		}
	};

	return (
		<div ref={wrapRef} style={{ position: 'fixed', right: 16, bottom: 16, zIndex: 40 }}>
			<button onClick={spawnHearts} className="button" style={{ background: '#ffffff', color: '#000', borderColor: '#fff' }}>
				Send love
			</button>
		</div>
	);
}
