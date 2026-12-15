import type { Metadata } from "next";

import { ExperiencedProfessionalsHero } from "./section/ExperiencedProfessionalsHero";
import { ExperiencedProfessionalsIntroduction } from "./section/ExperiencedProfessionalsIntroduction";
import { ExperiencedProfessionalsOpenPositions } from "./section/ExperiencedProfessionalsOpenPositions";
import { CareersPortalLinks } from "../section/CareersPortalLinks";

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
            <ExperiencedProfessionalsIntroduction />
            <ExperiencedProfessionalsOpenPositions />
            <CareersPortalLinks />
        </main>
    );
}