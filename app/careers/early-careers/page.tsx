import type { Metadata } from "next";

import { EarlyCareersHero } from "./section/EarlyCareersHero";

export const metadata: Metadata = {
    title: "Early Careers | Belmont Global",
    robots: {
        index: false,
        follow: false,
    },
};

export default function EarlyCareersPage() {
    return (
        <main>
            <EarlyCareersHero />
        </main>
    );
}