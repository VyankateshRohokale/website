import React from "react";
import clsx from "clsx";
import styles from "./styles.module.scss";
import BentoCard from "./BentoCard";
import ToolRow from "./ToolRow";
import { tools } from "./tools";

// the three boxes that get the bento treatment (with preview images), everything else goes into the list
const featured = [
    ["nodeWot", "hero"],
    ["playground", "wide"],
    ["tdCode", "tall"],
];
const featuredIds = featured.map(([id]) => id);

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
                    {featured.map(([id, size]) => (
                        <BentoCard key={id} size={size} tool={tools.find((tool) => tool.id === id)} />
                    ))}
                </div>

                <h3 id="tools-more" className={styles.toolsSection__listTitle}>
                    More from Thingweb
                </h3>
                <ul className={styles.toolsSection__list} aria-labelledby="tools-more">
                    {tools
                        .filter(({ id }) => !featuredIds.includes(id))
                        .map((tool) => (
                            <ToolRow key={tool.id} tool={tool} />
                        ))}
                </ul>
            </div>
        </section>
    );
}
