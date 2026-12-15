import type { Metadata } from "next";

import { ExperiencedProfessionalsHero } from "./section/ExperiencedProfessionalsHero";

export const metadata: Metadata = {
    title: "Experienced Professionals | Belmont Global",
    robots: {
        index: false,
        follow: false,
    },
};

export default function ExperiencedProfessionalsPage() {
    return (
        <main>
            <ExperiencedProfessionalsHero />
        </main>
    );
}