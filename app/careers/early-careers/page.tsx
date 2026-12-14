import type { Metadata } from "next";

import { EarlyCareersHero } from "./section/EarlyCareersHero";
import { EarlyCareersIntroduction } from "./section/EarlyCareersIntroduction";
import { EarlyCareersSelection } from "./section/EarlyCareersSelection";
import { EarlyCareersFAQ } from "./section/EarlyCareersFAQ";
import { CareersPortalLinks } from "../section/CareersPortalLinks";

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
            <EarlyCareersIntroduction />
            <EarlyCareersSelection />
            <EarlyCareersFAQ />
            <CareersPortalLinks />
        </main>
    );
}