import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { jobs } from "../../data/jobs";

type JobDetailsPageProps = {
    params: Promise<{
        jobId: string
    }>;
};

function getJobById(jobId: string) {
    return jobs.find((job) => job.id === jobId)
}

export function generateStaticParams() {
    return jobs.map((job) => ({
        jobId: job.id,
    }));
}

export async function generateMetadata({
    params,
}: JobDetailsPageProps): Promise<Metadata> {
    const { jobId } = await params;

    const job = getJobById(jobId);

    if (!job) {
        return {
            title: "Vaga não encontrada | Belmont Global",
        };
    }

    return {
        title: `${job.title} — ${job.location} | Belmont Global`,
        description: job.description,
    };
}

async function JobDetails({
    params,
}: JobDetailsPageProps) {
    const { jobId } = await params;

    const job = getJobById(jobId);
    
    if (!job) {
        notFound();
    }
    
    return null;
}

export default async function JobDetailsPage({
    params,
}: JobDetailsPageProps) {
    return (
        <Suspense fallback={null}>
            <JobDetails params={params} />
        </Suspense>
    );
}