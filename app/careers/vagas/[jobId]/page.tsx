import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import Link from "next/link";

import { FaGraduationCap } from "react-icons/fa6";

import {
    FiBriefcase,
    FiCalendar,
    FiChevronLeft,
    FiChevronRight,
    FiMapPin,
    FiUser,
} from "react-icons/fi";

import { jobs, type Job } from "../../data/jobs";

import { CareersPortalLinks } from "../../section/CareersPortalLinks";

import { JobDetailsActions } from "../sections/JobDetailsActions";
import { JobDescription } from "../sections/JobDescription";
import { JobDetailsAside } from "../sections/JobDetailsAside";

import styles from "../styles/JobDetails.module.css";
import interactionsStyles from "../styles/JobDetailsInteractions.module.css";
import contentStyles from "../styles/JobDetailsContent.module.css";

type JobDetailsPageProps = {
    params: Promise<{
        jobId: string
    }>;
};

function getJobById(jobId: string) {
    return jobs.find((job) => job.id === jobId)
}

function getSimilarJobs(currentJob: Job): Job[] {
    return jobs
        .filter((job) => job.id !== currentJob.id)
        .map((job, index) => {
            let score = 0;

            if (job.area === currentJob.area) {
                score += 4;
            }

            if (job.employmentType === currentJob.employmentType) {
                score += 3;
            }

            if (job.location === currentJob.location) {
                score += 1;
            }

            return {
                job,
                index,
                score,
            };
        })
        .filter(({ score }) => score >= 4)
        .sort((a, b) => b.score - a.score || a.index - b.index)
        .slice(0, 3)
        .map(({ job }) => job);
}

async function getJobDescription(
    jobId: string
): Promise<string | null> {
    const url =
        `https://raw.githubusercontent.com/` +
        `UelintonHJ/` +
        `informacoes-detalhadas-vagas-belmont-global/` +
        `main/vagas-belmont-global/` +
        `${encodeURIComponent(jobId)}.txt`;

    try {
        const response = await fetch(url, {
            cache: "no-store",
        });

        if (!response.ok) {
            return null;
        }

        const description = await response.text();

        return description.trim() || null;
    } catch {
        return null;
    }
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

    const description = await getJobDescription(job.id);

    const currentJobIndex = jobs.findIndex(
        (item) => item.id === job.id
    );

    const previousJob =
        currentJobIndex > 0
            ? jobs[currentJobIndex - 1]
            : null;

    const nextJob =
        currentJobIndex < jobs.length - 1
            ? jobs[currentJobIndex + 1]
            : null;

    const similarJobs = getSimilarJobs(job);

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

            <nav
                className={interactionsStyles.jobNavigation}
                aria-label="Navegação entre oportunidades"
            >
                <div
                    className={interactionsStyles.jobNavigationInner}
                >
                    {previousJob ? (
                        <Link
                            href={`/careers/vagas/${previousJob.id}`}
                            className={interactionsStyles.jobNavigationLink}
                        >
                            <FiChevronLeft aria-hidden="true" />

                            <span>Anterior</span>
                        </Link>
                    ) : (
                        <span
                            className={interactionsStyles.jobNavigationDisabled}
                            aria-disabled="true"
                        >
                            <FiChevronLeft aria-hidden="true" />

                            <span>Anterior</span>
                        </span>
                    )}

                    {nextJob ? (
                        <Link
                            href={`/careers/vagas/${nextJob.id}`}
                            className={interactionsStyles.jobNavigationLink}
                        >
                            <span>Próximo</span>

                            <FiChevronRight aria-hidden="true" />
                        </Link>
                    ) : (
                        <span
                            className={interactionsStyles.jobNavigationDisabled}
                            aria-disabled="true"
                        >
                            <span>Próximo</span>

                            <FiChevronRight aria-hidden="true" />
                        </span>
                    )}
                </div>
            </nav>

            <div className={contentStyles.contentLayout}>
                <JobDescription
                    description={description}
                    fallbackDescription={job.description}
                />

                <JobDetailsAside similarJobs={similarJobs} />
            </div>

            <CareersPortalLinks />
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