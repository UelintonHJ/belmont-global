import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { FaGraduationCap } from "react-icons/fa6";

import {
    FiBriefcase,
    FiCalendar,
    FiMapPin,
    FiUser,
} from "react-icons/fi";

import { jobs } from "../../data/jobs";

import { JobDetailsActions } from "../sections/JobDetailsActions";

import styles from "../styles/JobDetails.module.css";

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

    return (
        <main className={styles.page}>
            <div
                className={styles.hero}
                aria-hidden="true"
            />

            <section
                className={styles.detailsSection}
                aria-label={`Detalhes da vaga ${job.title}`}
            >
                <div className={styles.detailsContainer}>
                    <JobDetailsActions
                        jobTitle={job.title}
                    >
                        <div>
                            <h1 className={styles.jobTitle}>
                                {job.title}
                            </h1>

                            <ul className={styles.metadata}>
                                <li>
                                    <FiMapPin aria-hidden="true" />

                                    <span>{job.location}</span>
                                </li>

                                <li>
                                    <FiBriefcase aria-hidden="true" />

                                    <span>{job.area}</span>
                                </li>

                                <li>
                                    <FaGraduationCap aria-hidden="true" />

                                    <span>{job.jobId}</span>
                                </li>

                                <li>
                                    <FiUser aria-hidden="true" />

                                    <span>{job.employmentType}</span>
                                </li>

                                <li>
                                    <FiCalendar aria-hidden="true" />

                                    <span>{job.schedule}</span>
                                </li>
                            </ul>
                        </div>
                    </JobDetailsActions>
                </div>
            </section>
        </main>
    );
}

export default async function JobDetailsPage({
    params,
}: JobDetailsPageProps) {
    return (
        <Suspense fallback={null}>
            <JobDetails params={params} />
        </Suspense>
    )
}