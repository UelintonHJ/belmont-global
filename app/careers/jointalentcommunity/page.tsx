import type { Metadata } from "next";

import { JoinTalentCommunityHero } from "./section/JoinTalentCommunityHero";
import { JoinTalentCommunityForm } from "./section/JoinTalentCommunityForm";

export const metadata: Metadata = {
    title: "Banco de Talentos | Belmont Global",
    robots: {
        index: false,
        follow: false,
    },
};

export default function JoinTalentCommunityPage() {
    return (
        <main>
            <JoinTalentCommunityHero />
            <JoinTalentCommunityForm />
        </main>
    );
}