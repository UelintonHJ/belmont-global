import { Suspense } from "react";
import type { Metadata } from "next";

import vagasStyle from "./styles/VagasHero.module.css";

import { jobs } from "../data/jobs";

import { VagasHero } from "./sections/VagasHero";
import { VagasContent } from "./sections/VagasContent";
import { CareersPortalLinks } from "../section/CareersPortalLinks";

type CareersJobsSearchParams = {
    area?: string | string[];
    q?: string | string[];
};

type CareersJobsPageProps = {
    searchParams: Promise<CareersJobsSearchParams>;
};

function getSelectedArea(
    searchParams: CareersJobsSearchParams
): string | null {
    const requestedArea = Array.isArray(searchParams.area)
        ? searchParams.area[0]
        : searchParams.area;

    if (!requestedArea) {
        return null;
    }

    const areaExists = jobs.some(
        (job) => job.area === requestedArea
    );

    return areaExists ? requestedArea : null;
}

function getSearchQuery(
    searchParams: CareersJobsSearchParams
): string {
    const requestedQuery = Array.isArray(searchParams.q)
        ? searchParams.q[0]
        : searchParams.q;

    return requestedQuery?.trim() ?? "";
}

export async function generateMetadata({
    searchParams,
}: CareersJobsPageProps): Promise<Metadata> {
    const params = await searchParams;

    const selectedArea = getSelectedArea(params);
    const query = getSearchQuery(params);

    if (query) {
        return {
            title: "Buscar vagas | Belmont Global",
            description: 
                `Confira oportunidades relacionadas à pesquisa por "${query}" ` +
                `na Belmont Global.`,
        };
    }

    if (!selectedArea) {
        return {
            title: "Oportunidades | Belmont Global",
            description:
                "Confira as oportunidades de carreira disponíveis na Belmont Global.",
        };
    }

    const areaJobs = jobs.filter(
        (job) => job.area === selectedArea
    );

    const jobCount = areaJobs.length;

    return {
        title: `Oportunidades em ${selectedArea} | Belmont Global`,
        description:
            `Confira ${jobCount} ${jobCount === 1 ? "oportunidade" : "oportunidades"} ` +
            `na área de ${selectedArea} da Belmont Global.`,
    };
}

async function VagasPageContent({
    searchParams,
}: CareersJobsPageProps) {
    const params = await searchParams;

    const selectedArea = getSelectedArea(params);
    const query = getSearchQuery(params);

    return (
        <main className={vagasStyle.page}>
            <VagasHero
                area={selectedArea ?? "Buscar vagas"}
                isSearchPage={!selectedArea}
                initialQuery={query}
            />

            <VagasContent
                key={`${selectedArea ?? "all"}-${query}`}
                initialArea={selectedArea}
                initialQuery={query}
            />

            <CareersPortalLinks />
        </main>
    );
}

export default async function CareersJobsPage({
    searchParams,
}: CareersJobsPageProps) {
    return (
        <Suspense fallback={
            <main className={vagasStyle.page}>
                <VagasHero 
                    area="Buscar vagas"
                    isSearchPage 
                    initialQuery=""
                />
            </main>
        }
        >
            <VagasPageContent searchParams={searchParams} />
        </Suspense>
    );
}