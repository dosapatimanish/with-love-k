"use client";

import React from 'react';
import { HeartIcon } from './HeartIcon';

export function Footer() {
	return (
		<footer className="section" style={{ paddingTop: 56, paddingBottom: 56, borderTop: '1px solid rgba(255,255,255,0.12)' }}>
			<div className="container" style={{ display: 'grid', gap: 10, textAlign: 'center' }}>
				<div style={{ display: 'flex', gap: 10, justifyContent: 'center', alignItems: 'center' }}>
					<span className="caption">Made in monochrome for</span>
					<HeartIcon size={16} opacity={0.9} />
					<span className="caption">K</span>
				</div>
				<div className="caption">© {new Date().getFullYear()} — A love letter on the web.</div>
			</div>
		</footer>
	);
}
