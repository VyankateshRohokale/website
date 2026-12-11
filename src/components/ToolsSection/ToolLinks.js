import React from "react";
import clsx from "clsx";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import styles from "./styles.module.scss";
import GitHubButton from "./GitHubButton";

// Docs link (when the tool has one) and GitHub link with the star count.
export default function ToolLinks({ title, docLink, docLabel = "Docs", githubRepo, className }) {
    const isExternal = docLink?.startsWith("http");

    return (
        <div className={clsx(styles.links, className)}>
            {docLink && (
                <a
                    className={clsx("btn", "btn-tertiary", styles.btn)}
                    href={docLink}
                    aria-label={`${docLabel} for ${title}`}
                    {...(isExternal && { target: "_blank", rel: "noopener noreferrer" })}
                >
                    {docLabel}
                    <FontAwesomeIcon icon={faArrowRight} className={styles.btn__icon} />
                </a>
            )}
            {githubRepo && <GitHubButton repo={githubRepo} />}
        </div>
    );
}
