import React, { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import styles from "./styles.module.scss";
import clsx from "clsx";

export default function GitHubButton({ repo }) {
    // null = loading, false = failed, number = stars
    const [stars, setStars] = useState(null);

    useEffect(() => {
        const fetchStars = async () => {
            try {
                const res = await fetch(`https://api.github.com/repos/${repo}`);
                const { stargazers_count } = await res.json();

                setStars(typeof stargazers_count === "number" ? stargazers_count : false);
            } catch (err) {
                console.error("Error fetching GitHub stars:", err);
                setStars(false);
            }
        };

        void fetchStars();
    }, [repo]);

    const hasStars = typeof stars === "number";

    return (
        <a
            href={`https://github.com/${repo}`}
            className={clsx("btn", "btn-tertiary", styles.btn)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={hasStars ? `${repo} on GitHub, ${stars} stars` : `${repo} on GitHub`}
        >
            <span className={styles.btn__icon}>
                <FontAwesomeIcon icon={faGithub} />
            </span>
            {/* The stars are always laid out (but hidden while loading) so the button does not change size when they arrive */}
            {stars !== false && (
                <span className={clsx(styles.btn__stars, !hasStars && styles.btn__pending)} aria-hidden="true">
                    <span className={styles.btn__divider}></span>
                    <span className={styles.btn__right}>{hasStars ? stars : "000"} Stars</span>
                </span>
            )}
        </a>
    );
}
