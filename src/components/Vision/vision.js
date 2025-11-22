import React from "react";

function VisionSection() {
    return (
        <section className="py-5 py-lg-6 bg-white" >
            <div className="container">
                <div className="row justify-content-between g-4">
                    {/* LEFT: main vision text */}
                    <div className="col-lg-5 text-start">
                        <p
                            className="text-uppercase fw-semibold mb-2"
                            style={{ color: "#ff6b3d", letterSpacing: "0.08em" }}
                        >
                            Our Vision & Mission
                        </p>

                        <h2 className="fw-bold mb-3" style={{ fontSize: "2.1rem" }}>
                            A clear vision for every
                            <br />
                            child&apos;s bright future.
                        </h2>

                        <p className="text-muted mb-3">
                            We believe that every child is unique and capable of achieving
                            greatness. Our vision is to create a joyful and engaging learning
                            environment where students are encouraged to think, explore and
                            grow as confident individuals.
                        </p>

                        <ul className="list-unstyled text-muted small mb-0">
                            <li className="mb-2">
                                ✅ Strong foundation in academics and life skills
                            </li>
                            <li className="mb-2">
                                ✅ Focus on values, discipline and character building
                            </li>
                            <li className="mb-2">
                                ✅ Equal importance to sports, arts and co-curricular activities
                            </li>
                        </ul>
                    </div>

                    {/* RIGHT: cards for Vision / Mission / Values */}
                    <div className="col-lg-6">
                        <div className="row g-3">

                            {/* Vision card */}
                            <div className="col-md-6">
                                <div className="h-100 border-0 rounded-4 shadow-sm p-3 p-md-4">
                                    <div className="d-flex align-items-start gap-3 text-start">

                                        {/* Circle Icon */}
                                        <div
                                            className="rounded-circle d-flex align-items-center justify-content-center"
                                            style={{
                                                width: "30px",
                                                height: "30px",
                                                // backgroundColor: "#e6f0ff",
                                            }}
                                        >
                                            <i className="fas fa-eye fs-4" style={{ color: "#1f6feb" }}></i>
                                        </div>

                                        <div>
                                            
                                            <h5 className="fw-semibold mb-2">Our Vision</h5>
                                            <p className="text-muted small mb-0">
                                                To nurture responsible, confident and compassionate citizens ready
                                                to face tomorrow’s challenges.
                                            </p>
                                        </div>

                                    </div>
                                </div>
                            </div>

                            {/* Mission card */}
                            <div className="col-md-6">
                                <div className="h-100 border-0 rounded-4 shadow-sm p-3 p-md-4">
                                    <div className="d-flex align-items-start gap-3 text-start">

                                        {/* Circle Icon */}
                                        <div
                                            className="rounded-circle d-flex align-items-center justify-content-center"
                                            style={{
                                               width: "30px",
                                                height: "30px",
                                                // backgroundColor: "#ffe9df",
                                            }}
                                        >
                                            <i className="fas fa-bullseye fs-4" style={{ color: "#ff6b3d" }}></i>
                                        </div>

                                        <div>
                                            <h5 className="fw-semibold mb-2">Our Mission</h5>
                                            <p className="text-muted small mb-0">
                                                To provide enriching education blending academics, values, creativity,
                                                and real-world learning.
                                            </p>
                                        </div>

                                    </div>
                                </div>
                            </div>

                            {/* Core values card */}
                            <div className="col-md-12">
                                <div className="h-100 border-0 rounded-4 shadow-sm p-3 p-md-4">
                                    <div className="d-flex align-items-start gap-3 text-start">

                                        {/* Circle Icon */}
                                        <div
                                            className="rounded-circle d-flex align-items-center justify-content-center"
                                            style={{
                                                width: "55px",
                                                height: "55px",
                                                backgroundColor: "#e7f7eb",
                                            }}
                                        >
                                            <i className="fas fa-heart fs-4" style={{ color: "#198754" }}></i>
                                        </div>

                                        <div>
                                            <h5 className="fw-semibold mb-2">Our Core Values</h5>
                                            <p className="text-muted small mb-1">We stand for:</p>
                                            <ul className="text-muted small mb-0 ps-3">
                                                <li>Respect & empathy for everyone</li>
                                                <li>Honesty, responsibility & discipline</li>
                                                <li>Curiosity, creativity & continuous growth</li>
                                            </ul>
                                        </div>

                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}

export default VisionSection;
