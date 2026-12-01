"use client";

import { useEffect, useRef, useState } from "react";
import {
    FiBriefcase,
    FiMapPin,
    FiPause,
    FiPlay,
    FiSearch,
    FiX,
} from "react-icons/fi"

import { ScrollReveal } from "@/app/components/ScrollReveal";

import { jobs } from "../data/jobs";
import styles from "../styles/CareersHero.module.css";

type JobOption = {
    label: string;
    count: number;
}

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

function normalizeLocation(location: string): string {
    return location;
}

function getLocationOptions(): JobOption[] {
    const locationsCounts = new Map<string, number>();

    jobs.forEach((job) => {
        const location = normalizeLocation(job.location);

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
                    onSubmit={(event) => event.preventDefault()}
                >
                    <ScrollReveal
                        as="div"
                        variant="up"
                        className={[
                            styles.searchJobReveal,
                            isAreaListOpen
                                ? styles.searchJobRevealOpen
                                : "",
                        ].filter(Boolean).join(" ")}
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
                                        if (
                                            event.key === "Escape"
                                        ) {
                                            setIsAreaListOpen(false);
                                        }
                                    }}
                                    placeholder="Pesquise o nome do cargo"
                                    aria-label="Pesquise o nome do cargo"
                                    aria-expanded={isAreaListOpen}
                                    aria-controls="carrers-area-list"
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
                                        Áreas de Atuação
                                    </p>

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
                                                        setJobTitle(
                                                            option.label
                                                        );
                                                        setIsAreaListOpen(
                                                            false
                                                        );
                                                    }}
                                                >
                                                    <FiBriefcase
                                                        className={styles.briefcaseIcon}
                                                        aria-hidden="true"
                                                    />

                                                    <span
                                                        className={
                                                            styles.optionLabel
                                                        }
                                                    >
                                                        {option.label}
                                                    </span>

                                                    <span
                                                        className={
                                                            styles.optionCount
                                                        }
                                                    >
                                                        {option.count}
                                                    </span>
                                                </button>
                                            </li>
                                        ))}
                                    </ul>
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
                        ].filter(Boolean).join(" ")}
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
                                    value={location}
                                    onChange={(event) => 
                                        setLocation(
                                            event.target.value
                                        )
                                    }
                                    onFocus={() =>
                                        setIsLocationListOpen(true)
                                    }
                                    onClick={() => 
                                        setIsLocationListOpen(true)
                                    }
                                    onKeyDown={(event) => {
                                        if (
                                            event.key === "Escape"
                                        ) {
                                            setIsLocationListOpen(
                                                false
                                            );
                                        }
                                    }}
                                    placeholder="Pesquise a localização"
                                    aria-label="Pesquise a localização"
                                    aria-expanded={
                                        isLocationListOpen
                                    }
                                    aria-controls="careers-location-list"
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

                                    <ul
                                        className={
                                            styles.locationList
                                        }
                                    >
                                        {locationOptions.map(
                                            (option) => (
                                                <li
                                                    key={option.label}
                                                    className={
                                                        styles.locationItem
                                                    }
                                                >
                                                    <button
                                                        type="button"
                                                        className={
                                                            styles.locationOption
                                                        }
                                                        onClick={() => {
                                                            setLocation(
                                                                option.label
                                                            );
                                                            setIsLocationListOpen(
                                                                false
                                                            );
                                                        }}
                                                    >
                                                        <span
                                                            className={
                                                                styles.optionLabel
                                                            }
                                                        >
                                                            {option.label}
                                                        </span>

                                                        <span
                                                            className={
                                                                styles.optionCount
                                                            }
                                                        >
                                                            {option.count}
                                                        </span>
                                                    </button>
                                                </li>
                                            )
                                        )}
                                    </ul>
                                </div>
                            )}
                        </div>
                    </ScrollReveal>

                    <ScrollReveal as="div" variant="right" className={styles.searchButtonReveal}>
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