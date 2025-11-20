import Link from "next/link";

export default function Section1() {
    return (
        <>
            {/*application changlog section 1*/}
            <section className="application-changlog-section-1 position-relative py-120 overflow-hidden">
                <div className="container position-relative z-1">
                    <div className="row">
                        <div className="col-lg-8 mx-lg-auto">
                            <p className="text-center text-anime-style-1 text-center">Stay up to date with the latest features, improvements, and fixes in ROI Grow Check. We continuously enhance our application to provide you with the best experience.</p>
                            <div className="tag-changelog border rounded-4 p-md-5 p-4 hover-up shadow mt-80 mb-lg-7 mb-4" data-aos="fade-up">
                                <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-3">
                                    <div className="d-flex gap-lg-3 gap-2 align-items-end flex-wrap">
                                        <h6 className="mb-0 text-primary">Version 2.1.0</h6>
                                        <h6 className="mb-0 text-secondary fs-6">February 10, 2025</h6>
                                    </div>
                                    <div className="d-flex gap-3 flex-wrap">
                                        <Link href="#" className="bg-green rounded-3 py-2 px-3 hover-up">
                                            <span className="text-white">Added</span>
                                        </Link>
                                        <Link href="#" className="bg-blue rounded-3 py-2 px-3 hover-up">
                                            <span className="text-white">Improvements</span>
                                        </Link>
                                        <Link href="#" className="bg-orange rounded-3 py-2 px-3 hover-up">
                                            <span className="text-white">Fixes</span>
                                        </Link>
                                    </div>
                                </div>
                                <div className="border-bottom mt-3">
                                    <h6 className="mb-0 fs-6 mb-2 text-anime-style-2">New Features</h6>
                                    <ul className="text-secondary ps-4 wow img-custom-anim-top">
                                        <li>
                                            <p className="fs-7 mb-1">Introduced AI-powered ROI insights for smarter decision-making.</p>
                                        </li>
                                        <li>
                                            <p className="fs-7 mb-1">Added support for multi-user collaboration with role-based permissions.</p>
                                        </li>
                                        <li>
                                            <p className="fs-7 mb-1">Enhanced data visualization with interactive charts and reports.</p>
                                        </li>
                                    </ul>
                                </div>
                                <div className="border-bottom mt-3">
                                    <h6 className="mb-0 fs-6 mb-2 text-anime-style-2">Improvements</h6>
                                    <ul className="text-secondary ps-4 wow img-custom-anim-top">
                                        <li>
                                            <p className="fs-7 mb-1">Optimized app performance for faster data processing.</p>
                                        </li>
                                        <li>
                                            <p className="fs-7 mb-1">Improved UI/UX for a more intuitive navigation experience.</p>
                                        </li>
                                        <li>
                                            <p className="fs-7 mb-1">Increased compatibility with third-party business tools.</p>
                                        </li>
                                    </ul>
                                </div>
                                <div className="mt-4">
                                    <h6 className="mb-0 fs-6 mb-2 text-anime-style-2">Fixes</h6>
                                    <ul className="text-secondary ps-4 wow img-custom-anim-top mb-0">
                                        <li>
                                            <p className="fs-7 mb-1">Resolved an issue with incorrect ROI calculations for some campaign types.</p>
                                        </li>
                                        <li>
                                            <p className="fs-7 mb-1">Fixed a bug causing login delays on certain devices.</p>
                                        </li>
                                        <li>
                                            <p className="fs-7 mb-1">Various minor bug fixes and stability improvements.</p>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                            <div className="tag-changelog border rounded-4 p-md-5 p-4 hover-up shadow mb-lg-7 mb-4" data-aos="fade-up">
                                <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-3">
                                    <div className="d-flex gap-lg-3 gap-2 align-items-end flex-wrap">
                                        <h6 className="mb-0 text-primary">Version 2.0.5</h6>
                                        <h6 className="mb-0 text-secondary fs-6">January 15, 2025</h6>
                                    </div>
                                    <div className="d-flex gap-3 flex-wrap">
                                        <Link href="#" className="bg-green rounded-3 py-2 px-3 hover-up">
                                            <span className="text-white">Added</span>
                                        </Link>
                                        <Link href="#" className="bg-blue rounded-3 py-2 px-3 hover-up">
                                            <span className="text-white">Improvements</span>
                                        </Link>
                                    </div>
                                </div>
                                <div className="border-bottom mt-3">
                                    <h6 className="mb-0 fs-6 mb-2 text-anime-style-2">New Features</h6>
                                    <ul className="text-secondary ps-4 wow img-custom-anim-top">
                                        <li>
                                            <p className="fs-7 mb-1">Customizable dashboard widgets for personalized analytics.</p>
                                        </li>
                                        <li>
                                            <p className="fs-7 mb-1">Added export options for reports in PDF and Excel formats.</p>
                                        </li>
                                    </ul>
                                </div>
                                <div className="mt-3">
                                    <h6 className="mb-0 fs-6 mb-2 text-anime-style-2">Improvements</h6>
                                    <ul className="text-secondary ps-4 wow img-custom-anim-top mb-0">
                                        <li>
                                            <p className="fs-7 mb-1">Enhanced data synchronization for real-time updates.</p>
                                        </li>
                                        <li>
                                            <p className="fs-7 mb-1">Improved mobile responsiveness for better accessibility.</p>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                            <div className="tag-changelog border rounded-4 p-md-5 p-4 hover-up shadow mb-7" data-aos="fade-up">
                                <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-3">
                                    <div className="d-flex gap-lg-3 gap-2 align-items-end flex-wrap">
                                        <h6 className="mb-0 text-primary">Version 2.0.0</h6>
                                        <h6 className="mb-0 text-secondary fs-6">December 5, 2024</h6>
                                    </div>
                                    <div className="d-flex gap-3 flex-wrap">
                                        <Link href="#" className="bg-green rounded-3 py-2 px-3 hover-up">
                                            <span className="text-white">Added</span>
                                        </Link>
                                    </div>
                                </div>
                                <div className="mt-3">
                                    <h6 className="mb-0 fs-6 mb-2 text-anime-style-2">Major Update</h6>
                                    <ul className="text-secondary ps-4 wow img-custom-anim-top mb-0">
                                        <li>
                                            <p className="fs-7 mb-1">Complete UI overhaul for a modern and sleek design.</p>
                                        </li>
                                        <li>
                                            <p className="fs-7 mb-1">New onboarding experience for first-time users.</p>
                                        </li>
                                        <li>
                                            <p className="fs-7 mb-1">Added multi-currency support for international businesses.</p>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                            <h6 className="mb-0 mb-2">Older Versions</h6>
                            <ul className="text-secondary ps-4 wow img-custom-anim-top">
                                <li>
                                    <p className="fs-7 mb-1">
                                        For previous updates and older changelogs, please visit <span className="text-primary">Our Forum</span>
                                    </p>
                                </li>
                                <li>
                                    <p className="fs-7 mb-1">
                                        Have suggestions or found a bug? Contact our <span className="text-primary">Support Team</span> - your feedback helps us improve!
                                    </p>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
