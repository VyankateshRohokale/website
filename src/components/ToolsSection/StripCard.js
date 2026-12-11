import React from "react";
import styles from "./styles.module.scss";
import ToolLogo from "./ToolLogo";
import ToolLinks from "./ToolLinks";

// Compact card for the horizontal strip. Still has description, docs link, GitHub link and stars.
export default function StripCard({ tool }) {
    const { logo, tag, title, description, docLink, docLabel, githubRepo } = tool;

    return (
        <li className={styles.strip__item}>
            <article className={styles.stripCard}>
                <div className={styles.stripCard__head}>
                    <ToolLogo src={logo} />
                    <div>
                        <h4 className={styles.stripCard__title}>{title}</h4>
                        <span className={styles.stripCard__tag}>{tag}</span>
                    </div>
                </div>
                <p className={styles.stripCard__description}>{description}</p>
                <ToolLinks title={title} docLink={docLink} docLabel={docLabel} githubRepo={githubRepo} />
            </article>
        </li>
    );
}
