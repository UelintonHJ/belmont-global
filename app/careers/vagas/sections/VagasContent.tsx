"use client";

import {
    useEffect,
    useMemo,
    useRef,
    useState,
    type FormEvent,
} from "react";

import { FaGraduationCap } from "react-icons/fa6";

import {
    FiBell,
    FiBriefcase,
    FiCalendar,
    FiChevronLeft,
    FiChevronRight,
    FiHeart,
    FiMapPin,
    FiMinus,
    FiPlus,
    FiUser,
    FiX,
} from "react-icons/fi";

import { jobs, type Job } from "../../data/jobs";

import styles from "../styles/VagasContent.module.css";

const PAGE_SIZE = 10;

type FilterKey =
    | "area"
    | "country"
    | "state"
    | "city"
    | "employmentType"
    | "schedule";

type Filters = Record<FilterKey, string[]>;

type FacetOption = {
    label: string;
    count: number;
}

type JobWithLocation = Job & {
    city: string;
    state: string;
    country: string;
};

type VagasContentProps = {
    initialArea: string | null;
    initialQuery: string;
    initialLocation: string;
};

type CollapsibleFilterKey =
    | "area"
    | "country"
    | "state";

const FILTER_KEYS: FilterKey[] = [
    "area",
    "country",
    "state",
    "city",
    "employmentType",
    "schedule",
];

const INITIAL_FILTERS: Filters = {
    area: [],
    country: [],
    state: [],
    city: [],
    employmentType: [],
    schedule: [],
};

function parseLocation(location: string) {
    const parts = location
        .split(",")
        .map((part) => part.trim())
        .filter(Boolean);

    if (parts.length >= 3) {
        return {
            city: parts[0],
            state: parts[1],
            country: parts.slice(2).join(", "),
        };
    }

    if (parts.length === 2) {
        return {
            city: parts[0],
            state: "Não especificado",
            country: parts[1],
        };
    }

    return {
        city: parts[0] ?? "Não especificado",
        state: "Não especificado",
        country: "Não especificado",
    };
}

function getJobFilterValue(
    job: JobWithLocation,
    key: FilterKey
): string {
    switch (key) {
        case "area":
            return job.area;

        case "country":
            return job.country;

        case "state":
            return job.state;

        case "city":
            return job.city;

        case "employmentType":
            return job.employmentType;

        case "schedule":
            return job.schedule;
    }
}

function matchesFilters(
    job: JobWithLocation,
    filters: Filters,
    ignoredKey?: FilterKey
): boolean {
    return FILTER_KEYS.every((key) => {
        if (key === ignoredKey) {
            return true;
        }

        const selectedValues = filters[key];

        if (selectedValues.length === 0) {
            return true;
        }

        const jobValue = getJobFilterValue(job, key);

        return selectedValues.includes(jobValue);
    });
}

function getOptionId(
    key: FilterKey,
    value: string
): string {
    const normalizedValue = value
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");

    return `filter-${key}-${normalizedValue}`;
}

type FacetGroupProps = {
    filterKey: FilterKey;
    title: string;
    options: FacetOption[];
    selected: string[];
    onToggle: (key: FilterKey, value: string) => void;
    collapsible?: boolean;
    isOpen?: boolean;
    onToggleOpen?: (key: CollapsibleFilterKey) => void;
};

function FacetGroup({
    filterKey,
    title,
    options,
    selected,
    onToggle,
    collapsible = false,
    isOpen = true,
    onToggleOpen,
}: FacetGroupProps) {
    const groupId = `filter-group-${filterKey}`;

    return (
        <section className={styles.filterGroup}>
            {collapsible ? (
                <button
                    type="button"
                    className={styles.filterGroupHeading}
                    aria-expanded={isOpen}
                    aria-controls={groupId}
                    onClick={() => {
                        onToggleOpen?.(
                            filterKey as CollapsibleFilterKey
                        );
                    }}
                >
                    <span>{title}</span>

                    {isOpen ? (
                        <FiMinus aria-hidden="true" />
                    ) : (
                        <FiPlus aria-hidden="true" />
                    )}
                </button>
            ) : (
                <h3 className={styles.filterGroupTitle}>
                    {title}
                </h3>
            )}

            <div
                id={groupId}
                className={styles.filterOptions}
                hidden={!isOpen}
            >
                {options.map((option) => {
                    const inputId = getOptionId(
                        filterKey,
                        option.label
                    );

                    const isChecked = selected.includes(
                        option.label
                    );

                    return (
                        <label
                            key={option.label}
                            htmlFor={inputId}
                            className={styles.filterOption}
                        >
                            <input
                                id={inputId}
                                type="checkbox"
                                checked={isChecked}
                                onChange={() => {
                                    onToggle(
                                        filterKey,
                                        option.label
                                    );
                                }}
                            />

                            <span className={styles.optionLabel}>
                                {option.label}
                            </span>

                            <span className={styles.optionCount}>
                                {option.count}
                            </span>
                        </label>
                    );
                })}
            </div>
        </section>
    );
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
            queryIndex++;
        }

        if (queryIndex === queryWords.length) {
            return true;
        }
    }

    return false
}

export function VagasContent({
    initialArea,
    initialQuery,
    initialLocation,
}: VagasContentProps) {
    const [filters, setFilters] = useState<Filters>(() => ({
        ...INITIAL_FILTERS,
        area: initialArea ? [initialArea] : [],
    }));

    const [currentPage, setCurrentPage] = useState(1);

    const [savedJobs, setSavedJobs] = useState<Set<string>>(
        () => new Set()
    );

    const [openSections, setOpenSections] = useState({
        area: true,
        country: true,
        state: true,
    });

    const [email, setEmail] = useState("");
    const [frequency, setFrequency] = useState("Semanalmente");

    const [acceptedTerms, setAcceptedTerms] = useState(false);
    const [acceptedEmails, setAcceptedEmails] = useState(false);

    const [alertMessage, setAlertMessage] = useState("");
    const [actionMessage, setActionMessage] = useState("");

    const preparedJobs = useMemo<JobWithLocation[]>(
        () =>
            jobs.map((job) => ({
                ...job,
                ...parseLocation(job.location),
            })),
        []
    );

    const locationFilteredJobs = useMemo(() => {
        const location = normalizeText(initialLocation);

        if (!location) {
            return preparedJobs;
        }

        return preparedJobs.filter((job) =>
            normalizeText(job.location).includes(location)
        );
    }, [preparedJobs, initialLocation]);

    const matchingJobs = useMemo(
        () => {
            const query = initialQuery.trim();

            if (!query) {
                return [];
            }

            return locationFilteredJobs.filter((job) =>
                matchesJobTitle(job.title, query)
            );
        },
        [locationFilteredJobs, initialQuery]
    );

    const relevantJobs = useMemo(() => {
        const query = initialQuery.trim();

        if (!query) {
            return locationFilteredJobs;
        }

        if (matchingJobs.length === 0) {
            return [];
        }

        const relatedAreas = new Set(
            matchingJobs.map((job) => job.area)
        );

        return locationFilteredJobs.filter((job) =>
            relatedAreas.has(job.area)
        );
    }, [
        locationFilteredJobs,
        initialQuery,
        matchingJobs,
    ]);

    const filteredJobs = useMemo(() => {
        const query = initialQuery.trim();

        const orderedJobs = query
            ? [...relevantJobs].sort((a, b) => {
                const aMatches = matchesJobTitle(
                    a.title,
                    query
                );

                const bMatches = matchesJobTitle(
                    b.title,
                    query
                );

                if (aMatches === bMatches) {
                    return 0;
                }

                return aMatches ? -1 : 1;
            })
            : relevantJobs;

        return orderedJobs.filter((job) =>
            matchesFilters(job, filters)
        );
    }, [
        relevantJobs,
        filters,
        initialQuery,
    ]);

    const resultsPanelRef = useRef<HTMLElement | null>(null);
    const previousPageRef = useRef(currentPage);

    useEffect(() => {
        if (previousPageRef.current === currentPage) {
            return;
        }

        previousPageRef.current = currentPage;

        const resultsPanel = resultsPanelRef.current;

        if (!resultsPanel) {
            return;
        }

        const prefersReducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        resultsPanel.scrollIntoView({
            behavior: prefersReducedMotion ? "instant" : "smooth",
            block: "start",
        });
    }, [currentPage]);

    const facetOptions = useMemo(() => {
        const options = {} as Record<
            FilterKey,
            FacetOption[]
        >;

        FILTER_KEYS.forEach((key) => {
            const counts = new Map<string, number>();

            relevantJobs
                .filter((job) =>
                    matchesFilters(job, filters, key)
                )
                .forEach((job) => {
                    const value = getJobFilterValue(job, key);

                    counts.set(
                        value,
                        (counts.get(value) ?? 0) + 1
                    );
                });

            filters[key].forEach((value) => {
                if (!counts.has(value)) {
                    counts.set(value, 0);
                }
            });

            options[key] = Array.from(counts.entries())
                .map(([label, count]): FacetOption => ({
                    label,
                    count,
                }))
                .sort((a, b) =>
                    b.count - a.count ||
                    a.label.localeCompare(
                        b.label,
                        "pt-BR"
                    )
                );
        })

        return options;
    }, [relevantJobs, filters]);

    const totalResults = filteredJobs.length;

    const totalPages = Math.ceil(
        totalResults / PAGE_SIZE
    );

    const startIndex =
        totalResults === 0
            ? 0
            : (currentPage - 1) * PAGE_SIZE + 1;

    const endIndex = Math.min(
        currentPage * PAGE_SIZE,
        totalResults
    );

    const visibleJobs = filteredJobs.slice(
        (currentPage - 1) * PAGE_SIZE,
        currentPage * PAGE_SIZE
    );

    const pageStart = Math.max(
        1,
        Math.min(currentPage - 1, totalPages - 2)
    );

    const pageNumbers = Array.from(
        {
            length: Math.min(3, totalPages),
        },
        (_, index) => pageStart + index
    );

    const activeTags = FILTER_KEYS.flatMap((key) =>
        filters[key].map((value) => ({
            key,
            value,
        }))
    );

    function handleFilterToggle(
        key: FilterKey,
        value: string
    ) {
        setFilters((previous) => {
            const currentValues = previous[key];

            const nextValues = currentValues.includes(value)
                ? currentValues.filter(
                    (item) => item !== value
                )
                : [...currentValues, value];

            return {
                ...previous,
                [key]: nextValues,
            };
        });

        setCurrentPage(1);
    }

    function handleRemoveTag(
        key: FilterKey,
        value: string
    ) {
        setFilters((previous) => ({
            ...previous,
            [key]: previous[key].filter(
                (item) => item !== value
            ),
        }));

        setCurrentPage(1);
    }

    function handleClearFilters() {
        setFilters(INITIAL_FILTERS);
        setCurrentPage(1);
    }

    function handleSectionToggle(
        key: CollapsibleFilterKey
    ) {
        setOpenSections((previous) => ({
            ...previous,
            [key]: !previous[key],
        }));
    }

    function handleSaveJob(jobId: string) {
        setSavedJobs((previous) => {
            const next = new Set(previous);

            if (next.has(jobId)) {
                next.delete(jobId);
            } else {
                next.add(jobId);
            }

            return next;
        });
    }

    function handleAlertSubmit(
        event: FormEvent<HTMLFormElement>
    ) {
        event.preventDefault();

        setAlertMessage(
            "A interface foi validada, mas o serviço de criação de alertas ainda não está integrado."
        );
    }

    function handleAlertManagement() {
        setAlertMessage(
            "O gerenciamento de alertas estará disponível após a integração do serviço de assinaturas."
        );
    }

    function handleApplication() {
        setActionMessage(
            "O destino de candidatura desta oportunidade ainda não foi configurado."
        );
    }

    function renderFacet(
        key: FilterKey,
        title: string,
        collapsible = false
    ) {
        return (
            <FacetGroup
                filterKey={key}
                title={title}
                options={facetOptions[key]}
                selected={filters[key]}
                onToggle={handleFilterToggle}
                collapsible={collapsible}
                isOpen={
                    collapsible
                        ? openSections[
                        key as CollapsibleFilterKey
                        ]
                        : true
                }
                onToggleOpen={handleSectionToggle}
            />
        );
    }

    return (
        <section
            className={styles.section}
            aria-label="Filtros e resultados de oportunidades"
        >
            <div className={styles.container}>
                <aside
                    className={styles.sidebar}
                    aria-label="Filtros de oportunidades"
                >
                    <h2 className={styles.filterTitle}>
                        Filtros
                    </h2>

                    {renderFacet(
                        "area",
                        "Área",
                        true
                    )}

                    <div className={styles.filterDivider} />

                    {renderFacet(
                        "country",
                        "País",
                        true
                    )}

                    <div className={styles.filterDivider} />

                    {renderFacet(
                        "state",
                        "Estado/Província",
                        true
                    )}

                    <div className={styles.filterDivider} />

                    {renderFacet(
                        "city",
                        "Cidade",
                        true
                    )}

                    <div className={styles.filterDivider} />

                    {renderFacet(
                        "employmentType",
                        "Tipo de Contrato",
                        true
                    )}

                    <div className={styles.filterDivider} />

                    {renderFacet(
                        "schedule",
                        "Jornada de Trabalho",
                        true
                    )}

                    <section className={styles.alertBox}>
                        <div className={styles.alertHeading}>
                            <FiBell aria-hidden="true" />

                            <h2>
                                Alerta de Vagas
                            </h2>
                        </div>

                        <div className={styles.alertDivider} />

                        <p className={styles.alertNote}>
                            Nota: Use os filtros de busca acima
                            para receber alertas de vagas mais
                            precisos.
                        </p>

                        <form
                            className={styles.alertForm}
                            onSubmit={handleAlertSubmit}
                        >
                            <label
                                htmlFor="job-alert-email"
                                className={styles.emailLabel}
                            >
                                E-mail
                            </label>

                            <input
                                id="job-alert-email"
                                type="email"
                                name="email"
                                autoComplete="email"
                                placeholder="Seu e-mail"
                                value={email}
                                onChange={(event) =>
                                    setEmail(event.target.value)
                                }
                                required
                                className={styles.emailInput}
                            />

                            <div className={styles.frequencyRow}>
                                <label
                                    htmlFor="job-alert-frequency"
                                    className={styles.frequencyLabel}
                                >
                                    Você receberá e-mails:
                                </label>

                                <select
                                    id="job-alert-frequency"
                                    value={frequency}
                                    onChange={(event) =>
                                        setFrequency(event.target.value)
                                    }
                                    className={styles.frequencySelect}
                                >
                                    <option value="Diariamente">
                                        Diários
                                    </option>

                                    <option value="Semanalmente">
                                        Semanais
                                    </option>

                                    <option value="Mensalmente">
                                        Mensais
                                    </option>
                                </select>
                            </div>

                            <label className={styles.consentLabel}>
                                <input
                                    type="checkbox"
                                    checked={acceptedTerms}
                                    onChange={(event) =>
                                        setAcceptedTerms(
                                            event.target.checked
                                        )
                                    }
                                    required
                                />

                                <span>
                                    Ao marcar esta caixa, aceito os{" "}
                                    <span className={styles.legalLink}>
                                        Termos de Serviço
                                    </span>{" "}
                                    e a{" "}
                                    <span className={styles.legalLink}>
                                        Política de Privacidade
                                    </span>

                                    <span className={styles.requiredMark}>
                                        *
                                    </span>
                                </span>
                            </label>

                            <label className={styles.consentLabel}>
                                <input
                                    type="checkbox"
                                    checked={acceptedEmails}
                                    onChange={(event) =>
                                        setAcceptedEmails(
                                            event.target.checked
                                        )
                                    }
                                    required
                                />

                                <span>
                                    Ao marcar esta caixa, você concorda
                                    em receber e-mails sobre oportunidades
                                    de trabalho.

                                    <span className={styles.requiredMark}>
                                        *
                                    </span>
                                </span>
                            </label>

                            <button
                                type="submit"
                                className={styles.alertSubmit}
                            >
                                Criar Alerta de Vagas
                            </button>

                            {alertMessage && (
                                <p
                                    className={styles.formMessage}
                                    role="status"
                                >
                                    {alertMessage}
                                </p>
                            )}
                        </form>

                        <button
                            type="button"
                            className={styles.manageAlerts}
                            onClick={handleAlertManagement}
                        >
                            Gerenciar alertas
                        </button>
                    </section>
                </aside>

                <div className={styles.resultsColumn}>
                    <section
                        ref={resultsPanelRef}
                        className={styles.resultsPanel}
                        aria-label="Resultados das oportunidades"
                    >
                        <div className={styles.resultsToolbar}>
                            <p aria-live="polite">
                                {totalResults > 0
                                    ? `Exibindo ${startIndex} a ${endIndex} de ${totalResults} resultados${initialQuery
                                        ? ` para "${initialQuery}"`
                                        : ""
                                    }`
                                    : initialQuery
                                        ? `Nenhum resultado encontrado para "${initialQuery}"`
                                        : "Nenhum resultado encontrado"}
                            </p>

                            <select
                                className={styles.sortSelect}
                                defaultValue="relevance"
                                aria-label="Ordenar oportunidades"
                            >
                                <option value="relevance">
                                    Mais relevantes
                                </option>

                                <option
                                    value="recent"
                                    disabled
                                >
                                    Mais recentes
                                </option>
                            </select>
                        </div>

                        {activeTags.length > 0 && (
                            <div className={styles.activeFilters}>
                                <div className={styles.tagsList}>
                                    {activeTags.map(
                                        ({ key, value }) => (
                                            <button
                                                key={`${key}-${value}`}
                                                type="button"
                                                className={styles.filterTag}
                                                onClick={() =>
                                                    handleRemoveTag(
                                                        key,
                                                        value
                                                    )
                                                }
                                                aria-label={`Remover filtro ${value}`}
                                            >
                                                <FiX aria-hidden="true" />

                                                <span>{value}</span>
                                            </button>
                                        )
                                    )}
                                </div>

                                <button
                                    type="button"
                                    className={styles.clearFilters}
                                    onClick={handleClearFilters}
                                >
                                    Limpar tudo
                                </button>
                            </div>
                        )}

                        <div className={styles.jobsList}>
                            {visibleJobs.map((job) => {
                                const isSaved = savedJobs.has(
                                    job.id
                                );

                                return (
                                    <article
                                        key={job.id}
                                        className={styles.jobCard}
                                    >
                                        <div className={styles.jobInformation}>
                                            <h3 className={styles.jobTitle}>
                                                {job.title}
                                            </h3>

                                            <div className={styles.jobMetadata}>
                                                <span>
                                                    <FiMapPin aria-hidden="true" />
                                                    {job.location}
                                                </span>

                                                <span>
                                                    <FiBriefcase aria-hidden="true" />
                                                    {job.area}
                                                </span>

                                                <span>
                                                    <FaGraduationCap aria-hidden="true" />
                                                    {job.jobId}
                                                </span>

                                                <span>
                                                    <FiUser aria-hidden="true" />
                                                    {job.employmentType}
                                                </span>

                                                <span>
                                                    <FiCalendar aria-hidden="true" />
                                                    {job.schedule}
                                                </span>
                                            </div>

                                            <p className={styles.jobDescription}>
                                                {job.description}
                                            </p>
                                        </div>

                                        <div className={styles.jobActions}>
                                            <button
                                                type="button"
                                                className={styles.applyButton}
                                                onClick={handleApplication}
                                            >
                                                Candidatar-se
                                            </button>

                                            <button
                                                type="button"
                                                className={[
                                                    styles.favoriteButton,
                                                    isSaved
                                                        ? styles.favoriteActive
                                                        : "",
                                                ]
                                                    .filter(Boolean)
                                                    .join(" ")}
                                                aria-label={
                                                    isSaved
                                                        ? `Remover ${job.title} dos favoritos`
                                                        : `Salvar ${job.title} nos favoritos`
                                                }
                                                aria-pressed={isSaved}
                                                onClick={() =>
                                                    handleSaveJob(job.id)
                                                }
                                            >
                                                <FiHeart aria-hidden="true" />
                                            </button>
                                        </div>
                                    </article>
                                );
                            })}
                        </div>

                        {actionMessage && (
                            <p
                                className={styles.actionMessage}
                                role="status"
                            >
                                {actionMessage}
                            </p>
                        )}

                        {totalPages > 1 && (
                            <nav
                                className={styles.pagination}
                                aria-label="Paginação de oportunidades"
                            >
                                <button
                                    type="button"
                                    className={styles.paginationNavigation}
                                    disabled={currentPage <= 1}
                                    onClick={() =>
                                        setCurrentPage(
                                            (previous) =>
                                                Math.max(1, previous - 1)
                                        )
                                    }
                                >
                                    <FiChevronLeft aria-hidden="true" />

                                    <span>Voltar</span>
                                </button>

                                <div className={styles.paginationNumbers}>
                                    {pageNumbers.map((page) => (
                                        <button
                                            key={page}
                                            type="button"
                                            className={
                                                page === currentPage
                                                    ? styles.currentPage
                                                    : styles.pageNumber
                                            }
                                            aria-current={
                                                page === currentPage
                                                    ? "page"
                                                    : undefined
                                            }
                                            onClick={() =>
                                                setCurrentPage(page)
                                            }
                                        >
                                            {page}
                                        </button>
                                    ))}
                                </div>

                                <button
                                    type="button"
                                    className={styles.paginationNavigation}
                                    disabled={currentPage >= totalPages}
                                    onClick={() =>
                                        setCurrentPage(
                                            (previous) =>
                                                Math.min(totalPages, previous + 1)
                                        )
                                    }
                                >
                                    <span>Avançar</span>

                                    <FiChevronRight aria-hidden="true" />
                                </button>
                            </nav>
                        )}
                    </section>
                </div>
            </div>
        </section>
    );
}