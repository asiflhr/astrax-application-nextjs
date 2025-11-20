import Link from "next/link";

export default function Section1() {
    return (
        <>
            {/*application contact section 1*/}
            <section className="application-contact-section-1 position-relative py-120 overflow-hidden">
                <div className="container position-relative z-1">
                    <div className="row g-5 pb-100">
                        <div className="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay={0}>
                            <div>
                                <h6 className="pb-4 mb-4 fs-20 border-bottom text-anime-style-2">Head office</h6>
                                <p className="text-anime-style-2">The support team is always available 24/7</p>
                                <div className="d-flex flex-column gap-3">
                                    <Link href="#" className="d-flex align-items-center gap-2" data-aos="fade-up" data-aos-delay={0}>
                                        <img src="assets/imgs/pages/application/icons/icon-1.png" alt="AstraX" />
                                        <span className="text-decoration-underline">Chat via Whatsapp</span>
                                    </Link>
                                    <Link href="#" className="d-flex align-items-center gap-2" data-aos="fade-up" data-aos-delay={200}>
                                        <img src="assets/imgs/pages/application/icons/icon-2.png" alt="AstraX" />
                                        <span className="text-decoration-underline">Chat via Viber</span>
                                    </Link>
                                    <Link href="#" className="d-flex align-items-center gap-2" data-aos="fade-up" data-aos-delay={400}>
                                        <img src="assets/imgs/pages/application/icons/icon-1.png" alt="AstraX" />
                                        <span className="text-decoration-underline">Chat via Messager</span>
                                    </Link>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay={200}>
                            <div>
                                <h6 className="pb-4 mb-4 fs-20 border-bottom text-anime-style-2">Send us an email</h6>
                                <p className="text-anime-style-2">Our team will respond promptly to your inquiries</p>
                                <div className="d-flex flex-column gap-3">
                                    <Link href="#" className="d-flex align-items-center gap-2" data-aos="fade-up" data-aos-delay={0}>
                                        <img src="assets/imgs/pages/application/icons/icon-4.svg" alt="AstraX" />
                                        <span className="text-decoration-underline">support@astrax.com</span>
                                    </Link>
                                    <Link href="#" className="d-flex align-items-center gap-2" data-aos="fade-up" data-aos-delay={200}>
                                        <img src="assets/imgs/pages/application/icons/icon-4.svg" alt="AstraX" />
                                        <span className="text-decoration-underline">sale@astrax.com</span>
                                    </Link>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay={400}>
                            <div>
                                <h6 className="pb-4 mb-4 fs-20 border-bottom text-anime-style-2">For more inquiry</h6>
                                <p className="text-anime-style-2">Reach out for immediate assistance</p>
                                <div className="d-flex flex-column gap-3">
                                    <Link href="#" className="d-flex align-items-center gap-2" data-aos="fade-up" data-aos-delay={0}>
                                        <img src="assets/imgs/pages/application/icons/icon-5.svg" alt="AstraX" />
                                        <span className="text-decoration-underline">+1 (234) 567 890 00</span>
                                    </Link>
                                    <Link href="#" className="d-flex align-items-center gap-2" data-aos="fade-up" data-aos-delay={200}>
                                        <img src="assets/imgs/pages/application/icons/icon-5.svg" alt="AstraX" />
                                        <span className="text-decoration-underline">+1 (234) 567 890 00</span>
                                    </Link>
                                    <Link href="#" className="d-flex align-items-center gap-2" data-aos="fade-up" data-aos-delay={400}>
                                        <img src="assets/imgs/pages/application/icons/icon-5.svg" alt="AstraX" />
                                        <span className="text-decoration-underline">+1 (234) 567 890 00</span>
                                    </Link>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay={600}>
                            <div>
                                <h6 className="pb-4 mb-4 fs-20 border-bottom text-anime-style-2">Our Office</h6>
                                <p className="text-anime-style-2">Visit us and meet our team</p>
                                <div className="d-flex flex-column gap-3">
                                    <Link href="#" className="d-flex align-items-center gap-2" data-aos="fade-up" data-aos-delay={0}>
                                        <img src="assets/imgs/pages/application/icons/icon-6.svg" alt="AstraX" />
                                        <span className="text-decoration-underline">0811 Erdman Prairie, Joaville CA</span>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="position-relative">
                    <img className="wow img-custom-anim-right z-0" src="assets/imgs/pages/application/page-features/img-2.png" alt="AstraX" />
                    <div className="container position-relative z-1" data-aos="fade-up">
                        <div className="row">
                            <div className="col-lg-6 form-group-item mx-auto pt-lg-0 pt-8">
                                <form action="#" className="form-group d-flex flex-column gap-3 p-md-5 p-4 h-100 rounded-4">
                                    <div className="row">
                                        <h6>Have a project in mind?</h6>
                                        <div className="col-md-6">
                                            <label htmlFor="username" className="fw-semibold text-primary-2 mb-2 mt-3">
                                                Your Name
                                            </label>
                                            <input type="text" id="username" className="form-control p-3 rounded-4" placeholder="First Name*" aria-label="username" />
                                            <label htmlFor="phone" className=" fw-semibold mb-2 mt-4">
                                                Phone Number
                                            </label>
                                            <input type="text" id="phone" className="form-control p-3 rounded-4" placeholder="Enter Phone Number" aria-label="phone" />
                                        </div>
                                        <div className="col-md-6">
                                            <label htmlFor="email" className="fw-semibold text-primary-2 mb-2 mt-3">
                                                Your Email
                                            </label>
                                            <input type="text" id="email" className="form-control p-3 rounded-4" placeholder="Enter Your Email" aria-label="email" />
                                            <label htmlFor="company" className=" fw-semibold mb-2 mt-4">
                                                Your Company
                                            </label>
                                            <input type="text" id="company" className="form-control p-3 rounded-4" placeholder="Enter Your Company" aria-label="company" />
                                        </div>
                                    </div>
                                    <div className="col-12">
                                        <label htmlFor="message" className="fw-semibold text-primary-2 mb-2 mt-4">
                                            Describe Message
                                        </label>
                                        <textarea className="form-control p-3 rounded-4" id="message" placeholder="Leave A Message" aria-label="message" defaultValue={""} />
                                    </div>
                                    <div className="d-flex gap-3 flex-wrap justify-content-between col-12 mt-3">
                                        <div className="note d-flex align-items-center gap-2">
                                            <input type="checkbox" className="form-check-input me-2 rounded-1" id="exampleCheck1" />
                                            <label htmlFor="exampleCheck1" className="fs-7 text-opacity-75 mb-0">
                                                I agree to&nbsp;Terms &amp; Condition
                                            </label>
                                        </div>
                                        <div className=" d-inline-block">
                                            <button className="btn btn-linear-3 bg-primary" type="submit" aria-label="submit">
                                                <span className="text-white">Submit</span>
                                                <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 16 16" fill="none">
                                                    <path d="M15.8167 7.55759C15.8165 7.5574 15.8163 7.55719 15.8161 7.557L12.5504 4.307C12.3057 4.06353 11.91 4.06444 11.6665 4.30912C11.423 4.55378 11.4239 4.9495 11.6686 5.193L13.8612 7.375H0.625C0.279813 7.375 0 7.65481 0 8C0 8.34519 0.279813 8.625 0.625 8.625H13.8612L11.6686 10.807C11.4239 11.0505 11.423 11.4462 11.6665 11.6909C11.91 11.9356 12.3058 11.9364 12.5504 11.693L15.8162 8.443C15.8163 8.44281 15.8165 8.44259 15.8167 8.4424C16.0615 8.19809 16.0607 7.80109 15.8167 7.55759Z" fill="white" />
                                                </svg>
                                            </button>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
