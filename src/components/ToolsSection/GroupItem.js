import React from "react";
import clsx from "clsx";
import useBaseUrl from "@docusaurus/useBaseUrl";
import styles from "./styles.module.scss";
import ToolLogo from "./ToolLogo";
import ToolLinks from "./ToolLinks";

// One tool inside a group box. `featured` entries also show their preview image.
export default function GroupItem({ tool, featured = false, className }) {
    const { logo, art, artRatio, tag, title, description, docLink, docLabel, githubRepo } = tool;
    const artUrl = useBaseUrl(art ?? "/");

    return (
        <article className={clsx(styles.item, featured && styles["item--featured"], className)}>
            {featured && art && (
                <div className={styles.item__art} style={{ "--ratio": artRatio }}>
                    <img src={artUrl} alt="" />
                </div>
            )}
            <div className={styles.item__body}>
                <div className={styles.item__head}>
                    <ToolLogo src={logo} />
                    <div>
                        <h4 className={styles.item__title}>{title}</h4>
                        <span className={styles.item__tag}>{tag}</span>
                    </div>
                </div>
                <p className={styles.item__description}>{description}</p>
                <ToolLinks title={title} docLink={docLink} docLabel={docLabel} githubRepo={githubRepo} />
            </div>
        </article>
    );
}
