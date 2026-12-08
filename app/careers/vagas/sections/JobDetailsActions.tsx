"use client";

import {
    useEffect,
    useRef,
    useState,
    type ReactNode
} from "react";

import { FiHeart } from "react-icons/fi";

import styles from "../styles/JobDetails.module.css";
import interactionsStyles from "../styles/JobDetailsInteractions.module.css";

type JobDetailsActionsProps = {
    jobTitle: string;
    children: ReactNode;
}

const HEADER_OVERLAP = 10;

export function JobDetailsActions({
    jobTitle,
    children,
}: JobDetailsActionsProps) {
    const [isSaved, setIsSaved] = useState(false);
    const [actionMessage, setActionMessage] = useState("");
    const [isStickyVisible, setIsStickyVisible] = useState(false);

    const jobInformationRef = useRef<HTMLDivElement>(null);
    const stickyBarRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const target = jobInformationRef.current;

        if (!target) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                const hasPassedTop =
                    !entry.isIntersecting &&
                    entry.boundingClientRect.bottom <= 0;

                setIsStickyVisible(hasPassedTop);
            },
            {
                threshold: 0,
            }
        );

        observer.observe(target);

        return () => {
            observer.disconnect();
        };
    }, []);

    useEffect(() => {
        const header = document.querySelector("header");
        const stickyBar = stickyBarRef.current;

        if (header === null || stickyBar === null) return;

        const headerElement: HTMLElement = header;
        const stickyBarElement: HTMLDivElement = stickyBar;

        let animationFrameId: number | null = null;

        function updateStickyPosition() {
            const headerBottom =
                headerElement.getBoundingClientRect().bottom;

            const isHeaderVisible =
                headerElement.dataset.visible === "true";

            const nextOffset = Math.max(
                0,
                headerBottom - HEADER_OVERLAP
            );

            stickyBarElement.style.top = `${nextOffset}px`;

            const nextHeaderVisibility = String(isHeaderVisible);

            if (
                stickyBarElement.dataset.headerVisible !==
                nextHeaderVisibility
            ) {
                stickyBarElement.dataset.headerVisible =
                    nextHeaderVisibility;
            }
        }

        function trackHeaderPosition() {
            updateStickyPosition();

            animationFrameId = requestAnimationFrame(
                trackHeaderPosition
            );
        }

        function handleTransitionRun(event: TransitionEvent) {
            if (event.propertyName !== "transform") return;

            if (animationFrameId !== null) {
                cancelAnimationFrame(animationFrameId);
            }

            trackHeaderPosition();
        }

        function handleTransitionEnd(event: TransitionEvent) {
            if (event.propertyName !== "transform") return;

            if (animationFrameId !== null) {
                cancelAnimationFrame(animationFrameId);
                animationFrameId = null;
            }

            updateStickyPosition();
        }

        updateStickyPosition();

        headerElement.addEventListener(
            "transitionrun",
            handleTransitionRun
        );

        headerElement.addEventListener(
            "transitionend",
            handleTransitionEnd
        );

        headerElement.addEventListener(
            "transitioncancel",
            handleTransitionEnd
        );

        const resizeObserver = new ResizeObserver(
            updateStickyPosition
        );

        resizeObserver.observe(headerElement);

        return () => {
            if (animationFrameId !== null) {
                cancelAnimationFrame(animationFrameId);
            }

            headerElement.removeEventListener(
                "transitionrun",
                handleTransitionRun
            );

            headerElement.removeEventListener(
                "transitionend",
                handleTransitionEnd
            );

            headerElement.removeEventListener(
                "transitioncancel",
                handleTransitionEnd
            );

            resizeObserver.disconnect();
        };
    }, []);

    function handleSaveJob() {
        setIsSaved((previous) => !previous);
    }

    function handleApplication() {
        setActionMessage(
            "O destino de cadidatura desta oportunidade ainda não foi configurado."
        );
    }

    function renderActionButtons(isSticky = false) {
        return (
            <div
                className={
                    isSticky
                        ? interactionsStyles.stickyActions
                        : styles.jobActions
                }
            >
                <button
                    type="button"
                    className={[
                        styles.applyButton,
                        isSticky
                            ? interactionsStyles.stickyApplyButton
                            : "",
                        isSticky
                            ? interactionsStyles.stickyActionButton
                            : "",
                    ]
                        .filter(Boolean)
                        .join(" ")}
                    onClick={handleApplication}
                >
                    Candidatar-se
                </button>

                <button
                    type="button"
                    className={[
                        styles.favoriteButton,
                        isSticky
                            ? interactionsStyles.stickyFavoriteButton
                            : "",
                    ]
                        .filter(Boolean)
                        .join(" ")}
                    aria-label={
                        isSaved
                            ? `Remover ${jobTitle} dos favoritos`
                            : `Salvar ${jobTitle} nos favoritos`
                    }
                    aria-pressed={isSaved}
                    onClick={handleSaveJob}
                >
                    <FiHeart
                        className={styles.favoriteIcon}
                        aria-hidden="true"
                        fill={isSaved ? "currentColor" : "none"}
                    />

                    <span className={styles.favoriteLabel}>
                        {isSaved ? "Salvo" : "Salvar"}
                    </span>
                </button>
            </div>
        );
    }

    return (
        <>
            <div className={styles.detailsGrid}>
                <div
                    ref={jobInformationRef}
                    className={styles.jobInformation}
                >
                    {children}
                </div>

                {renderActionButtons()}

                {actionMessage && !isStickyVisible && (
                    <p
                        className={styles.actionMessage}
                        role="status"
                    >
                        {actionMessage}
                    </p>
                )}
            </div>

            <div
                ref={stickyBarRef}
                className={[
                    interactionsStyles.stickyBar,
                    isStickyVisible
                        ? interactionsStyles.stickyBarVisible
                        : "",
                ]
                    .filter(Boolean)
                    .join(" ")}
                aria-hidden={!isStickyVisible}
                inert={!isStickyVisible}
            >
                <div className={interactionsStyles.stickyInner}>
                    <p className={interactionsStyles.stickyTitle}>
                        {jobTitle}
                    </p>

                    {renderActionButtons(true)}
                </div>

                {isStickyVisible && actionMessage && (
                    <p
                        className={interactionsStyles.stickyMessage}
                        role="status"
                    >
                        {actionMessage}
                    </p>
                )}
            </div>
        </>
    );
}