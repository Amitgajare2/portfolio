import React from 'react';
import "../assets/css/circle.css";
import { FaHtml5, FaCss3Alt, FaJsSquare, FaPython, FaReact, FaNode, FaBlogger  } from "react-icons/fa";
import { VscVscode } from "react-icons/vsc";
import { TbBrandCpp } from "react-icons/tb";
import { FaHashnode, FaGithub } from "react-icons/fa6";


const OrbitingCircles = () => {
    const outerIcons = [
        <FaHtml5 size={28} strokeWidth={1.5} className="icon html" />,
        <FaCss3Alt size={28} strokeWidth={1.5} className="icon css" />,
        <FaJsSquare size={28} strokeWidth={1.5} className="icon js" />,
        <FaReact size={28} strokeWidth={1.5} className="icon react" />,
        <FaNode size={28} strokeWidth={1.5} className="icon node" />,
        <FaPython size={28} strokeWidth={1.5} className="icon python" />,
        <TbBrandCpp size={28} strokeWidth={1.5} className="icon cpp" />,
    ];

    return (

        <div className="circle-box">

            <div className="orbit-container">

                {/* Orbit Paths */}
                <div className="orbit-path" />
                <div className="orbit-path inner-orbit-path" />

                {/* Inner Circle Group */}
                <div className="inner-orbit-group">
                    <div className="orbit-circle inner-circle" style={{ animationDelay: "0s" }}>
                        <FaHashnode size={24} strokeWidth={1.5} className="icon hash" />
                    </div>
                    <div className="orbit-circle inner-circle" style={{ animationDelay: "-1.5s" }}>
                        <FaGithub size={24} strokeWidth={1.5} className="icon git" />
                    </div>
                    <div className="orbit-circle inner-circle" style={{ animationDelay: "-3s" }}>
                        <VscVscode size={24} strokeWidth={1.5} className="icon vscode" />
                    </div>
                    <div className="orbit-circle inner-circle" style={{ animationDelay: "-5.2s" }}>
                        <FaBlogger size={24} strokeWidth={1.5} className="icon blog" />
                    </div>
                </div>

                {/* Outer Circles */}
                {outerIcons.map((icon, index) => (
                    <div
                        key={index}
                        className="orbit-circle outer-circle"
                        style={{
                            animationDelay: `${-index * 1.2}s`
                        }}
                    >
                        {icon}
                    </div>
                ))}

            </div>

        </div>

    );
};

export default OrbitingCircles;