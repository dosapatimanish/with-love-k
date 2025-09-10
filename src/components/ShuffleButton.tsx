"use client";

import React from 'react';
import { useExperience } from './ExperienceProvider';

export function ShuffleButton() {
	const { shuffle, seed } = useExperience();
	return (
		<div className="container" style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 12 }}>
			<button onClick={shuffle} className="button" title={`seed: ${seed}`}>
				Shuffle experience
			</button>
		</div>
	);
}
