import styles from "../styles/JobDetails.module.css";

type DescriptionBlock =
    | {
        type: "heading";
        content: string;
    }
    | {
        type: "paragraph";
        content: string;
    }
    | {
        type: "attention";
        content: string;
    }
    | {
        type: "list";
        items: string[];
    };

type JobDescriptionProps = {
    description: string | null;
    fallbackDescription: string;
};

function parseDescription(
    description: string
): DescriptionBlock[] {
    const normalized = description
        .replace(/^\uFEFF/, "")
        .replace(/\r\n?/g, "\n")
        .trim();

    if (!normalized) {
        return [];
    }

    const blocks = normalized
        .split(/\n\s*\n/)
        .map((block) => block.trim())
        .filter(Boolean);

    if (
        blocks.length > 0 &&
        /^(descrição da vaga|description)$/i.test(blocks[0])
    ) {
        blocks.shift();
    }

    return blocks.flatMap((block): DescriptionBlock[] => {
        const lines = block
            .split("\n")
            .map((line) => line.trim())
            .filter(Boolean);

        const hasBullet = lines.some((line) =>
            /^-\s+/.test(line)
        );

        if (hasBullet) {
            const result: DescriptionBlock[] = [];
            const items: string[] = [];

            const flushList = () => {
                if (items.length > 0) {
                    result.push({
                        type: "list",
                        items: [...items],
                    });

                    items.length = 0;
                }
            };

            lines.forEach((line) => {
                const bullet = line.match(/^-\s+(.*)$/);

                if (bullet) {
                    items.push(bullet[1].trim());
                    return;
                }

                const isSubheading = 
                    line.length <= 100 &&
                    /:$/.test(line);

                if (isSubheading) {
                    flushList();

                    result.push({
                        type: "heading",
                        content: line,
                    });

                    return;
                }

                if (items.length > 0) {
                    const lastIndex = items.length - 1;
                    items[lastIndex] += ` ${line}`;
                }
            });

            flushList();

            return result;    
        }

        const content = lines.join(" ");

        const attentionMatch = content.match(
            /\bAtenção\s*:/i
        );

        if (
            attentionMatch &&
            attentionMatch.index !== undefined
        ) {
            const beforeAttention = content
                .slice(0, attentionMatch.index)
                .trim();

            const attentionContent = content
                .slice(attentionMatch.index)
                .trim();

            const result: DescriptionBlock[] = [];

            if (beforeAttention) {
                result.push({
                    type: "paragraph",
                    content: beforeAttention,
                });
            }

            result.push({
                type: "attention",
                content: attentionContent,
            });

            return result;
        }

        const isHeading =
            lines.length === 1 &&
            content.length <= 100 &&
            !/[.!]$/.test(content);

        if (isHeading) {
            return [{
                type: "heading",
                content,
            }];
        }

        return [{
            type: "paragraph",
            content,
        }];
    });
}

export function JobDescription({
    description,
    fallbackDescription,
}: JobDescriptionProps) {
    const blocks = description
        ? parseDescription(description)
        : [];

    return (
        <section
            className={styles.descriptionSection}
            aria-labelledby="job-description-title"
        >
            <div className={styles.descriptionContainer}>
                <h2
                    id="job-description-title"
                    className={styles.descriptionTitle}
                >
                    Descrição da Vaga
                </h2>

                {blocks.length > 0 ? (
                    <div className={styles.descriptionContent}>
                        {blocks.map((block, index) => {
                            if (block.type === "heading") {
                                return (
                                    <h3
                                        key={index}
                                        className={styles.descriptionHeading}
                                    >
                                        <strong>
                                            {block.content}
                                        </strong>
                                    </h3>
                                );
                            }

                            if (block.type === "list") {
                                return (
                                    <ul
                                        key={index}
                                        className={styles.descriptionList}
                                    >
                                        {block.items.map((item, itemIndex) => (
                                            <li
                                                key={itemIndex}
                                                className={styles.descriptionListItem}
                                            >
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                );
                            }

                            if (block.type === "attention") {
                                return (
                                    <aside
                                        key={index}
                                        className={styles.descriptionAttention}
                                        aria-label="Atenção"
                                    >
                                        <strong className={styles.descriptionAttentionLabel}>
                                            Atenção
                                        </strong>

                                        <p className={styles.descriptionAttentionText}>
                                            {block.content.replace(
                                                /^Atenção\s*:?\s*/i,
                                                ""
                                            )}
                                        </p>
                                    </aside>
                                );
                            }

                            return (
                                <p
                                    key={index}
                                    className={styles.descriptionParagraph}
                                >
                                    {block.content}
                                </p>
                            );
                        })}
                    </div>
                ) : (
                    <div className={styles.descriptionContent}>
                        <p className={styles.descriptionUnavailable}>
                            A descrição detalhada desta oportunidade
                            não está disponível no momento.
                            Apresentamos abaixo o resumo cadastrado da vaga.
                        </p>

                        <p className={styles.descriptionParagraph}>
                            {fallbackDescription}
                        </p>
                    </div>
                )}
            </div>
        </section>
    );
}