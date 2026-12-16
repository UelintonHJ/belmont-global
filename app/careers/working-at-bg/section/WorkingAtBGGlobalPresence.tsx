import type { CSSProperties } from "react";

import {
    geoNaturalEarth1,
    geoPath,
} from "d3-geo";

import landData from "@/app/about-us/data/ne_110m_land.json";

import styles from "../styles/WorkingAtBGGlobalPresence.module.css";

const MAP_WIDTH = 1200;
const MAP_HEIGHT = 500;

type LabelSide = "left" | "right";

type GlobalLocation = {
    city: string;
    longitude: number;
    latitude: number;
    labelSide: LabelSide;
    labelOffsetY: number;
    mobileLabelOffsetY?: number;
}

const GLOBAL_LOCATIONS: GlobalLocation[] = [
    {
        city: "Austin",
        longitude: -97.7431,
        latitude: 30.2672,
        labelSide: "left",
        labelOffsetY: 0,
    },
    {
        city: "Nova York",
        longitude: -74.006,
        latitude: 40.7128,
        labelSide: "right",
        labelOffsetY: 0,
        mobileLabelOffsetY: 12,
    },
    {
        city: "São Paulo",
        longitude: -46.6333,
        latitude: -23.5505,
        labelSide: "right",
        labelOffsetY: 0,
    },
    {
        city: "Londres",
        longitude: -0.1276,
        latitude: 51.5072,
        labelSide: "right",
        labelOffsetY: 0,
        mobileLabelOffsetY: -5,
    },
    {
        city: "Jersey",
        longitude: -2.1313,
        latitude: 49.1868,
        labelSide: "left",
        labelOffsetY: 0,
    },
    {
        city: "Genebra",
        longitude: 6.1432,
        latitude: 46.2044,
        labelSide: "right",
        labelOffsetY: 0,
    },
    {
        city: "Abu Dhabi",
        longitude: 54.3773,
        latitude: 24.4539,
        labelSide: "right",
        labelOffsetY: -5,
        mobileLabelOffsetY: -7,
    },
    {
        city: "Singapura",
        longitude: 103.8198,
        latitude: 1.3521,
        labelSide: "right",
        labelOffsetY: 0,
    },
    {
        city: "Hong Kong",
        longitude: 114.1694,
        latitude: 22.3193,
        labelSide: "left",
        labelOffsetY: 5,
        mobileLabelOffsetY: 12,
    },
];

const projection = geoNaturalEarth1().fitExtent(
    [
        [12, 12],
        [MAP_WIDTH - 12, MAP_HEIGHT - 12],
    ],
    landData as never,
);

const landPath = geoPath(projection)(landData as never) ?? "";

const projectedLocations = GLOBAL_LOCATIONS.flatMap(
    (location) => {
        const coordinates = projection([
            location.longitude,
            location.latitude,
        ]);

        if (!coordinates) {
            return [];
        }

        return [
            {
                ...location,
                x: coordinates[0],
                y: coordinates[1],
            },
        ];
    },
);

export function WorkingAtBGGlobalPresence() {
    return (
        <section
            className={styles.section}
            aria-labelledby="working-at-global-presence-title"
        >
            <div className={styles.content}>
                <h2
                    id="working-at-global-presence-title"
                    className={styles.title}
                >
                    Presença Global
                </h2>

                <div className={styles.map}>
                    <svg
                        className={styles.globe}
                        viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden="true"
                        focusable="false"
                    >
                        <rect 
                            className={styles.water}
                            width={MAP_WIDTH}
                            height={MAP_HEIGHT}
                        />

                        <path 
                            className={styles.land}
                            d={landPath}
                        />
                    </svg>

                    <ul className={styles.locations}>
                        {projectedLocations.map((location) => {
                            const positionStyle = {
                                left: `${(location.x / MAP_WIDTH) * 100}%`,
                                top: `${(location.y / MAP_HEIGHT) * 100}%`,
                                "--label-offset-y": `${location.labelOffsetY}px`,
                                "--mobile-label-offset-y": `${location.mobileLabelOffsetY ?? location.labelOffsetY}px`,
                            } as CSSProperties;

                            const labelClass =
                                location.labelSide === "left"
                                    ? styles.labelLeft
                                    : styles.labelRight;

                            return (
                                <li
                                    key={location.city}
                                    className={`${styles.location} ${labelClass}`}
                                    style={positionStyle}
                                >
                                    <span
                                        className={styles.marker}
                                        aria-hidden="true"
                                    >
                                        <span className={styles.markerCore} />
                                        <span className={styles.pulse} />
                                    </span>

                                    <span className={styles.cityLabel}>
                                        {location.city}
                                    </span>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            </div>
        </section>
    );
}