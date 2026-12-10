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
    location?: string | string[];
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

function getSearchLocation(
    searchParams: CareersJobsSearchParams
): string {
    const requestedLocation = Array.isArray(
        searchParams.location
    )
        ? searchParams.location[0]
        : searchParams.location;

    return requestedLocation?.trim() ?? "";
}

export async function generateMetadata({
    searchParams,
}: CareersJobsPageProps): Promise<Metadata> {
    const params = await searchParams;

    const selectedArea = getSelectedArea(params);
    const query = getSearchQuery(params);
    const location = getSearchLocation(params);

    if (query) {
        return {
            title: "Buscar vagas | Belmont Global",
            description: 
                `Confira oportunidades relacionadas à pesquisa por "${query}" ` +
                (location ? ` em ${location}` : "") +
                " na Belmont Global.",
        };
    }

    if (location) {
        return {
            title: `Vagas em ${location} | Belmont Global`,
            description:
                `Confira oportunidades disponíveis em ${location} ` +
                "na Belmont Global.",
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
    const location = getSearchLocation(params);

    return (
        <main className={vagasStyle.page}>
            <VagasHero
                key={`hero-${selectedArea ?? "all"}-${query}-${location}`}
                area={selectedArea ?? "Buscar vagas"}
                isSearchPage={!selectedArea}
                initialQuery={query}
                initialLocation={location}
            />

            <VagasContent
                key={`content-${selectedArea ?? "all"}-${query}-${location}`}
                initialArea={selectedArea}
                initialQuery={query}
                initialLocation={location}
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
                    initialLocation=""
                />
            </main>
        }
        >
            <VagasPageContent searchParams={searchParams} />
        </Suspense>
    );
}