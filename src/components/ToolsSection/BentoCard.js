import React from "react";
import clsx from "clsx";
import useBaseUrl from "@docusaurus/useBaseUrl";
import styles from "./styles.module.scss";
import ToolLogo from "./ToolLogo";
import ToolLinks from "./ToolLinks";

// size: "hero" | "wide" | "tall" | "medium" | "small". Boxes with `art` show their preview image.
export default function BentoCard({ size = "small", tool, className, hidden = false }) {
    const { logo, art, artRatio, tag, title, description, docLink, docLabel, githubRepo, id } = tool;
    const artUrl = useBaseUrl(art ?? "/");

    return (
        <article className={clsx(styles.card, styles[`card--${size}`], styles[id], className)} hidden={hidden}>
            {art && size !== "small" && size !== "medium" && (
                <div className={styles.card__art} style={{ "--ratio": artRatio }}>
                    <img src={artUrl} alt="" />
                </div>
            )}
            <div className={styles.card__body}>
                <div className={styles.card__head}>
                    <ToolLogo src={logo} />
                    <span className={styles.card__tag}>{tag}</span>
                </div>
                <h3 className={styles.card__title}>{title}</h3>
                <p className={styles.card__description}>{description}</p>
                <ToolLinks title={title} docLink={docLink} docLabel={docLabel} githubRepo={githubRepo} />
            </div>
        </article>
    );
}
