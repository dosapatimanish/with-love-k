"use client";

import React from 'react';

export function HeartIcon({ size = 20, opacity = 1, stroke = 'currentColor' }: { size?: number; opacity?: number; stroke?: string; }) {
	return (
		<svg width={size} height={size} viewBox="0 0 200 200" fill="none" style={{ opacity }} aria-hidden>
			<path d="M100 170C60 140 30 115 30 80C30 60 45 45 65 45C80 45 90 52 100 65C110 52 120 45 135 45C155 45 170 60 170 80C170 115 140 140 100 170Z" stroke={stroke} strokeWidth="10" fill="transparent"/>
		</svg>
	);
}
