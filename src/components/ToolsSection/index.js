import React, { useRef } from "react";
import clsx from "clsx";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronLeft, faChevronRight } from "@fortawesome/free-solid-svg-icons";
import styles from "./styles.module.scss";
import BentoCard from "./BentoCard";
import StripCard from "./StripCard";
import { tools } from "./tools";

// two-row bento with varied sizes
const featured = [
    ["nodeWot", "hero"],
    ["playground", "wide"],
    ["tdCode", "medium"],
    ["wotpy", "medium"],
];
const featuredIds = featured.map(([id]) => id);

export default function ToolsSection() {
    const strip = useRef(null);

    const scrollStrip = (direction) => {
        const el = strip.current;
        if (el) {
            el.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: "smooth" });
        }
    };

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

                <div className={styles.more}>
                    <div className={styles.more__header}>
                        <h3 id="tools-more" className={styles.more__title}>
                            More repositories
                        </h3>
                        <div className={styles.more__arrows}>
                            <button type="button" aria-label="Scroll repositories left" onClick={() => scrollStrip(-1)}>
                                <FontAwesomeIcon icon={faChevronLeft} />
                            </button>
                            <button type="button" aria-label="Scroll repositories right" onClick={() => scrollStrip(1)}>
                                <FontAwesomeIcon icon={faChevronRight} />
                            </button>
                        </div>
                    </div>
                    {/* scrollable region: focusable so keyboard users can scroll it with the arrow keys */}
                    <ul className={styles.strip} ref={strip} tabIndex={0} aria-labelledby="tools-more">
                        {tools
                            .filter(({ id }) => !featuredIds.includes(id))
                            .map((tool) => (
                                <StripCard key={tool.id} tool={tool} />
                            ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}
