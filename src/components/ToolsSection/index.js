import React, { useState } from "react";
import clsx from "clsx";
import styles from "./styles.module.scss";
import BentoCard from "./BentoCard";
import { tools, kinds } from "./tools";

// size of each box in the bento grid, in reading order
const layout = [
    ["nodeWot", "hero"],
    ["wotpy", "medium"],
    ["tdCode", "tall"],
    ["kotlinWot", "medium"],
    ["playground", "wide"],
    ["dartWot", "medium"],
    ["wam", "small"],
    ["domusTdd", "small"],
    ["uiWot", "small"],
    ["tdTools", "small"],
    ["nodeRed", "small"],
];

const filters = [{ kind: "all", title: "All" }, ...kinds];

export default function ToolsSection() {
    const [filter, setFilter] = useState("all");
    const isFiltered = filter !== "all";
    const visible = tools.filter((tool) => !isFiltered || tool.kind === filter).length;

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

                <div className={styles.filter} role="group" aria-label="Filter tools by type">
                    {filters.map(({ kind, title }) => {
                        const count = kind === "all" ? tools.length : tools.filter((tool) => tool.kind === kind).length;
                        return (
                            <button
                                key={kind}
                                type="button"
                                className={clsx(styles.filter__btn, filter === kind && styles["filter__btn--active"])}
                                aria-pressed={filter === kind}
                                onClick={() => setFilter(kind)}
                            >
                                {title}
                                <span className={styles.filter__count}>{count}</span>
                            </button>
                        );
                    })}
                </div>
                <p className={styles.srOnly} role="status">
                    Showing {visible} tools
                </p>

                <div
                    className={clsx(styles.toolsSection__tools, isFiltered && styles["toolsSection__tools--filtered"])}
                >
                    {layout.map(([id, size]) => {
                        const tool = tools.find((item) => item.id === id);
                        return (
                            <BentoCard key={id} size={size} tool={tool} hidden={isFiltered && tool.kind !== filter} />
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
