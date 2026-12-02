import { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";

import { jobs } from "../data/jobs";

type CareersJobsSearchParams = {
    area?: string | string[];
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

export async function generateMetadata({
    searchParams,
}: CareersJobsPageProps): Promise<Metadata> {
    const params = await searchParams;
    const selectedArea = getSelectedArea(params);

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

async function DynamicMarker() {
    await connection();

    return null;
}

export default async function CareersJobsPage() {
    return (
        <>
            <main></main>

            <Suspense fallback={null}>
                <DynamicMarker />
            </Suspense>
        </>
    );
}