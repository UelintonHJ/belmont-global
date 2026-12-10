"use client";

import Link from "next/link";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
    FiBriefcase,
    FiMapPin,
    FiPause,
    FiPlay,
    FiSearch,
    FiX,
} from "react-icons/fi";

import { ScrollReveal } from "@/app/components/ScrollReveal";

import { jobs } from "../data/jobs";
import styles from "../styles/CareersHero.module.css";

type JobOption = {
    label: string;
    count: number;
};

function getAreaOptions(): JobOption[] {
    const areaCounts = new Map<string, number>();

    jobs.forEach((job) => {
        areaCounts.set(
            job.area,
            (areaCounts.get(job.area) ?? 0) + 1
        );
    });

    return Array.from(areaCounts.entries())
        .map(([label, count]) => ({
            label,
            count,
        }))
        .sort((a, b) => {
            if (b.count !== a.count) {
                return b.count - a.count;
            }

            return a.label.localeCompare(b.label);
        });
}

function normalizeText(value: string): string {
    return value
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLocaleLowerCase("pt-BR")
        .trim();
}

function normalizeLocation(location: string): string {
    return normalizeText(location);
}

function matchesJobTitle(
    title: string,
    query: string
): boolean {
    const titleWords = normalizeText(title)
        .match(/[\p{L}\p{N}]+/gu) ?? [];

    const queryWords = normalizeText(query)
        .match(/[\p{L}\p{N}]+/gu) ?? [];

    if (queryWords.length === 0) {
        return false;
    }

    let queryIndex = 0;

    for (const word of titleWords) {
        if (word.startsWith(queryWords[queryIndex])) {
            queryIndex++;
        }

        if (queryIndex === queryWords.length) {
            return true;
        }
    }

    return false;
}

function getLocationOptions(): JobOption[] {
    const locationsCounts = new Map<string, number>();

    jobs.forEach((job) => {
        const location = job.location;

        locationsCounts.set(
            location,
            (locationsCounts.get(location) ?? 0) + 1
        );
    });

    return Array.from(locationsCounts.entries())
        .map(([label, count]) => ({
            label,
            count,
        }))
        .sort((a, b) => {
            if (b.count !== a.count) {
                return b.count - a.count;
            }

            return a.label.localeCompare(b.label);
        });
}

export function CareersHero() {
    const router = useRouter();

    const videoRef = useRef<HTMLVideoElement>(null);

    const areaDropdownRef = useRef<HTMLDivElement>(null);
    const locationDropdownRef = useRef<HTMLDivElement>(null);

    const [isPlaying, setIsPlaying] = useState(true);
    const [jobTitle, setJobTitle] = useState("");
    const [location, setLocation] = useState("");

    const [isAreaListOpen, setIsAreaListOpen] = useState(false);
    const [isLocationListOpen, setIsLocationListOpen] =
        useState(false);

    const areaOptions = getAreaOptions();
    const locationOptions = getLocationOptions();

    const filteredJobs = jobTitle.trim()
        ? jobs.filter((job) =>
            matchesJobTitle(job.title, jobTitle)
        )
        : [];

    const filteredAreaOptions = jobTitle.trim()
        ? areaOptions.filter((option) =>
            matchesJobTitle(option.label, jobTitle)
        )
        : [];

    const filteredLocationOptions = location.trim()
        ? locationOptions.filter((option) =>
            normalizeLocation(option.label).includes(
                normalizeLocation(location)
            )
        )
        : [];

    function handleAreaSelection(area: string) {
        setIsAreaListOpen(false);

        const searchParams = new URLSearchParams({
            area,
        });

        const selectedLocation = location.trim();

        if (selectedLocation) {
            searchParams.set("location", selectedLocation);
        }

        router.push(`/careers/vagas?${searchParams.toString()}`);
    }

    async function toogleVideoPlayback() {
        const video = videoRef.current;

        if (!video) return;

        if (video.paused) {
            try {
                await video.play();
                setIsPlaying(true);
            } catch {
                setIsPlaying(false);
            }
        } else {
            video.pause();
            setIsPlaying(false);
        }
    }

    useEffect(() => {
        function handleOutsideClick(event: PointerEvent) {
            const target = event.target;

            if (!(target instanceof Node)) return;

            if (
                areaDropdownRef.current &&
                !areaDropdownRef.current.contains(target)
            ) {
                setIsAreaListOpen(false);
            }

            if (
                locationDropdownRef.current &&
                !locationDropdownRef.current.contains(target)
            ) {
                setIsLocationListOpen(false);
            }
        }

        document.addEventListener(
            "pointerdown",
            handleOutsideClick
        );

        return () => {
            document.removeEventListener(
                "pointerdown",
                handleOutsideClick
            );
        };
    }, []);

    return (
        <section
            className={styles.hero}
            aria-labelledby="careers-hero-title"
        >
            <video
                ref={videoRef}
                className={styles.video}
                src="/videos/careers-video.mp4"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-hidden="true"
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
            />

            <div className={styles.overlay} aria-hidden="true" />

            <button
                type="button"
                className={styles.playbackButton}
                onClick={toogleVideoPlayback}
                aria-label={
                    isPlaying
                        ? "Pausar vídeo"
                        : "Reproduzir vídeo"
                }
                aria-pressed={!isPlaying}
            >
                {isPlaying ? (
                    <FiPause aria-hidden="true" />
                ) : (
                    <FiPlay aria-hidden="true" />
                )}
            </button>

            <div className={styles.content}>
                <ScrollReveal as="div" variant="center">
                    <h1
                        id="careers-hero-title"
                        className={styles.title}
                    >
                        Construa o seu futuro conosco
                    </h1>
                </ScrollReveal>

                <form
                    className={styles.searchForm}
                    role="search"
                    onSubmit={(event) => {
                        event.preventDefault();

                        const query = jobTitle.trim();
                        const selectedLocation = location.trim();

                        const searchParams = new URLSearchParams();

                        if (query) {
                            searchParams.set("q", query);
                        }

                        if (selectedLocation) {
                            searchParams.set("location", selectedLocation);
                        }

                        const searchQuery = searchParams.toString();

                        router.push(
                            searchQuery
                                ? `/careers/vagas?${searchQuery}`
                                : "/careers/vagas"
                        );
                    }}
                >
                    <ScrollReveal
                        as="div"
                        variant="up"
                        className={[
                            styles.searchJobReveal,
                            isAreaListOpen
                                ? styles.searchJobRevealOpen
                                : "",
                        ]
                            .filter(Boolean)
                            .join(" ")}
                    >
                        <div ref={areaDropdownRef}>
                            <div className={styles.searchField}>
                                <FiSearch
                                    className={styles.fieldIcon}
                                    aria-hidden="true"
                                />

                                <input
                                    type="search"
                                    name="jobTitle"
                                    role="combobox"
                                    aria-autocomplete="list"
                                    aria-haspopup="listbox"
                                    aria-expanded={isAreaListOpen}
                                    aria-controls="careers-area-list"
                                    value={jobTitle}
                                    onChange={(event) =>
                                        setJobTitle(event.target.value)
                                    }
                                    onFocus={() =>
                                        setIsAreaListOpen(true)
                                    }
                                    onClick={() =>
                                        setIsAreaListOpen(true)
                                    }
                                    onKeyDown={(event) => {
                                        if (event.key === "Escape") {
                                            setIsAreaListOpen(false);
                                        }
                                    }}
                                    placeholder="Pesquise o nome do cargo"
                                    aria-label="Pesquise o nome do cargo"
                                />

                                {jobTitle.length > 0 && (
                                    <button
                                        type="button"
                                        className={styles.clearButton}
                                        aria-label="Limpar nome do cargo"
                                        onClick={() => setJobTitle("")}
                                    >
                                        <FiX aria-hidden="true" />
                                    </button>
                                )}
                            </div>

                            {isAreaListOpen && (
                                <div
                                    id="careers-area-list"
                                    className={styles.dropdown}
                                    aria-labelledby="careers-area-heading"
                                >
                                    <p
                                        id="careers-area-heading"
                                        className={styles.dropdownTitle}
                                    >
                                        {jobTitle.trim()
                                            ? "Vagas"
                                            : "Áreas de Atuação"}
                                    </p>

                                    {jobTitle.trim() ? (
                                        <>
                                            {filteredJobs.length > 0 && (
                                                <ul className={styles.jobList}>
                                                    {filteredJobs.map((job) => (
                                                        <li
                                                            key={job.id}
                                                            className={styles.jobItem}
                                                        >
                                                            <Link
                                                                href={`/careers/vagas/${encodeURIComponent(job.id)}`}
                                                                className={styles.jobOption}
                                                            >
                                                                <span className={styles.jobTitle}>
                                                                    {job.title}
                                                                </span>

                                                                <span className={styles.jobMetadata}>
                                                                    <span>
                                                                        <FiMapPin aria-hidden="true" />
                                                                        {job.location}
                                                                    </span>

                                                                    <span>
                                                                        <FiBriefcase aria-hidden="true" />
                                                                        {job.area}
                                                                    </span>
                                                                </span>
                                                            </Link>
                                                        </li>
                                                    ))}
                                                </ul>
                                            )}

                                            {filteredAreaOptions.length > 0 && (
                                                <div className={styles.areaSearchResults}>
                                                    <p className={styles.dropdownTitle}>
                                                        Área
                                                    </p>

                                                    <ul className={styles.areaList}>
                                                        {filteredAreaOptions.map((option) => (
                                                            <li
                                                                key={option.label}
                                                                className={styles.areaItem}
                                                            >
                                                                <button
                                                                    type="button"
                                                                    className={styles.areaOption}
                                                                    onClick={() => {
                                                                        handleAreaSelection(option.label)
                                                                    }}
                                                                >
                                                                    <FiBriefcase
                                                                        className={styles.briefcaseIcon}
                                                                        aria-hidden="true"
                                                                    />

                                                                    <span className={styles.optionLabel}>
                                                                        {option.label}
                                                                    </span>

                                                                    <span className={styles.optionCount}>
                                                                        {option.count}
                                                                    </span>
                                                                </button>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            )}

                                            {filteredJobs.length === 0 &&
                                                filteredAreaOptions.length === 0 && (
                                                    <p className={styles.emptyMessage}>
                                                        Nenhuma opção encontrada
                                                    </p>
                                                )}
                                        </>
                                    ) : (
                                        <ul className={styles.areaList}>
                                            {areaOptions.map((option) => (
                                                <li
                                                    key={option.label}
                                                    className={styles.areaItem}
                                                >
                                                    <button
                                                        type="button"
                                                        className={styles.areaOption}
                                                        onClick={() => {
                                                            handleAreaSelection(option.label)
                                                        }}
                                                    >
                                                        <FiBriefcase
                                                            className={styles.briefcaseIcon}
                                                            aria-hidden="true"
                                                        />

                                                        <span className={styles.optionLabel}>
                                                            {option.label}
                                                        </span>

                                                        <span className={styles.optionCount}>
                                                            {option.count}
                                                        </span>
                                                    </button>
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </div>
                            )}
                        </div>
                    </ScrollReveal>

                    <ScrollReveal
                        as="div"
                        variant="up"
                        className={[
                            styles.searchLocationReveal,
                            isLocationListOpen
                                ? styles.searchLocationRevealOpen
                                : "",
                        ]
                            .filter(Boolean)
                            .join(" ")}
                    >
                        <div ref={locationDropdownRef}>
                            <div className={styles.searchField}>
                                <FiMapPin
                                    className={styles.fieldIcon}
                                    aria-hidden="true"
                                />

                                <input
                                    type="text"
                                    name="location"
                                    role="combobox"
                                    aria-autocomplete="list"
                                    aria-haspopup="listbox"
                                    aria-expanded={isLocationListOpen}
                                    aria-controls="careers-location-list"
                                    value={location}
                                    onChange={(event) =>
                                        setLocation(event.target.value)
                                    }
                                    onFocus={() =>
                                        setIsLocationListOpen(true)
                                    }
                                    onClick={() =>
                                        setIsLocationListOpen(true)
                                    }
                                    onKeyDown={(event) => {
                                        if (event.key === "Escape") {
                                            setIsLocationListOpen(false);
                                        }
                                    }}
                                    placeholder="Pesquise a localização"
                                    aria-label="Pesquise a localização"
                                />

                                {location.length > 0 && (
                                    <button
                                        type="button"
                                        className={styles.clearButton}
                                        aria-label="Limpar localização"
                                        onClick={() => setLocation("")}
                                    >
                                        <FiX aria-hidden="true" />
                                    </button>
                                )}
                            </div>

                            {isLocationListOpen && (
                                <div
                                    id="careers-location-list"
                                    className={styles.dropdown}
                                    aria-labelledby="careers-location-heading"
                                >
                                    <p
                                        id="careers-location-heading"
                                        className={styles.dropdownTitle}
                                    >
                                        Localização
                                    </p>

                                    {location.trim() ? (
                                        filteredLocationOptions.length > 0 ? (
                                            <ul className={styles.locationList}>
                                                {filteredLocationOptions.map(
                                                    (option) => (
                                                        <li
                                                            key={option.label}
                                                            className={styles.locationItem}
                                                        >
                                                            <button
                                                                type="button"
                                                                className={styles.locationOption}
                                                                onClick={() => {
                                                                    setLocation(option.label);
                                                                    setIsLocationListOpen(false);
                                                                }}
                                                            >
                                                                <span className={styles.optionLabel}>
                                                                    {option.label}
                                                                </span>

                                                                <span className={styles.optionCount}>
                                                                    {option.count}{" "}
                                                                    {option.count === 1
                                                                        ? "vaga"
                                                                        : "vagas"}
                                                                </span>
                                                            </button>
                                                        </li>
                                                    )
                                                )}
                                            </ul>
                                        ) : (
                                            <p className={styles.emptyMessage}>
                                                Nenhuma localização encontrada
                                            </p>
                                        )
                                    ) : (
                                        <ul className={styles.locationList}>
                                            {locationOptions.map((option) => (
                                                <li
                                                    key={option.label}
                                                    className={styles.locationItem}
                                                >
                                                    <button
                                                        type="button"
                                                        className={styles.locationOption}
                                                        onClick={() => {
                                                            setLocation(option.label);
                                                            setIsLocationListOpen(false);
                                                        }}
                                                    >
                                                        <span className={styles.optionLabel}>
                                                            {option.label}
                                                        </span>

                                                        <span className={styles.optionCount}>
                                                            {option.count}
                                                        </span>
                                                    </button>
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </div>
                            )}
                        </div>
                    </ScrollReveal>

                    <ScrollReveal
                        as="div"
                        variant="right"
                        className={styles.searchButtonReveal}
                    >
                        <button
                            type="submit"
                            className={styles.searchButton}
                        >
                            <span>Procurar</span>
                            <FiSearch aria-hidden="true" />
                        </button>
                    </ScrollReveal>
                </form>
            </div>
        </section>
    );
}