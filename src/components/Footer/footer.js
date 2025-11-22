import React from "react";
import "./footer.css";

function Footer() {
    return (
        <footer className="footer-section mt-5 pt-5 pb-3">
            <div className="container">
                <div className="row gy-4">

                    {/* Column 1: Logo + About */}
                    <div className="col-lg-4 col-md-6 text-start">
                        <h4 className="fw-bold mb-3 text-success">Bright Future School</h4>
                        <p className="text-muted small">
                            A place where learning is joyful and every child discovers confidence,
                            discipline, and passion for a brighter tomorrow.
                        </p>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div className="col-lg-2 col-md-6 text-start">
                        <h6 className="fw-semibold mb-3 text-dark">Quick Links</h6>
                        <ul className="list-unstyled footer-links">
                            <li><a href="/">Home</a></li>
                            <li><a href="/about-us">About Us</a></li>
                            <li><a href="/contact">Contact</a></li>
                            <li><a href="/admissions">Admissions</a></li>
                        </ul>
                    </div>

                    {/* Column 3: Academics */}
                    <div className="col-lg-3 col-md-6 text-start">
                        <h6 className="fw-semibold mb-3 text-dark">Academics</h6>
                        <ul className="list-unstyled footer-links">
                            <li><a href="#">Curriculum</a></li>
                            <li><a href="#">Facilities</a></li>
                            <li><a href="#">Activities</a></li>
                            <li><a href="#">Gallery</a></li>
                        </ul>
                    </div>

                    {/* Column 4: Mini Photo Gallery */}
                    <div className="col-lg-3 col-md-6 text-start">
                        <h6 className="fw-semibold mb-3 text-dark">Campus Glimpse</h6>
                        <div className="d-flex flex-wrap gap-2">

                            {/* Replace images with your own */}
                            <img src="/assets/4.png" className="footer-img" alt="Gallery" />
                            <img src="/assets/2.png" className="footer-img" alt="Gallery" />
                            <img src="/assets/3.png" className="footer-img" alt="Gallery" />
                            <img src="/assets/4.png" className="footer-img" alt="Gallery" />
                            <img src="/assets/school-img.png" className="footer-img" alt="Gallery" />
                            <img src="/assets/3.png" className="footer-img" alt="Gallery" />

                        </div>
                    </div>
                </div>

                {/* Divider */}
                <hr className="mt-4" />

                {/* Social icons row */}
                <div className="d-flex justify-content-center gap-3 mb-3 footer-social">
                    <a href="#" className="social-link">
                        <i className="fab fa-facebook-f"></i>
                    </a>
                    <a href="#" className="social-link">
                        <i className="fab fa-instagram"></i>
                    </a>
                    <a href="#" className="social-link">
                        <i className="fab fa-linkedin-in"></i>
                    </a>
                    <a href="#" className="social-link">
                        <i className="fab fa-youtube"></i>
                    </a>
                </div>


                {/* Copyright */}
                <div className="text-center text-muted small">
                    © {new Date().getFullYear()} Bright Future School — All Rights Reserved.
                </div>
            </div>
        </footer>
    );
}

export default Footer;
