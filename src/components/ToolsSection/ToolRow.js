import React from "react";
import styles from "./styles.module.scss";
import ToolLogo from "./ToolLogo";
import ToolLinks from "./ToolLinks";

// One row of the list. Same information as a box: description, docs link, GitHub link and stars.
export default function ToolRow({ tool }) {
    const { logo, tag, title, description, docLink, docLabel, githubRepo } = tool;

    return (
        <li className={styles.row}>
            <div className={styles.row__name}>
                <ToolLogo src={logo} />
                <div>
                    <h4 className={styles.row__title}>{title}</h4>
                    <span className={styles.row__tag}>{tag}</span>
                </div>
            </div>
            <p className={styles.row__description}>{description}</p>
            <ToolLinks
                title={title}
                docLink={docLink}
                docLabel={docLabel}
                githubRepo={githubRepo}
                className={styles.row__links}
            />
        </li>
    );
}
