import React from "react";
import VinylRecord from "./VinylRecord";
import profilePic from "../assets/profile_pic.png";
import SkillsContext from "./contexts/SkillsContext";
import ExperienceContext from "./contexts/ExperienceContext";
import ProjectsContext from "./contexts/ProjectsContext";
import { useState } from "react";
import { useEffect } from "react";


const MainContainer = ({ width = "80%", height = "80%", children }) => {
    const [index, setIndex] = useState(0);
    const total = 5;
    
    const next = () => {
         if (index < total - 1) {
    setIndex(index + 1);
  }
    };

    const prev = () => {
        if (index > 0) {
    setIndex(index - 1);
  }
    };

useEffect(() => {
  const handleKey = (e) => {
    if (e.key === "ArrowRight") {
      next();
    }

    if (e.key === "ArrowLeft") {
      prev();
    }
  };

  window.addEventListener("keydown", handleKey);

  return () => {
    window.removeEventListener("keydown", handleKey);
  };
}, [index]);
    

    return (
        <div
            className="main-wrapper"
            style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
            }}
        >

            { index > 0 && (<button
                onClick={prev}
                onMouseEnter={(e) => e.currentTarget.style.background = "rgba(255,255,255,0.2)"}
                onMouseLeave={(e) => e.currentTarget.style.background = "rgba(255,255,255,0.08)"}
                style={{
                    position: "absolute",
                    left: "clamp(10px, 2vw, 30px)",
                    top: "50%",
                    transform: "translateY(-50%)",

                    fontSize: "clamp(22px, 3vw, 40px)",

                    padding: "clamp(6px, 1vw, 14px)",

                    background: "rgba(255,255,255,0.08)",
                    border: "1px solid rgba(255,255,255,0.2)",
                    borderRadius: "50%",

                    color: "white",
                    cursor: "pointer",

                    backdropFilter: "blur(6px)",

                    zIndex: 10,
                    transition: "0.2s ease"
                }}
            >
                ‹
            </button>) }




            <div
                className="main-container"
                style={{
                    width: width,
                    height: height,
                    background: "rgba(5, 5, 10, 0.1)",
                    backdropFilter: "blur(10px)",
                    borderRadius: "20px",
                    padding: "20px",
                    boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
                    display: "flex",
                    flexDirection: "column"
                }}
            >

                {/* header section -- My name at the top -- later on will add typing animation cool*/}
                <div
                    style={{
                        height: "12%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "28px",
                        fontWeight: "bold",
                        color: "white"
                    }}
                >
                    Chirag Raghuwanshi
                </div>

                {/* this replaces children and its the Content */}

                <div
                    className="main-grid"
                    style={{
                        flex: 1,
                        display: "grid",
                        gridTemplateColumns: "35% 65%",
                        gap: "20px",
                        minHeight: 0,
                    }}
                >

                    {/* This below is the left panel */}
                    <div
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "center",
                            color: "white",
                        }}
                    >

                        <img
                            src={profilePic}
                            alt="profile"
                            className="profile-pic"
                        />
                        <VinylRecord />
                    </div>

                    {/* This below is the right panel */}
                    <div
                        className="right-panel"
                        style={{
                            position: "relative",
                            height: "100%",
                            minHeight: 0,
                            overflowY: "auto",
                            overflowX: "hidden",
                            color: "white"
                        }}
                    >
                        {/* right panel context ends */}
                        <div
                            style={{
                                width: "100%",
                                overflow: "hidden",
                            }}
                        >
                            <div
                                style={{
                                    display: "flex",
                                    transform: `translateX(-${index * 100}%)`,
                                    transition: "transform 0.5s ease",
                                }}
                            >
                                <div style={{ minWidth: "100%" }}><SkillsContext /></div>
                                <div style={{ minWidth: "100%" }}><ExperienceContext /></div>
                                <div style={{ minWidth: "100%" }}><ProjectsContext /></div>
                                {/* <div style={{ minWidth: "100%" }}><ResumeContext /></div>
                                <div style={{ minWidth: "100%" }}><AboutContext /></div> */}
                            </div>
                        </div>
                        {/* right panel context ends */}

                    </div>

                </div>



                {/* {children} */}
            </div>


            { index < total-1 && (<button
                onClick={next}
                onMouseEnter={(e) => e.currentTarget.style.background = "rgba(255,255,255,0.2)"}
                onMouseLeave={(e) => e.currentTarget.style.background = "rgba(255,255,255,0.08)"}
                style={{
                    position: "absolute",
                    right: "clamp(10px, 2vw, 30px)",
                    top: "50%",
                    transform: "translateY(-50%)",

                    fontSize: "clamp(22px, 3vw, 40px)",

                    padding: "clamp(6px, 1vw, 14px)",

                    background: "rgba(255,255,255,0.08)",
                    border: "1px solid rgba(255,255,255,0.2)",
                    borderRadius: "50%",

                    color: "white",
                    cursor: "pointer",

                    backdropFilter: "blur(6px)",

                    zIndex: 10,
                    transition: "0.2s ease"
                }}
            >
                ›
            </button>) }


        </div>
    );
};

export default MainContainer;