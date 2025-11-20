import Link from "next/link";

export default function Section2() {
    return (
        <>
            {/*application how-it-work section 2*/}
            <section className="application-how-it-work-section-2 pt-120 pb-120 overflow-hidden">
                <div className="container">
                    <div className="row g-5">
                        <div className="col-lg-5">
                            <div className="d-flex flex-column">
                                <div className="top-content d-flex align-items-center gap-3">
                                    <span className="line" />
                                    <span className="btn-text text-primary fw-bold">Help center</span>
                                </div>
                                <h2 className="my-3 text-anime-style-2">Need help? We're here</h2>
                                <p className="pb-4 wow img-custom-anim-top">Have questions or need assistance? Our team is here to provide expert support and guide you every step of the way</p>
                            </div>
                            <div className="mt-auto d-flex align-items-start gap-3">
                                <div className="blog-avatar d-flex align-items-center">
                                    <div className="icon-shape icon-xl rounded-circle overflow-hidden border border-white border-2" data-aos="fade-right" data-aos-delay={400}>
                                        <img className="w-100 h-100" src="assets/imgs/pages/application/page-features/avatar-1.png" alt="AstraX" />
                                    </div>
                                    <div className="icon-shape icon-xl rounded-circle overflow-hidden border border-white border-2" data-aos="fade-right" data-aos-delay={200}>
                                        <img className="w-100 h-100" src="assets/imgs/pages/application/page-features/avatar-2.png" alt="AstraX" />
                                    </div>
                                    <div className="icon-shape icon-xl rounded-circle overflow-hidden border border-white border-2" data-aos="fade-right" data-aos-delay={0}>
                                        <img className="w-100 h-100" src="assets/imgs/pages/application/page-features/avatar-3.png" alt="AstraX" />
                                    </div>
                                </div>
                                <div className="blog-chat">
                                    <h6 className="fs-20 text-anime-style-2">Chat with us</h6>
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
                        </div>
                        <div className="col-lg-6 ms-lg-auto">
                            <div className="accordion">
                                <div className="px-0 py-1 card border-0 border-top border-bottom rounded-0 mb-3 collapse-custom" data-aos="fade-up" data-aos-delay={0}>
                                    <div className="p-0 card-header border-0 rounded-3 bg-white">
                                        <Link className="collapsed p-3 fw-bold d-flex align-items-center" data-bs-toggle="collapse" href="#collapse-1">
                                            <span className="bg-primary fs-7 icon-shape icon-sm text-white rounded-circle me-3">01</span>
                                            <h6 className="text-primary fs-20 fw-semibold mb-0">
                                                <span className="text-dark">Digital product engineering</span>
                                            </h6>
                                            <span className="ms-auto arrow" />
                                        </Link>
                                    </div>
                                    <div id="collapse-1" className="collapse" data-bs-parent=".accordion">
                                        <p className="px-3 fs-6 fw-regular">Getting started is simple! Download the app from the App Store or Google Play Store, create an account using your email or social media login, and start making video calls instantly.</p>
                                    </div>
                                </div>
                                <div className="px-0 py-1 card border-0 border-top border-bottom rounded-0 mb-3 collapse-custom" data-aos="fade-up" data-aos-delay={200}>
                                    <div className="p-0 card-header border-0 rounded-3 bg-white">
                                        <Link className="p-3 fw-bold d-flex align-items-center" data-bs-toggle="collapse" href="#collapse-2">
                                            <span className="bg-primary fs-7 icon-shape icon-sm text-white rounded-circle me-3">02</span>
                                            <h6 className="text-primary fs-20 fw-semibold mb-0">
                                                <span className="text-dark">Crafting SaaS development</span>
                                            </h6>
                                            <span className="ms-auto arrow" />
                                        </Link>
                                    </div>
                                    <div id="collapse-2" className="collapse show" data-bs-parent=".accordion">
                                        <p className="px-3 fs-6 fw-regular">SaaS (Software as a Service) development involves designing, building, and maintaining cloud-based applications that deliver seamless, scalable, and secure experiences to users. The process includes planning, UI/UX design, backend and frontend development, cloud infrastructure setup, API integrations, and ongoing optimization.</p>
                                    </div>
                                </div>
                                <div className="px-0 py-1 card border-0 border-top border-bottom rounded-0 mb-3 collapse-custom" data-aos="fade-up" data-aos-delay={400}>
                                    <div className="p-0 card-header border-0 rounded-3 bg-white">
                                        <Link className="collapsed p-3 fw-bold d-flex align-items-center" data-bs-toggle="collapse" href="#collapse-3">
                                            <span className="bg-primary fs-7 icon-shape icon-sm text-white rounded-circle me-3">03</span>
                                            <h6 className="text-primary fs-20 fw-semibold mb-0">
                                                <span className="text-dark">AI app development</span>
                                            </h6>
                                            <span className="ms-auto arrow" />
                                        </Link>
                                    </div>
                                    <div id="collapse-3" className="collapse" data-bs-parent=".accordion">
                                        <p className="px-3 fs-6 fw-regular">AI app development involves designing and building intelligent applications that leverage machine learning, natural language processing, computer vision, and automation to enhance user experiences and streamline processes. These apps analyze data, make predictions, and adapt to user behavior, offering personalized and efficient solutions.</p>
                                    </div>
                                </div>
                                <div className="px-0 py-1 card border-0 border-top border-bottom rounded-0 mb-3 collapse-custom" data-aos="fade-up" data-aos-delay={600}>
                                    <div className="p-0 card-header border-0 rounded-3 bg-white">
                                        <Link className="collapsed p-3 fw-bold d-flex align-items-center" data-bs-toggle="collapse" href="#collapse-4">
                                            <span className="bg-primary fs-7 icon-shape icon-sm text-white rounded-circle me-3">04</span>
                                            <h6 className="text-primary fs-20 fw-semibold mb-0">
                                                <span className="text-dark">E-commerce development</span>
                                            </h6>
                                            <span className="ms-auto arrow" />
                                        </Link>
                                    </div>
                                    <div id="collapse-4" className="collapse" data-bs-parent=".accordion">
                                        <p className="px-3 fs-6 fw-regular">E-commerce development involves building and optimizing online platforms that enable businesses to sell products and services seamlessly. It includes designing user-friendly interfaces, integrating secure payment gateways, managing inventory, and ensuring a smooth shopping experience across devices.</p>
                                    </div>
                                </div>
                                <div className="px-0 py-1 card border-0 border-top border-bottom rounded-0 mb-3 collapse-custom" data-aos="fade-up" data-aos-delay={800}>
                                    <div className="p-0 card-header border-0 rounded-3 bg-white">
                                        <Link className="collapsed p-3 fw-bold d-flex align-items-center" data-bs-toggle="collapse" href="#collapse-5">
                                            <span className="bg-primary fs-7 icon-shape icon-sm text-white rounded-circle me-3">05</span>
                                            <h6 className="text-primary fs-20 fw-semibold mb-0">
                                                <span className="text-dark">Web Development Services</span>
                                            </h6>
                                            <span className="ms-auto arrow" />
                                        </Link>
                                    </div>
                                    <div id="collapse-5" className="collapse" data-bs-parent=".accordion">
                                        <p className="px-3 fs-6 fw-regular">Web development services encompass the design, development, and optimization of websites and web applications to ensure seamless performance, user engagement, and business growth. Whether for businesses, startups, or enterprises, professional web development creates scalable, secure, and responsive digital solutions.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
