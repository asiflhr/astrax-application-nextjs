import Link from "next/link";

export default function Section1() {
    return (
        <>
            {/*application pricing section 1*/}
            <section className="application-pricing-section-1 position-relative pt-120 overflow-hidden">
                <div className="container position-relative z-1">
                    <h2 className="text-dark wow img-custom-anim-top text-center">
                        Clear and Transparent <br />
                        Pricing with <span className="text-primary">No Hidden Fees</span>
                    </h2>
                    <p className="text-center text-anime-style-1">Know exactly what you’re paying for with straightforward and honest pricing.</p>
                    <div className="row justify-content-center align-items-center mt-80">
                        <div className="col-lg-3 col-md-12 px-lg-0 mb-lg-0 mb-4 " data-aos="fade-up" data-aos-delay={400}>
                            <div className="p-6 bg-white position-relative border rounded-4 z-1 rounded-end-lg-0">
                                <h6>Trial Plan</h6>
                                <p className="fs-7">Protect for testing</p>
                                <h3 className="text-primary mt-3 mb-0">Free</h3>
                                <p className="fs-8">30 days trial</p>
                                <Link href="#" className="btn btn-outline-secondary hover-up w-100 d-flex justify-content-between my-5">
                                    Get Started
                                    <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none">
                                        <path className="fill-dark" d="M17.4177 5.41797L16.3487 6.48705L21.1059 11.2443H0V12.7562H21.1059L16.3487 17.5134L17.4177 18.5825L24 12.0002L17.4177 5.41797Z" fill="#111827" />
                                    </svg>
                                </Link>
                                <ul className="list-unstyled mb-0">
                                    <li className="d-flex align-items-center mb-4">
                                        <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 16 16" fill="none">
                                            <path fillRule="evenodd" clipRule="evenodd" d="M8.00395 1.00391C11.8693 1.00391 15.004 4.13861 15.004 8.00395C15.004 11.8693 11.8693 15.004 8.00395 15.004C4.13861 15.004 1.00391 11.8693 1.00391 8.00395C1.00391 4.13861 4.13861 1.00391 8.00395 1.00391ZM6.5503 10.2776L4.83652 8.56242C4.54455 8.27027 4.54449 7.79387 4.83652 7.50179C5.12861 7.20976 5.60713 7.21159 5.8971 7.50179L7.1053 8.71094L10.1109 5.70533C10.403 5.41324 10.8795 5.41324 11.1715 5.70533C11.4636 5.99736 11.4632 6.47423 11.1715 6.76591L7.63473 10.3027C7.34306 10.5943 6.86619 10.5947 6.57416 10.3027C6.56595 10.2945 6.55804 10.2861 6.5503 10.2776Z" fill="#794AFF" />
                                        </svg>
                                        <h6 className="fs-6 mb-0 ms-2">Single Team Member</h6>
                                    </li>
                                    <li className="d-flex align-items-center mb-4">
                                        <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 16 16" fill="none">
                                            <path fillRule="evenodd" clipRule="evenodd" d="M8.00395 1.00391C11.8693 1.00391 15.004 4.13861 15.004 8.00395C15.004 11.8693 11.8693 15.004 8.00395 15.004C4.13861 15.004 1.00391 11.8693 1.00391 8.00395C1.00391 4.13861 4.13861 1.00391 8.00395 1.00391ZM6.5503 10.2776L4.83652 8.56242C4.54455 8.27027 4.54449 7.79387 4.83652 7.50179C5.12861 7.20976 5.60713 7.21159 5.8971 7.50179L7.1053 8.71094L10.1109 5.70533C10.403 5.41324 10.8795 5.41324 11.1715 5.70533C11.4636 5.99736 11.4632 6.47423 11.1715 6.76591L7.63473 10.3027C7.34306 10.5943 6.86619 10.5947 6.57416 10.3027C6.56595 10.2945 6.55804 10.2861 6.5503 10.2776Z" fill="#794AFF" />
                                        </svg>
                                        <h6 className="fs-6 mb-0 ms-2">Over 1200 UI Blocks</h6>
                                    </li>
                                    <li className="d-flex align-items-center mb-4">
                                        <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 16 16" fill="none">
                                            <path fillRule="evenodd" clipRule="evenodd" d="M8.00395 1.00391C11.8693 1.00391 15.004 4.13861 15.004 8.00395C15.004 11.8693 11.8693 15.004 8.00395 15.004C4.13861 15.004 1.00391 11.8693 1.00391 8.00395C1.00391 4.13861 4.13861 1.00391 8.00395 1.00391ZM6.5503 10.2776L4.83652 8.56242C4.54455 8.27027 4.54449 7.79387 4.83652 7.50179C5.12861 7.20976 5.60713 7.21159 5.8971 7.50179L7.1053 8.71094L10.1109 5.70533C10.403 5.41324 10.8795 5.41324 11.1715 5.70533C11.4636 5.99736 11.4632 6.47423 11.1715 6.76591L7.63473 10.3027C7.34306 10.5943 6.86619 10.5947 6.57416 10.3027C6.56595 10.2945 6.55804 10.2861 6.5503 10.2776Z" fill="#794AFF" />
                                        </svg>
                                        <h6 className="fs-6 mb-0 ms-2">10 GB of Cloud Storage</h6>
                                    </li>
                                    <li className="d-flex align-items-center mb-4">
                                        <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 16 16" fill="none">
                                            <path fillRule="evenodd" clipRule="evenodd" d="M8.00395 1.00391C11.8693 1.00391 15.004 4.13861 15.004 8.00395C15.004 11.8693 11.8693 15.004 8.00395 15.004C4.13861 15.004 1.00391 11.8693 1.00391 8.00395C1.00391 4.13861 4.13861 1.00391 8.00395 1.00391ZM6.5503 10.2776L4.83652 8.56242C4.54455 8.27027 4.54449 7.79387 4.83652 7.50179C5.12861 7.20976 5.60713 7.21159 5.8971 7.50179L7.1053 8.71094L10.1109 5.70533C10.403 5.41324 10.8795 5.41324 11.1715 5.70533C11.4636 5.99736 11.4632 6.47423 11.1715 6.76591L7.63473 10.3027C7.34306 10.5943 6.86619 10.5947 6.57416 10.3027C6.56595 10.2945 6.55804 10.2861 6.5503 10.2776Z" fill="#A8A8A8" />
                                        </svg>
                                        <h6 className="fs-6 mb-0 ms-2 text-400">Personal Email Account</h6>
                                    </li>
                                    <li className="d-flex align-items-center">
                                        <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 16 16" fill="none">
                                            <path fillRule="evenodd" clipRule="evenodd" d="M8.00395 1.00391C11.8693 1.00391 15.004 4.13861 15.004 8.00395C15.004 11.8693 11.8693 15.004 8.00395 15.004C4.13861 15.004 1.00391 11.8693 1.00391 8.00395C1.00391 4.13861 4.13861 1.00391 8.00395 1.00391ZM6.5503 10.2776L4.83652 8.56242C4.54455 8.27027 4.54449 7.79387 4.83652 7.50179C5.12861 7.20976 5.60713 7.21159 5.8971 7.50179L7.1053 8.71094L10.1109 5.70533C10.403 5.41324 10.8795 5.41324 11.1715 5.70533C11.4636 5.99736 11.4632 6.47423 11.1715 6.76591L7.63473 10.3027C7.34306 10.5943 6.86619 10.5947 6.57416 10.3027C6.56595 10.2945 6.55804 10.2861 6.5503 10.2776Z" fill="#A8A8A8" />
                                        </svg>
                                        <h6 className="fs-6 mb-0 ms-2 text-400">Priority Support</h6>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-12 mb-lg-0 mb-4 px-lg-0" data-aos="fade-up" data-aos-delay={0}>
                            <div className="p-8 bg-primary position-relative rounded-5 z-1 border-start-lg-0 overflow-hidden">
                                <div className="position-absolute top-0 end-0 z-0">
                                    <svg xmlns="http://www.w3.org/2000/svg" width={312} height={299} viewBox="0 0 312 299" fill="none">
                                        <g filter="url(#filter0_f_2125_28007)">
                                            <circle cx={269} cy={30} r={69} fill="#FAAC38" />
                                        </g>
                                        <defs>
                                            <filter id="filter0_f_2125_28007" x={0} y={-239} width={538} height={538} filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                                                <feFlood floodOpacity={0} result="BackgroundImageFix" />
                                                <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                                                <feGaussianBlur stdDeviation={100} result="effect1_foregroundBlur_2125_28007" />
                                            </filter>
                                        </defs>
                                    </svg>
                                </div>
                                <div className="position-relative z-1">
                                    <h6 className="text-white">Standard</h6>
                                    <p className="fs-7 text-white">Great for large teams</p>
                                    <div className="d-flex">
                                        <span className="fs-2 me-1 text-white">$</span>
                                        <h1 className="m-0 fw-black text-white">49</h1>
                                        <span className="fs-2 text-white ms-1 fw-bold align-self-end text-type-standard">/mon</span>
                                    </div>
                                    <p className="text-white opacity-50">No credit card required</p>
                                    <ul className="list-unstyled mb-0 mt-3">
                                        <li className="d-flex align-items-center mb-4">
                                            <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 16 16" fill="none">
                                                <path fillRule="evenodd" clipRule="evenodd" d="M8.00395 1.00391C11.8693 1.00391 15.004 4.13861 15.004 8.00395C15.004 11.8693 11.8693 15.004 8.00395 15.004C4.13861 15.004 1.00391 11.8693 1.00391 8.00395C1.00391 4.13861 4.13861 1.00391 8.00395 1.00391ZM6.5503 10.2776L4.83652 8.56242C4.54455 8.27027 4.54449 7.79387 4.83652 7.50179C5.12861 7.20976 5.60713 7.21159 5.8971 7.50179L7.1053 8.71094L10.1109 5.70533C10.403 5.41324 10.8795 5.41324 11.1715 5.70533C11.4636 5.99736 11.4632 6.47423 11.1715 6.76591L7.63473 10.3027C7.34306 10.5943 6.86619 10.5947 6.57416 10.3027C6.56595 10.2945 6.55804 10.2861 6.5503 10.2776Z" fill="white" />
                                            </svg>
                                            <h6 className="fs-6 mb-0 ms-2 text-white">05 Team Member</h6>
                                        </li>
                                        <li className="d-flex align-items-center mb-4">
                                            <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 16 16" fill="none">
                                                <path fillRule="evenodd" clipRule="evenodd" d="M8.00395 1.00391C11.8693 1.00391 15.004 4.13861 15.004 8.00395C15.004 11.8693 11.8693 15.004 8.00395 15.004C4.13861 15.004 1.00391 11.8693 1.00391 8.00395C1.00391 4.13861 4.13861 1.00391 8.00395 1.00391ZM6.5503 10.2776L4.83652 8.56242C4.54455 8.27027 4.54449 7.79387 4.83652 7.50179C5.12861 7.20976 5.60713 7.21159 5.8971 7.50179L7.1053 8.71094L10.1109 5.70533C10.403 5.41324 10.8795 5.41324 11.1715 5.70533C11.4636 5.99736 11.4632 6.47423 11.1715 6.76591L7.63473 10.3027C7.34306 10.5943 6.86619 10.5947 6.57416 10.3027C6.56595 10.2945 6.55804 10.2861 6.5503 10.2776Z" fill="white" />
                                            </svg>
                                            <h6 className="fs-6 mb-0 ms-2 text-white">All multimedia channels</h6>
                                        </li>
                                        <li className="d-flex align-items-center mb-4">
                                            <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 16 16" fill="none">
                                                <path fillRule="evenodd" clipRule="evenodd" d="M8.00395 1.00391C11.8693 1.00391 15.004 4.13861 15.004 8.00395C15.004 11.8693 11.8693 15.004 8.00395 15.004C4.13861 15.004 1.00391 11.8693 1.00391 8.00395C1.00391 4.13861 4.13861 1.00391 8.00395 1.00391ZM6.5503 10.2776L4.83652 8.56242C4.54455 8.27027 4.54449 7.79387 4.83652 7.50179C5.12861 7.20976 5.60713 7.21159 5.8971 7.50179L7.1053 8.71094L10.1109 5.70533C10.403 5.41324 10.8795 5.41324 11.1715 5.70533C11.4636 5.99736 11.4632 6.47423 11.1715 6.76591L7.63473 10.3027C7.34306 10.5943 6.86619 10.5947 6.57416 10.3027C6.56595 10.2945 6.55804 10.2861 6.5503 10.2776Z" fill="white" />
                                            </svg>
                                            <h6 className="fs-6 mb-0 ms-2 text-white">All advanced CRM features</h6>
                                        </li>
                                        <li className="d-flex align-items-center mb-4">
                                            <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 16 16" fill="none">
                                                <path fillRule="evenodd" clipRule="evenodd" d="M8.00395 1.00391C11.8693 1.00391 15.004 4.13861 15.004 8.00395C15.004 11.8693 11.8693 15.004 8.00395 15.004C4.13861 15.004 1.00391 11.8693 1.00391 8.00395C1.00391 4.13861 4.13861 1.00391 8.00395 1.00391ZM6.5503 10.2776L4.83652 8.56242C4.54455 8.27027 4.54449 7.79387 4.83652 7.50179C5.12861 7.20976 5.60713 7.21159 5.8971 7.50179L7.1053 8.71094L10.1109 5.70533C10.403 5.41324 10.8795 5.41324 11.1715 5.70533C11.4636 5.99736 11.4632 6.47423 11.1715 6.76591L7.63473 10.3027C7.34306 10.5943 6.86619 10.5947 6.57416 10.3027C6.56595 10.2945 6.55804 10.2861 6.5503 10.2776Z" fill="white" />
                                            </svg>
                                            <h6 className="fs-6 mb-0 ms-2 text-white">Up to 15,000 contacts</h6>
                                        </li>
                                        <li className="d-flex align-items-center">
                                            <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 16 16" fill="none">
                                                <path fillRule="evenodd" clipRule="evenodd" d="M8.00395 1.00391C11.8693 1.00391 15.004 4.13861 15.004 8.00395C15.004 11.8693 11.8693 15.004 8.00395 15.004C4.13861 15.004 1.00391 11.8693 1.00391 8.00395C1.00391 4.13861 4.13861 1.00391 8.00395 1.00391ZM6.5503 10.2776L4.83652 8.56242C4.54455 8.27027 4.54449 7.79387 4.83652 7.50179C5.12861 7.20976 5.60713 7.21159 5.8971 7.50179L7.1053 8.71094L10.1109 5.70533C10.403 5.41324 10.8795 5.41324 11.1715 5.70533C11.4636 5.99736 11.4632 6.47423 11.1715 6.76591L7.63473 10.3027C7.34306 10.5943 6.86619 10.5947 6.57416 10.3027C6.56595 10.2945 6.55804 10.2861 6.5503 10.2776Z" fill="white" />
                                            </svg>
                                            <h6 className="fs-6 mb-0 ms-2 text-white">24/7 Support (Email, Chat)</h6>
                                        </li>
                                    </ul>
                                    <Link href="#" className="btn btn-linear-3 border hover-up w-100 mt-5">
                                        Get Started
                                        <svg xmlns="http://www.w3.org/2000/svg" width={17} height={16} viewBox="0 0 17 16" fill="none">
                                            <path d="M16.3167 7.55759C16.3165 7.5574 16.3163 7.55719 16.3161 7.557L13.0504 4.307C12.8057 4.06353 12.41 4.06444 12.1665 4.30912C11.923 4.55378 11.9239 4.9495 12.1686 5.193L14.3612 7.375H1.125C0.779813 7.375 0.5 7.65481 0.5 8C0.5 8.34519 0.779813 8.625 1.125 8.625H14.3612L12.1686 10.807C11.9239 11.0505 11.923 11.4462 12.1665 11.6909C12.41 11.9356 12.8058 11.9364 13.0504 11.693L16.3162 8.443C16.3163 8.44281 16.3165 8.44259 16.3167 8.4424C16.5615 8.19809 16.5607 7.80109 16.3167 7.55759Z" fill="white" />
                                        </svg>
                                    </Link>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-12 px-lg-0 mb-lg-0 mb-4" data-aos="fade-up" data-aos-delay={400}>
                            <div className="p-6 bg-white position-relative border rounded-4 z-1 border-start-lg-0 rounded-start-lg-0">
                                <h6>Enterprise</h6>
                                <p className=" fs-7">For big companies</p>
                                <div className="d-flex">
                                    <span className="fs-5 text-secondary me-1">$</span>
                                    <h3 className="text-primary mb-0">99</h3>
                                    <span className="fs-5 ms-1 text-secondary fw-bold align-self-end text-type-enterprise">/mon</span>
                                </div>
                                <p className="fs-8">No credit card required</p>
                                <Link href="#" className="btn btn-outline-secondary hover-up w-100 d-flex justify-content-between my-5">
                                    Get Started
                                    <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none">
                                        <path className="fill-dark" d="M17.4177 5.41797L16.3487 6.48705L21.1059 11.2443H0V12.7562H21.1059L16.3487 17.5134L17.4177 18.5825L24 12.0002L17.4177 5.41797Z" fill="#111827" />
                                    </svg>
                                </Link>
                                <ul className="list-unstyled mb-0">
                                    <li className="d-flex align-items-center mb-4">
                                        <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 16 16" fill="none">
                                            <path fillRule="evenodd" clipRule="evenodd" d="M8.00395 1.00391C11.8693 1.00391 15.004 4.13861 15.004 8.00395C15.004 11.8693 11.8693 15.004 8.00395 15.004C4.13861 15.004 1.00391 11.8693 1.00391 8.00395C1.00391 4.13861 4.13861 1.00391 8.00395 1.00391ZM6.5503 10.2776L4.83652 8.56242C4.54455 8.27027 4.54449 7.79387 4.83652 7.50179C5.12861 7.20976 5.60713 7.21159 5.8971 7.50179L7.1053 8.71094L10.1109 5.70533C10.403 5.41324 10.8795 5.41324 11.1715 5.70533C11.4636 5.99736 11.4632 6.47423 11.1715 6.76591L7.63473 10.3027C7.34306 10.5943 6.86619 10.5947 6.57416 10.3027C6.56595 10.2945 6.55804 10.2861 6.5503 10.2776Z" fill="#794AFF" />
                                        </svg>
                                        <h6 className="fs-6 mb-0 ms-2">Customized features</h6>
                                    </li>
                                    <li className="d-flex align-items-center mb-4">
                                        <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 16 16" fill="none">
                                            <path fillRule="evenodd" clipRule="evenodd" d="M8.00395 1.00391C11.8693 1.00391 15.004 4.13861 15.004 8.00395C15.004 11.8693 11.8693 15.004 8.00395 15.004C4.13861 15.004 1.00391 11.8693 1.00391 8.00395C1.00391 4.13861 4.13861 1.00391 8.00395 1.00391ZM6.5503 10.2776L4.83652 8.56242C4.54455 8.27027 4.54449 7.79387 4.83652 7.50179C5.12861 7.20976 5.60713 7.21159 5.8971 7.50179L7.1053 8.71094L10.1109 5.70533C10.403 5.41324 10.8795 5.41324 11.1715 5.70533C11.4636 5.99736 11.4632 6.47423 11.1715 6.76591L7.63473 10.3027C7.34306 10.5943 6.86619 10.5947 6.57416 10.3027C6.56595 10.2945 6.55804 10.2861 6.5503 10.2776Z" fill="#794AFF" />
                                        </svg>
                                        <h6 className="fs-6 mb-0 ms-2">Scalability &amp; security</h6>
                                    </li>
                                    <li className="d-flex align-items-center mb-4">
                                        <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 16 16" fill="none">
                                            <path fillRule="evenodd" clipRule="evenodd" d="M8.00395 1.00391C11.8693 1.00391 15.004 4.13861 15.004 8.00395C15.004 11.8693 11.8693 15.004 8.00395 15.004C4.13861 15.004 1.00391 11.8693 1.00391 8.00395C1.00391 4.13861 4.13861 1.00391 8.00395 1.00391ZM6.5503 10.2776L4.83652 8.56242C4.54455 8.27027 4.54449 7.79387 4.83652 7.50179C5.12861 7.20976 5.60713 7.21159 5.8971 7.50179L7.1053 8.71094L10.1109 5.70533C10.403 5.41324 10.8795 5.41324 11.1715 5.70533C11.4636 5.99736 11.4632 6.47423 11.1715 6.76591L7.63473 10.3027C7.34306 10.5943 6.86619 10.5947 6.57416 10.3027C6.56595 10.2945 6.55804 10.2861 6.5503 10.2776Z" fill="#794AFF" />
                                        </svg>
                                        <h6 className="fs-6 mb-0 ms-2">Account manager</h6>
                                    </li>
                                    <li className="d-flex align-items-center mb-4">
                                        <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 16 16" fill="none">
                                            <path fillRule="evenodd" clipRule="evenodd" d="M8.00395 1.00391C11.8693 1.00391 15.004 4.13861 15.004 8.00395C15.004 11.8693 11.8693 15.004 8.00395 15.004C4.13861 15.004 1.00391 11.8693 1.00391 8.00395C1.00391 4.13861 4.13861 1.00391 8.00395 1.00391ZM6.5503 10.2776L4.83652 8.56242C4.54455 8.27027 4.54449 7.79387 4.83652 7.50179C5.12861 7.20976 5.60713 7.21159 5.8971 7.50179L7.1053 8.71094L10.1109 5.70533C10.403 5.41324 10.8795 5.41324 11.1715 5.70533C11.4636 5.99736 11.4632 6.47423 11.1715 6.76591L7.63473 10.3027C7.34306 10.5943 6.86619 10.5947 6.57416 10.3027C6.56595 10.2945 6.55804 10.2861 6.5503 10.2776Z" fill="#794AFF" />
                                        </svg>
                                        <h6 className="fs-6 mb-0 ms-2">Unlimited chat history</h6>
                                    </li>
                                    <li className="d-flex align-items-center">
                                        <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 16 16" fill="none">
                                            <path fillRule="evenodd" clipRule="evenodd" d="M8.00395 1.00391C11.8693 1.00391 15.004 4.13861 15.004 8.00395C15.004 11.8693 11.8693 15.004 8.00395 15.004C4.13861 15.004 1.00391 11.8693 1.00391 8.00395C1.00391 4.13861 4.13861 1.00391 8.00395 1.00391ZM6.5503 10.2776L4.83652 8.56242C4.54455 8.27027 4.54449 7.79387 4.83652 7.50179C5.12861 7.20976 5.60713 7.21159 5.8971 7.50179L7.1053 8.71094L10.1109 5.70533C10.403 5.41324 10.8795 5.41324 11.1715 5.70533C11.4636 5.99736 11.4632 6.47423 11.1715 6.76591L7.63473 10.3027C7.34306 10.5943 6.86619 10.5947 6.57416 10.3027C6.56595 10.2945 6.55804 10.2861 6.5503 10.2776Z" fill="#794AFF" />
                                        </svg>
                                        <h6 className="fs-6 mb-0 ms-2">50 Integrations</h6>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
