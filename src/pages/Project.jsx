import React, { useState } from "react";
import "../assets/css/Project.css";
import Projects from "../Projects.json";

export default function Project() {
    const [hovered, setHovered] = useState(null);
    const [showAll, setShowAll] = useState(false);

    const visible = showAll ? Projects : Projects.slice(0, 3);

    return (
        <div className="project-section" id="work">
            <div className="project-header">
                <span className="project-label">Selected Work</span>
            </div>

            <div className="project-list">
                {visible.map((item, index) => (
                    <a
                        key={item.id}
                        href={item.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`project-row ${hovered === index ? "active" : ""}`}
                        onMouseEnter={() => setHovered(index)}
                        onMouseLeave={() => setHovered(null)}
                    >
                        <span className="project-index">
                            {String(index + 1).padStart(2, "0")}
                        </span>

                        <div className="project-info">
                            <span className="project-name">{item.name}</span>
                            <span className="project-dis">{item.dis}</span>
                        </div>

                        <div className="project-thumb">
                            <img src={item.emoji} alt={item.name} />
                        </div>

                        <div className="project-links">
                            <a
                                href={item.demo}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                            >
                                Demo ↗
                            </a>
                            <a
                                href={item.code}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                            >
                                Code ↗
                            </a>
                        </div>
                    </a>
                ))}
            </div>

            {!showAll && (
                <button className="show-more-btn" onClick={() => setShowAll(true)}>
                    See more ({Projects.length - 3})
                </button>
            )}
        </div>
    );
}
