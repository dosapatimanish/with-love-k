"use client";

import { useEffect, useRef } from 'react';
import Lenis from '@studio-freight/lenis';

export function LenisProvider({ children }: { children: React.ReactNode }) {
	const lenisRef = useRef<Lenis | null>(null);

	useEffect(() => {
		const lenis = new Lenis({
			smoothWheel: true,
			syncTouch: true,
			duration: 1.2,
			easing: (t: number) => 1 - Math.pow(1 - t, 2)
		});
		lenisRef.current = lenis;

		let rafId = 0;
		const raf = (time: number) => {
			lenis.raf(time);
			rafId = requestAnimationFrame(raf);
		};
		rafId = requestAnimationFrame(raf);

		return () => {
			cancelAnimationFrame(rafId);
			lenis.destroy();
		};
	}, []);

	return <>{children}</>;
} 