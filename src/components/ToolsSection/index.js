import React from "react";
import clsx from "clsx";
import styles from "./styles.module.scss";
import GroupItem from "./GroupItem";
import { tools, kinds } from "./tools";

// the first tool of a group is shown large, with its preview image
const featuredIds = { runtime: "nodeWot", tool: "tdCode", service: "playground" };
const groupClass = { runtime: styles.runtimes, tool: styles.devTools, service: styles.services };

export default function ToolsSection() {
    return (
        <section className={styles.toolsSection} id="tools-section">
            <div className={clsx("container", "section-wrapper")}>
                <h2 className={clsx("hero-title", "section-title", styles.toolsSection__title)}>
                    Powerful <span className={"text-highlight"}>Tools</span> To Drive Your IoT Development
                </h2>

                <p className={clsx("section-subheader", styles.toolsSection__subheader)}>
                    Thingweb has the components you need to interact with your devices, tools to design Thing
                    Descriptions and services to manage your devices. Pick what you need, use as you see fit.{" "}
                </p>

                <div className={styles.toolsSection__tools}>
                    {kinds.map(({ kind, title, text }) => {
                        const items = tools.filter((tool) => tool.kind === kind);
                        const featured = items.find((tool) => tool.id === featuredIds[kind]);
                        return (
                            <section
                                key={kind}
                                className={clsx(styles.group, groupClass[kind])}
                                aria-labelledby={`tools-group-${kind}`}
                            >
                                <header className={styles.group__header}>
                                    <h3 id={`tools-group-${kind}`} className={styles.group__title}>
                                        {title}
                                    </h3>
                                    <p className={styles.group__text}>{text}</p>
                                </header>
                                <div className={styles.group__items}>
                                    <GroupItem tool={featured} featured className={styles.featured} />
                                    {items
                                        .filter((tool) => tool !== featured)
                                        .map((tool) => (
                                            <GroupItem key={tool.id} tool={tool} />
                                        ))}
                                </div>
                            </section>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
