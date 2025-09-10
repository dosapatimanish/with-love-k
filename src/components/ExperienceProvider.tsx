"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

type RNG = () => number;

function mulberry32(seed: number): RNG {
	let t = seed >>> 0;
	return function () {
		t += 0x6D2B79F5;
		let r = Math.imul(t ^ (t >>> 15), 1 | t);
		r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
		return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
	};
}

function hashStringToSeed(s: string): number {
	let h = 2166136261;
	for (let i = 0; i < s.length; i++) {
		h ^= s.charCodeAt(i);
		h += (h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24);
	}
	return h >>> 0;
}

export type ExperienceContextValue = {
	seed: number;
	rng: RNG;
	shuffle: () => void;
	mounted: boolean;
};

const ExperienceContext = createContext<ExperienceContextValue | null>(null);

export function useExperience() {
	const ctx = useContext(ExperienceContext);
	if (!ctx) throw new Error('useExperience must be used within ExperienceProvider');
	return ctx;
}

export function ExperienceProvider({ children }: { children: React.ReactNode }) {
	const [seed, setSeed] = useState<number>(1);
	const [mounted, setMounted] = useState(false);

	useEffect(() => {
		setSeed(hashStringToSeed(String(Date.now())));
		setMounted(true);
	}, []);

	const value = useMemo<ExperienceContextValue>(() => {
		const rng = mounted ? mulberry32(seed) : (() => 0.5);
		return {
			seed,
			rng,
			shuffle: () => setSeed(hashStringToSeed(String(Date.now() + Math.random()))),
			mounted
		};
	}, [seed, mounted]);

	return (
		<ExperienceContext.Provider value={value}>{children}</ExperienceContext.Provider>
	);
}
