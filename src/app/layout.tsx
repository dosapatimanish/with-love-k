import React from 'react';
import './globals.css';
import type { Metadata } from 'next';
import { LenisProvider } from '../components/LenisProvider';
import { PageTransition } from '../components/PageTransition';
import { LoveButton } from '../components/LoveButton';

export const metadata: Metadata = {
	title: 'With love for K',
	description: 'A minimal, cinematic love letter for K. Built with Next.js, GSAP, and Lenis.',
	openGraph: {
		title: 'With love for K',
		description: 'A minimal, cinematic love letter for K.',
		type: 'website'
	}
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en">
			<body className="noise k-gradient">
				<LenisProvider>
					{children}
					<PageTransition />
					<LoveButton />
				</LenisProvider>
			</body>
		</html>
	);
} 