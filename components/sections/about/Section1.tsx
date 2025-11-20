"use client";

import Link from "next/link";
import { useState } from "react";
import ModalVideo from "react-modal-video";
import "react-modal-video/css/modal-video.css";

export default function Section1() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            {/*application about section 1*/}
            <section className="application-about-section-1 position-relative pt-150 pb-120 overflow-hidden">
                <div className="container position-relative z-1">
                    <div className="row g-4 align-items-end">
                        <div className="col-lg-6 col-md-12">
                            <div className="top-content d-flex align-items-center gap-3">
                                <span className="line" />
                                <span className="btn-text text-primary fw-bold">Our Story</span>
                            </div>
                            <h2 className="text-dark mt-3 mb-7 text-anime-style-2">
                                Welcome to <span className="text-primary">ROI Grow Check</span> - Your Partner in Data-Driven Growth
                            </h2>
                            <ul className="list-unstyled d-flex flex-wrap mb-0">
                                <li className="d-flex align-items-center mb-3 gap-3 w-md-50 w-100" data-aos="fade-up" data-aos-delay={0}>
                                    <div className="position-relative">
                                        <div className="position-relative">
                                            <svg className="fill-primary position-absolute top-50 start-50 translate-middle" xmlns="http://www.w3.org/2000/svg" width={20} height={21} viewBox="0 0 20 21" fill="none">
                                                <path opacity="0.2" d="M17.0711 3.79231C15.1823 1.9036 12.6711 0.863403 10 0.863403C7.32887 0.863403 4.81762 1.9036 2.92891 3.79231C1.04016 5.68106 0 8.19231 0 10.8634C0 13.5345 1.04016 16.0457 2.92891 17.9345C4.81766 19.8232 7.32887 20.8634 10 20.8634C12.6711 20.8634 15.1823 19.8232 17.0711 17.9345C18.9598 16.0457 20 13.5345 20 10.8634C20 8.19231 18.9598 5.6811 17.0711 3.79231ZM10 19.6915C5.13215 19.6915 1.17188 15.7313 1.17188 10.8634C1.17188 5.99555 5.13215 2.03528 10 2.03528C14.8679 2.03528 18.8281 5.99555 18.8281 10.8634C18.8281 15.7313 14.8679 19.6915 10 19.6915Z" fill="#794AFF" />
                                            </svg>
                                            <svg className="fill-primary" xmlns="http://www.w3.org/2000/svg" width={10} height={8} viewBox="0 0 10 8" fill="none">
                                                <path d="M9.77752 0.654773C9.54873 0.426023 9.17771 0.426023 8.94893 0.654812L3.77475 5.82899L1.05104 3.10528C0.822246 2.87649 0.45123 2.87649 0.222402 3.10528C-0.00642578 3.33407 -0.00642578 3.70509 0.222402 3.93391L3.36041 7.07192C3.47482 7.18634 3.62478 7.24352 3.77471 7.24352C3.92463 7.24352 4.07463 7.1863 4.189 7.07192L9.77752 1.48341C10.0063 1.25462 10.0063 0.883601 9.77752 0.654773Z" fill="#794AFF" />
                                            </svg>
                                        </div>
                                    </div>
                                    <p className="mb-0">Data-Driven Insights</p>
                                </li>
                                <li className="d-flex align-items-center mb-3 gap-3 w-md-50 w-100" data-aos="fade-up" data-aos-delay={0}>
                                    <div className="position-relative">
                                        <div className="position-relative">
                                            <svg className="fill-primary position-absolute top-50 start-50 translate-middle" xmlns="http://www.w3.org/2000/svg" width={20} height={21} viewBox="0 0 20 21" fill="none">
                                                <path opacity="0.2" d="M17.0711 3.79231C15.1823 1.9036 12.6711 0.863403 10 0.863403C7.32887 0.863403 4.81762 1.9036 2.92891 3.79231C1.04016 5.68106 0 8.19231 0 10.8634C0 13.5345 1.04016 16.0457 2.92891 17.9345C4.81766 19.8232 7.32887 20.8634 10 20.8634C12.6711 20.8634 15.1823 19.8232 17.0711 17.9345C18.9598 16.0457 20 13.5345 20 10.8634C20 8.19231 18.9598 5.6811 17.0711 3.79231ZM10 19.6915C5.13215 19.6915 1.17188 15.7313 1.17188 10.8634C1.17188 5.99555 5.13215 2.03528 10 2.03528C14.8679 2.03528 18.8281 5.99555 18.8281 10.8634C18.8281 15.7313 14.8679 19.6915 10 19.6915Z" fill="#794AFF" />
                                            </svg>
                                            <svg className="fill-primary" xmlns="http://www.w3.org/2000/svg" width={10} height={8} viewBox="0 0 10 8" fill="none">
                                                <path d="M9.77752 0.654773C9.54873 0.426023 9.17771 0.426023 8.94893 0.654812L3.77475 5.82899L1.05104 3.10528C0.822246 2.87649 0.45123 2.87649 0.222402 3.10528C-0.00642578 3.33407 -0.00642578 3.70509 0.222402 3.93391L3.36041 7.07192C3.47482 7.18634 3.62478 7.24352 3.77471 7.24352C3.92463 7.24352 4.07463 7.1863 4.189 7.07192L9.77752 1.48341C10.0063 1.25462 10.0063 0.883601 9.77752 0.654773Z" fill="#794AFF" />
                                            </svg>
                                        </div>
                                    </div>
                                    <p className="mb-0">Actionable Strategies</p>
                                </li>
                                <li className="d-flex align-items-center mb-3 gap-3 w-md-50 w-100" data-aos="fade-up" data-aos-delay={200}>
                                    <div className="position-relative">
                                        <div className="position-relative">
                                            <svg className="fill-primary position-absolute top-50 start-50 translate-middle" xmlns="http://www.w3.org/2000/svg" width={20} height={21} viewBox="0 0 20 21" fill="none">
                                                <path opacity="0.2" d="M17.0711 3.79231C15.1823 1.9036 12.6711 0.863403 10 0.863403C7.32887 0.863403 4.81762 1.9036 2.92891 3.79231C1.04016 5.68106 0 8.19231 0 10.8634C0 13.5345 1.04016 16.0457 2.92891 17.9345C4.81766 19.8232 7.32887 20.8634 10 20.8634C12.6711 20.8634 15.1823 19.8232 17.0711 17.9345C18.9598 16.0457 20 13.5345 20 10.8634C20 8.19231 18.9598 5.6811 17.0711 3.79231ZM10 19.6915C5.13215 19.6915 1.17188 15.7313 1.17188 10.8634C1.17188 5.99555 5.13215 2.03528 10 2.03528C14.8679 2.03528 18.8281 5.99555 18.8281 10.8634C18.8281 15.7313 14.8679 19.6915 10 19.6915Z" fill="#794AFF" />
                                            </svg>
                                            <svg className="fill-primary" xmlns="http://www.w3.org/2000/svg" width={10} height={8} viewBox="0 0 10 8" fill="none">
                                                <path d="M9.77752 0.654773C9.54873 0.426023 9.17771 0.426023 8.94893 0.654812L3.77475 5.82899L1.05104 3.10528C0.822246 2.87649 0.45123 2.87649 0.222402 3.10528C-0.00642578 3.33407 -0.00642578 3.70509 0.222402 3.93391L3.36041 7.07192C3.47482 7.18634 3.62478 7.24352 3.77471 7.24352C3.92463 7.24352 4.07463 7.1863 4.189 7.07192L9.77752 1.48341C10.0063 1.25462 10.0063 0.883601 9.77752 0.654773Z" fill="#794AFF" />
                                            </svg>
                                        </div>
                                    </div>
                                    <p className="mb-0">User-Friendly Experience</p>
                                </li>
                                <li className="d-flex align-items-center mb-3 gap-3 w-md-50 w-100" data-aos="fade-up" data-aos-delay={200}>
                                    <div className="position-relative">
                                        <div className="position-relative">
                                            <svg className="fill-primary position-absolute top-50 start-50 translate-middle" xmlns="http://www.w3.org/2000/svg" width={20} height={21} viewBox="0 0 20 21" fill="none">
                                                <path opacity="0.2" d="M17.0711 3.79231C15.1823 1.9036 12.6711 0.863403 10 0.863403C7.32887 0.863403 4.81762 1.9036 2.92891 3.79231C1.04016 5.68106 0 8.19231 0 10.8634C0 13.5345 1.04016 16.0457 2.92891 17.9345C4.81766 19.8232 7.32887 20.8634 10 20.8634C12.6711 20.8634 15.1823 19.8232 17.0711 17.9345C18.9598 16.0457 20 13.5345 20 10.8634C20 8.19231 18.9598 5.6811 17.0711 3.79231ZM10 19.6915C5.13215 19.6915 1.17188 15.7313 1.17188 10.8634C1.17188 5.99555 5.13215 2.03528 10 2.03528C14.8679 2.03528 18.8281 5.99555 18.8281 10.8634C18.8281 15.7313 14.8679 19.6915 10 19.6915Z" fill="#794AFF" />
                                            </svg>
                                            <svg className="fill-primary" xmlns="http://www.w3.org/2000/svg" width={10} height={8} viewBox="0 0 10 8" fill="none">
                                                <path d="M9.77752 0.654773C9.54873 0.426023 9.17771 0.426023 8.94893 0.654812L3.77475 5.82899L1.05104 3.10528C0.822246 2.87649 0.45123 2.87649 0.222402 3.10528C-0.00642578 3.33407 -0.00642578 3.70509 0.222402 3.93391L3.36041 7.07192C3.47482 7.18634 3.62478 7.24352 3.77471 7.24352C3.92463 7.24352 4.07463 7.1863 4.189 7.07192L9.77752 1.48341C10.0063 1.25462 10.0063 0.883601 9.77752 0.654773Z" fill="#794AFF" />
                                            </svg>
                                        </div>
                                    </div>
                                    <p className="mb-0">Customer-Centricity</p>
                                </li>
                            </ul>
                        </div>
                        <div className="col-lg-6 wow img-custom-anim-left">
                            <p>
                                Founded by a team of seasoned professionals in finance, technology, and business strategy, <span className="text-primary">ROI Grow Check</span> was born out of the desire to make advanced ROI analytics accessible to all. Recognizing a gap in the market for a mobile solution that combines comprehensive data analysis with an intuitive user experience, our founders set out to create a platform that bridges this divide. Today, our app is trusted by businesses worldwide, offering clarity and confidence in every decision.
                            </p>
                            <div className="d-flex flex-wrap flex-lg-nowrap gap-3 align-items-center mt-4">
                                <div className="d-flex align-items-center">
                                    <div className="avatar-1 icon-shape rounded-circle overflow-hidden">
                                        <img src="assets/imgs/pages/application/page-about/author-1.png" alt="AstraX" />
                                    </div>
                                    <div className="avatar-2 icon-shape rounded-circle overflow-hidden">
                                        <img src="assets/imgs/pages/application/page-about/author-2.png" alt="AstraX" />
                                    </div>
                                </div>
                                <h5 className="fs-6">
                                    Trusted by <span className="text-primary">30,000+</span> happy users <br />
                                    are crafting with our product.
                                </h5>
                            </div>
                        </div>
                    </div>
                    <div className="row mt-80">
                        <div className="position-relative wow img-custom-anim-top">
                            <img className="rounded-4" src="assets/imgs/pages/application/page-about/img-1.png" alt="about" />
                            <Link
                                href="#"
                                className="play-btn popup-video  position-absolute top-50 start-50 translate-middle icon-shape icon-xl rounded-circle text-dark"
                                onClick={(e) => {
                                    e.preventDefault();
                                    setIsOpen(true);
                                }}
                            >
                                <i className="bi bi-play-fill" />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
            <ModalVideo channel="youtube" isOpen={isOpen} videoId="gXFATcwrO-U" onClose={() => setIsOpen(false)} />
        </>
    );
}
