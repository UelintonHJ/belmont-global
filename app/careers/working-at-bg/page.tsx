import type { Metadata } from "next";

import { WorkingAtBGHero } from "./section/WorkingAtBGHero";
import { WorkingAtBGIntroduction } from "./section/WorkingAtBGIntroduction";
import { WorkingAtBGGlobalPresence } from "./section/WorkingAtBGGlobalPresence";
import { WorkingAtBGTeamTestimonials } from "./section/WorkingAtBGTeamTestimonials";
import { CareersPortalLinks } from "../section/CareersPortalLinks";

export const metadata: Metadata = {
    title: "Carreira na BG | Belmont Global",
    robots: {
        index: false,
        follow: false,
    },
};

export default function WorkingAtBGPage() {
    return (
        <main>
            <WorkingAtBGHero />
            <WorkingAtBGIntroduction />
            <WorkingAtBGGlobalPresence />
            <WorkingAtBGTeamTestimonials />
            <CareersPortalLinks />
        </main>
    );
}