"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

import {
    FiBriefcase,
    FiMapPin,
    FiSearch,
    FiX
} from "react-icons/fi";

import { jobs } from "../../data/jobs";

import searchStyles from "../../styles/CareersHero.module.css";
import styles from "../styles/VagasHero.module.css";

type JobOption = {
    label: string;
    count: number;
}

type VagasHeroProps = {
    area: string;
    isSearchPage: boolean;
    initialQuery: string;
    initialLocation: string;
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
            queryIndex++
        }

        if (queryIndex === queryWords.length) {
            return true;
        }
    }

    return false;
}

function getLocationOptions(): JobOption[] {
    const locationCounts = new Map<string, number>();

    jobs.forEach((job) => {
        locationCounts.set(
            job.location,
            (locationCounts.get(job.location) ?? 0) + 1
        );
    });

    return Array.from(locationCounts.entries())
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

export function VagasHero({
    area,
    isSearchPage,
    initialQuery,
    initialLocation,
}: VagasHeroProps) {
    const router = useRouter();

    const areaDropdownRef = useRef<HTMLDivElement>(null);
    const locationDropdownRef = useRef<HTMLDivElement>(null);

    const [jobTitle, setJobTitle] = useState(initialQuery);
    const [location, setLocation] = useState(initialLocation);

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
            normalizeText(option.label).includes(
                normalizeText(location)
            )
        )
        : [];

    function handleAreaSelection(selectedArea: string) {
        setIsAreaListOpen(false);

        const searchParams = new URLSearchParams({
            area: selectedArea,
        });

        const selectedLocation = location.trim();

        if (selectedLocation) {
            searchParams.set("location", selectedLocation);
        }

        router.push(`/careers/vagas?${searchParams.toString()}`);
    }

    useEffect(() => {
        function handleOutsideClick(event: PointerEvent) {
            const target = event.target;

            if (!(target instanceof Node)) {
                return;
            }

            if (
                areaDropdownRef.current &&
                !areaDropdownRef.current.contains(target)
            ) {
                setIsAreaListOpen(false)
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
            className={[
                styles.hero,
                isSearchPage ? styles.searchHero : "",
            ]
                .filter(Boolean)
                .join(" ")}
            aria-labelledby="vaga-hero-title"
        >
            <div className={styles.content}>
                <h1
                    id="vaga-hero-title"
                    className={styles.title}
                >
                    {area}
                </h1>

                <form
                    className={searchStyles.searchForm}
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
                    <div
                        className={[
                            searchStyles.searchJobReveal,
                            isAreaListOpen
                                ? searchStyles.searchJobRevealOpen
                                : "",
                        ]
                            .filter(Boolean)
                            .join(" ")}
                    >
                        <div ref={areaDropdownRef}>
                            <div className={searchStyles.searchField}>
                                <FiSearch
                                    className={searchStyles.fieldIcon}
                                    aria-hidden="true"
                                />

                                <input
                                    type="search"
                                    name="jobTitle"
                                    role="combobox"
                                    aria-autocomplete="list"
                                    aria-haspopup="listbox"
                                    aria-expanded={isAreaListOpen}
                                    aria-controls="vagas-area-list"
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
                                        className={searchStyles.clearButton}
                                        aria-label="Limpar nome do cargo"
                                        onClick={() => setJobTitle("")}
                                    >
                                        <FiX aria-hidden="true" />
                                    </button>
                                )}
                            </div>

                            {isAreaListOpen && (
                                <div
                                    id="vagas-area-list"
                                    className={searchStyles.dropdown}
                                    aria-labelledby="vagas-area-heading"
                                    role="listbox"
                                >
                                    <p
                                        id="vagas-area-heading"
                                        className={searchStyles.dropdownTitle}
                                    >
                                        {jobTitle.trim()
                                            ? "Vagas"
                                            : "Áreas de Atuação"}
                                    </p>

                                    {jobTitle.trim() ? (
                                        <>
                                            {filteredJobs.length > 0 && (
                                                <ul className={searchStyles.jobList}>
                                                    {filteredJobs.map((job) => (
                                                        <li
                                                            key={job.id}
                                                            className={searchStyles.jobItem}
                                                        >
                                                            <button
                                                                type="button"
                                                                className={searchStyles.jobOption}
                                                                onClick={() => {
                                                                    setJobTitle(job.title);
                                                                    setIsAreaListOpen(false);
                                                                }}
                                                            >
                                                                <span className={searchStyles.jobTitle}>
                                                                    {job.title}
                                                                </span>

                                                                <span className={searchStyles.jobMetadata}>
                                                                    <span>
                                                                        <FiMapPin aria-hidden="true" />
                                                                        {job.location}
                                                                    </span>

                                                                    <span>
                                                                        <FiBriefcase aria-hidden="true" />
                                                                        {job.area}
                                                                    </span>
                                                                </span>
                                                            </button>
                                                        </li>
                                                    ))}
                                                </ul>
                                            )}

                                            {filteredAreaOptions.length > 0 && (
                                                <div className={searchStyles.areaSearchResults}>
                                                    <p className={searchStyles.dropdownTitle}>
                                                        Área
                                                    </p>

                                                    <ul className={searchStyles.areaList}>
                                                        {filteredAreaOptions.map((option) => (
                                                            <li
                                                                key={option.label}
                                                                className={searchStyles.areaItem}
                                                            >
                                                                <button
                                                                    type="button"
                                                                    className={searchStyles.areaOption}
                                                                    onClick={() =>
                                                                        handleAreaSelection(option.label)
                                                                    }
                                                                >
                                                                    <FiBriefcase
                                                                        className={searchStyles.briefcaseIcon}
                                                                        aria-hidden="true"
                                                                    />

                                                                    <span className={searchStyles.optionLabel}>
                                                                        {option.label}
                                                                    </span>

                                                                    <span className={searchStyles.optionCount}>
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
                                                    <p className={searchStyles.emptyMessage}>
                                                        Nenhuma opção encontrada
                                                    </p>
                                                )}
                                        </>
                                    ) : (
                                        <ul className={searchStyles.areaList}>
                                            {areaOptions.map((option) => (
                                                <li
                                                    key={option.label}
                                                    className={searchStyles.areaItem}
                                                >
                                                    <button
                                                        type="button"
                                                        className={searchStyles.areaOption}
                                                        onClick={() =>
                                                            handleAreaSelection(option.label)
                                                        }
                                                    >
                                                        <FiBriefcase
                                                            className={searchStyles.briefcaseIcon}
                                                            aria-hidden="true"
                                                        />

                                                        <span className={searchStyles.optionLabel}>
                                                            {option.label}
                                                        </span>

                                                        <span className={searchStyles.optionCount}>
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
                    </div>

                    <div
                        className={[
                            searchStyles.searchLocationReveal,
                            isLocationListOpen
                                ? searchStyles.searchJobRevealOpen
                                : "",
                        ]
                            .filter(Boolean)
                            .join(" ")}
                    >
                        <div ref={locationDropdownRef}>
                            <div className={searchStyles.searchField}>
                                <FiMapPin
                                    className={searchStyles.fieldIcon}
                                    aria-hidden="true"
                                />

                                <input
                                    type="text"
                                    name="location"
                                    role="combobox"
                                    aria-autocomplete="list"
                                    aria-haspopup="listbox"
                                    aria-expanded={isLocationListOpen}
                                    aria-controls="vagas-location-list"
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
                                        className={searchStyles.clearButton}
                                        aria-label="Limpar localização"
                                        onClick={() => setLocation("")}
                                    >
                                        <FiX aria-hidden="true" />
                                    </button>
                                )}
                            </div>

                            {isLocationListOpen && (
                                <div
                                    id="vagas-location-list"
                                    className={searchStyles.dropdown}
                                    aria-labelledby="vagas-location-heading"
                                    role="listbox"
                                >
                                    <p
                                        id="vagas-location-heading"
                                        className={searchStyles.dropdownTitle}
                                    >
                                        Localização
                                    </p>

                                    {location.trim() ? (
                                        filteredLocationOptions.length > 0 ? (
                                            <ul className={searchStyles.locationList}>
                                                {filteredLocationOptions.map((option) => (
                                                    <li
                                                        key={option.label}
                                                        className={searchStyles.locationItem}
                                                    >
                                                        <button
                                                            type="button"
                                                            className={searchStyles.locationOption}
                                                            onClick={() => {
                                                                setLocation(option.label);
                                                                setIsLocationListOpen(false);
                                                            }}
                                                        >
                                                            <span className={searchStyles.optionLabel}>
                                                                {option.label}
                                                            </span>

                                                            <span className={searchStyles.optionCount}>
                                                                {option.count}{" "}
                                                                {option.count === 1
                                                                    ? "vaga"
                                                                    : "vagas"}
                                                            </span>
                                                        </button>
                                                    </li>
                                                ))}
                                            </ul>
                                        ) : (
                                            <p className={searchStyles.emptyMessage}>
                                                Nenhuma localização encontrada
                                            </p>
                                        )
                                    ) : (
                                        <ul className={searchStyles.locationList}>
                                            {locationOptions.map((option) => (
                                                <li
                                                    key={option.label}
                                                    className={searchStyles.locationItem}
                                                >
                                                    <button
                                                        type="button"
                                                        className={searchStyles.locationOption}
                                                        onClick={() => {
                                                            setLocation(option.label);
                                                            setIsLocationListOpen(false);
                                                        }}
                                                    >
                                                        <span className={searchStyles.optionLabel}>
                                                            {option.label}
                                                        </span>

                                                        <span className={searchStyles.optionCount}>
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
                    </div>

                    <div className={searchStyles.searchButtonReveal}>
                        <button
                            type="submit"
                            className={searchStyles.searchButton}
                        >
                            <span>Procurar</span>

                            <FiSearch aria-hidden="true" />
                        </button>
                    </div>
                </form>
            </div>
        </section>
    );
}
