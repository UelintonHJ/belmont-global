import type { Metadata } from "next";

import { WorkingAtBGHero } from "./section/WorkingAtBGHero";
import { WorkingAtBGIntroduction } from "./section/WorkingAtBGIntroduction";
import { WorkingAtBGGlobalPresence } from "./section/WorkingAtBGGlobalPresence";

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
        </main>
    );
}