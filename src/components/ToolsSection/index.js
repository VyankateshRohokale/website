import React from "react";
import clsx from "clsx";
import styles from "./styles.module.scss";
import BentoCard from "./BentoCard";
import { tools } from "./tools";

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
                    {layout.map(([id, size]) => (
                        <BentoCard key={id} size={size} tool={tools.find((tool) => tool.id === id)} />
                    ))}
                </div>
            </div>
        </section>
    );
}
