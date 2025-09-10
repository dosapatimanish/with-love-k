"use client";

import { AnimatedHero } from '../components/AnimatedHero';
import { QuotesMarquee } from '../components/QuotesMarquee';
import { Sections } from '../components/Sections';
import { LoveLoader } from '../components/LoveLoader';
import { Footer } from '../components/Footer';
import { LetterSection } from '../components/LetterSection';
import { AnimeBanner } from '../components/AnimeBanner';

export default function Page() {
	return (
		<main>
			<LoveLoader />
			<AnimatedHero />
			<AnimeBanner />
			<QuotesMarquee />
			<LetterSection />
			<Sections />
			<Footer />
		</main>
	);
} 