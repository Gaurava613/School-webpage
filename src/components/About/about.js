// src/components/AboutHero/AboutHero.jsx
import React from "react";

function AboutHero() {
  return (
<section className="py-5 py-lg-6" style={{backgroundColor:"#ebfdedff"}}>
      <div className="container" >
        <div className="row g-5 align-items-center">

          {/* LEFT IMAGES */}
          <div className="col-lg-6">
            <div className="row g-3">
              <div className="col-12">
                <img
                  src="/assets/2.png"
                  alt="School campus"
                  className="img-fluid rounded-4 shadow-sm w-100"
                  style={{ objectFit: "cover", maxHeight: "340px" }}
                />
              </div>

              <div className="col-6">
                <img
                  src="/assets/3.png"
                  alt="Students learning"
                  className="img-fluid rounded-4 shadow-sm w-100"
                  style={{ objectFit: "cover", minHeight: "180px" }}
                />
              </div>

              <div className="col-6">
                <img
                  src="/assets/4.png"
                  alt="School activities"
                  className="img-fluid rounded-4 shadow-sm w-100"
                  style={{ objectFit: "cover", minHeight: "180px" }}
                />
              </div>
            </div>
          </div>

          {/* RIGHT CONTENT */}
          {/* RIGHT CONTENT */}
          <div className="col-lg-6 text-start">
            <p className="text-uppercase fw-semibold mb-1" style={{ color: "#ff6b3d" }}>
              About Our School
            </p>

            <h2 className="display-5 fw-bold mb-3">
              Inspiring Minds,
              <br />
              Shaping the Future.
            </h2>

            <p className="text-muted mb-4">
              Bright Future School is committed to providing high-quality education
              through academic excellence, moral values, creativity, and practical
              learning...
            </p>


            {/* Feature 1 */}
            <div className="d-flex align-items-start gap-3 mb-3">
              <div
                className="rounded-circle d-inline-flex align-items-center justify-content-center flex-shrink-0"
                style={{
                  width: "52px",
                  height: "52px",
                  backgroundColor: "#dff1ffff",
                }}
              >
                <span className="fs-4" style={{ color: "#ff6b3d" }}>🛡️</span>
              </div>
              <div>
                <h5 className="mb-1 fw-semibold">Safe & Caring Environment</h5>
                <p className="mb-0 text-muted small">
                  We maintain a secure campus and emphasize emotional well-being,
                  discipline, and respect.
                </p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="d-flex align-items-start gap-3 mb-4">
              <div
                className="rounded-circle d-inline-flex align-items-center justify-content-center flex-shrink-0"
                style={{
                  width: "52px",
                  height: "52px",
                  backgroundColor: "#dff1ffff",
                }}
              >
                <span className="fs-4" style={{ color: "#ff6b3d" }}>🎓</span>
              </div>
              <div>
                <h5 className="mb-1 fw-semibold">Experienced & Dedicated Faculty</h5>
                <p className="mb-0 text-muted small">
                  Our teachers focus on conceptual learning, communication skills,
                  and overall personality development.
                </p>
              </div>
            </div>

            <button className="btn btn-success btn-lg px-4">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutHero;
