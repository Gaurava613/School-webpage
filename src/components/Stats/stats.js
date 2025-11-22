// src/components/Stats/StatsSection.jsx
import React from "react";
import "./stats.css";

function StatsSection() {
  return (
    <section className="py-5 " style={{backgroundColor:"#ebfdedff"}}>
      <div className="container">
        {/* Section heading */}
        <div className="text-center mb-4 mb-lg-5">
          <p className="text-uppercase fw-semibold small text-accent mb-1">
            Our Numbers
          </p>
          <h2 className="fw-bold display-6 mb-2 text-dark">
            Strong Foundations, Growing Every Year
          </h2>
          <p className="text-muted mb-0">
            A quick look at the milestones we’ve achieved together with our students and staff.
          </p>
        </div>

        {/* Stats row */}
        <div className="row gy-4 justify-content-center">
          {/* Students */}
          <div className="col-6 col-md-4 col-lg-2">
            <div className="stat-box text-center">
              <div className="stat-icon-circle mb-3 bg-primary-soft">
                <span className="stat-icon">👨‍🎓</span>
              </div>
              <h3 className="stat-number">1200+</h3>
              <p className="stat-label">Students</p>
            </div>
          </div>

          {/* Schools / Classrooms */}
          <div className="col-6 col-md-4 col-lg-2">
            <div className="stat-box text-center">
              <div className="stat-icon-circle mb-3 bg-orange-soft">
                <span className="stat-icon">🏫</span>
              </div>
              <h3 className="stat-number">15+</h3>
              <p className="stat-label">Classrooms</p>
            </div>
          </div>

          {/* Colleges / Programs */}
          <div className="col-6 col-md-4 col-lg-2">
            <div className="stat-box text-center">
              <div className="stat-icon-circle mb-3 bg-purple-soft">
                <span className="stat-icon">📚</span>
              </div>
              <h3 className="stat-number">5+</h3>
              <p className="stat-label">Programs</p>
            </div>
          </div>

          {/* Staff */}
          <div className="col-6 col-md-4 col-lg-2">
            <div className="stat-box text-center">
              <div className="stat-icon-circle mb-3 bg-green-soft">
                <span className="stat-icon">👩‍🏫</span>
              </div>
              <h3 className="stat-number">40+</h3>
              <p className="stat-label">Teachers & Staff</p>
            </div>
          </div>

          {/* Awards */}
          <div className="col-6 col-md-4 col-lg-2">
            <div className="stat-box text-center">
              <div className="stat-icon-circle mb-3 bg-gold-soft">
                <span className="stat-icon">🏆</span>
              </div>
              <h3 className="stat-number">12+</h3>
              <p className="stat-label">Awards & Recognitions</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default StatsSection;
