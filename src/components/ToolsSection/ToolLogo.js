import React from "react";
import clsx from "clsx";
import useBaseUrl from "@docusaurus/useBaseUrl";
import styles from "./styles.module.scss";

// Decorative: the tool name is always written next to it, so the alt text is empty on purpose.
export default function ToolLogo({ src, className }) {
    const url = useBaseUrl(src);
    return (
        <span className={clsx(styles.logo, className)}>
            <img src={url} alt="" width="48" height="48" />
        </span>
    );
}
