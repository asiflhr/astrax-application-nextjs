"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import SwiperPadding from "@/components/elements/BoxSwiperPadding";
import Link from "next/link";
const swiperOptions = {
    modules: [Autoplay, Pagination],
    slidesPerView: 1,
    spaceBetween: 30,
    autoplay: {
        delay: 2500,
        disableOnInteraction: false,
    },
    loop: true,
    breakpoints: {
        320: {
            slidesPerView: 1,
            spaceBetween: 30,
        },
        575: {
            slidesPerView: 1,
            spaceBetween: 30,
        },
        767: {
            slidesPerView: 1,
            spaceBetween: 30,
        },
        991: {
            slidesPerView: 1,
            spaceBetween: 30,
        },
        1199: {
            slidesPerView: 1,
            spaceBetween: 30,
        },
        1350: {
            slidesPerView: 1,
            spaceBetween: 30,
        },
    },
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
};

export default function Section1() {
    return (
        <>
            {/*application-how-it-work section 1*/}
            <SwiperPadding />
            <section className="application-how-it-work-section-1 position-relative overflow-hidden">
                <div className="container swipper-root" />
                <div className="box-swiper-padding">
                    <div className="bg-linear-4 rounded-start-5">
                        <Swiper {...swiperOptions} className="swiper slider-1">
                            <div className="swiper-wrapper">
                                <SwiperSlide>
                                    <div className="container">
                                        <div className="row py-120 align-items-center">
                                            <div className="col-lg-5 order-lg-2 offset-lg-1 text-center">
                                                <img className="mt-lg-0 mb-5 alltuchtopdown" src="assets/imgs/pages/application/page-features/phone-2.png" alt="AstraX" />
                                                <img className="mt-lg-0 mb-5 alltuchtopdown d-none d-md-inline-block" src="assets/imgs/pages/application/page-features/phone-3.png" alt="AstraX" />
                                            </div>
                                            <div className="col-lg-5 order-lg-1">
                                                <h2 className="my-3 text-white text-anime-style-2">Unlock the Power of Smarter Investments</h2>
                                                <p className="pb-4 text-white text-anime-style-1">Download the App Now and Start Maximizing Your ROI with Powerful, Data-Driven Insights—Your Success is Just a Tap Away!</p>
                                                <ul className="list-unstyled">
                                                    <li className="d-flex align-items-center mb-3 gap-3" data-aos="fade-up" data-aos-delay={200}>
                                                        <div className="position-relative">
                                                            <svg className="position-absolute top-50 start-50 translate-middle" xmlns="http://www.w3.org/2000/svg" width={20} height={21} viewBox="0 0 20 21" fill="none">
                                                                <path opacity="0.2" d="M17.0711 3.79219C15.1823 1.90348 12.6711 0.863281 10 0.863281C7.32887 0.863281 4.81762 1.90348 2.92891 3.79219C1.04016 5.68094 0 8.19219 0 10.8633C0 13.5344 1.04016 16.0456 2.92891 17.9343C4.81766 19.8231 7.32887 20.8633 10 20.8633C12.6711 20.8633 15.1823 19.8231 17.0711 17.9343C18.9598 16.0456 20 13.5344 20 10.8633C20 8.19219 18.9598 5.68098 17.0711 3.79219ZM10 19.6914C5.13215 19.6914 1.17188 15.7311 1.17188 10.8633C1.17188 5.99543 5.13215 2.03516 10 2.03516C14.8679 2.03516 18.8281 5.99543 18.8281 10.8633C18.8281 15.7311 14.8679 19.6914 10 19.6914Z" fill="white" />
                                                            </svg>
                                                            <svg className="fill-white" xmlns="http://www.w3.org/2000/svg" width={10} height={8} viewBox="0 0 10 8" fill="none">
                                                                <path d="M9.77752 0.654773C9.54873 0.426023 9.17771 0.426023 8.94893 0.654812L3.77475 5.82899L1.05104 3.10528C0.822246 2.87649 0.45123 2.87649 0.222402 3.10528C-0.00642578 3.33407 -0.00642578 3.70509 0.222402 3.93391L3.36041 7.07192C3.47482 7.18634 3.62478 7.24352 3.77471 7.24352C3.92463 7.24352 4.07463 7.1863 4.189 7.07192L9.77752 1.48341C10.0063 1.25462 10.0063 0.883601 9.77752 0.654773Z" fill="#794AFF" />
                                                            </svg>
                                                        </div>
                                                        <p className="mb-0 text-white">Run loyalty program to reward customers</p>
                                                    </li>
                                                    <li className="d-flex align-items-center mb-3 gap-3" data-aos="fade-up" data-aos-delay={400}>
                                                        <div className="position-relative">
                                                            <svg className="position-absolute top-50 start-50 translate-middle" xmlns="http://www.w3.org/2000/svg" width={20} height={21} viewBox="0 0 20 21" fill="none">
                                                                <path opacity="0.2" d="M17.0711 3.79219C15.1823 1.90348 12.6711 0.863281 10 0.863281C7.32887 0.863281 4.81762 1.90348 2.92891 3.79219C1.04016 5.68094 0 8.19219 0 10.8633C0 13.5344 1.04016 16.0456 2.92891 17.9343C4.81766 19.8231 7.32887 20.8633 10 20.8633C12.6711 20.8633 15.1823 19.8231 17.0711 17.9343C18.9598 16.0456 20 13.5344 20 10.8633C20 8.19219 18.9598 5.68098 17.0711 3.79219ZM10 19.6914C5.13215 19.6914 1.17188 15.7311 1.17188 10.8633C1.17188 5.99543 5.13215 2.03516 10 2.03516C14.8679 2.03516 18.8281 5.99543 18.8281 10.8633C18.8281 15.7311 14.8679 19.6914 10 19.6914Z" fill="white" />
                                                            </svg>
                                                            <svg className="fill-white" xmlns="http://www.w3.org/2000/svg" width={10} height={8} viewBox="0 0 10 8" fill="none">
                                                                <path d="M9.77752 0.654773C9.54873 0.426023 9.17771 0.426023 8.94893 0.654812L3.77475 5.82899L1.05104 3.10528C0.822246 2.87649 0.45123 2.87649 0.222402 3.10528C-0.00642578 3.33407 -0.00642578 3.70509 0.222402 3.93391L3.36041 7.07192C3.47482 7.18634 3.62478 7.24352 3.77471 7.24352C3.92463 7.24352 4.07463 7.1863 4.189 7.07192L9.77752 1.48341C10.0063 1.25462 10.0063 0.883601 9.77752 0.654773Z" fill="#794AFF" />
                                                            </svg>
                                                        </div>
                                                        <p className="mb-0 text-white">Keep notes on valuable customer preferences</p>
                                                    </li>
                                                </ul>
                                                <Link href="#" className="btn btn-white mt-4 hover-up">
                                                    <span className="text-primary">Download app now</span>
                                                    <img src="assets/imgs/pages/application/icons/arrow-right.svg" alt="AstraX" />
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </SwiperSlide>
                                <SwiperSlide>
                                    <div className="container">
                                        <div className="row py-120 align-items-center">
                                            <div className="col-lg-5 order-lg-2 offset-lg-1 text-center">
                                                <img className="mt-lg-0 mb-5 alltuchtopdown" src="assets/imgs/pages/application/page-features/phone-2.png" alt="AstraX" />
                                                <img className="mt-lg-0 mb-5 alltuchtopdown d-none d-md-inline-block" src="assets/imgs/pages/application/page-features/phone-3.png" alt="AstraX" />
                                            </div>
                                            <div className="col-lg-5 order-lg-1">
                                                <h2 className="my-3 text-white text-anime-style-2">Unlock the Power of Smarter Investments</h2>
                                                <p className="pb-4 text-white text-anime-style-1">Download the App Now and Start Maximizing Your ROI with Powerful, Data-Driven Insights—Your Success is Just a Tap Away!</p>
                                                <ul className="list-unstyled">
                                                    <li className="d-flex align-items-center mb-3 gap-3" data-aos="fade-up" data-aos-delay={200}>
                                                        <div className="position-relative">
                                                            <svg className="position-absolute top-50 start-50 translate-middle" xmlns="http://www.w3.org/2000/svg" width={20} height={21} viewBox="0 0 20 21" fill="none">
                                                                <path opacity="0.2" d="M17.0711 3.79219C15.1823 1.90348 12.6711 0.863281 10 0.863281C7.32887 0.863281 4.81762 1.90348 2.92891 3.79219C1.04016 5.68094 0 8.19219 0 10.8633C0 13.5344 1.04016 16.0456 2.92891 17.9343C4.81766 19.8231 7.32887 20.8633 10 20.8633C12.6711 20.8633 15.1823 19.8231 17.0711 17.9343C18.9598 16.0456 20 13.5344 20 10.8633C20 8.19219 18.9598 5.68098 17.0711 3.79219ZM10 19.6914C5.13215 19.6914 1.17188 15.7311 1.17188 10.8633C1.17188 5.99543 5.13215 2.03516 10 2.03516C14.8679 2.03516 18.8281 5.99543 18.8281 10.8633C18.8281 15.7311 14.8679 19.6914 10 19.6914Z" fill="white" />
                                                            </svg>
                                                            <svg className="fill-white" xmlns="http://www.w3.org/2000/svg" width={10} height={8} viewBox="0 0 10 8" fill="none">
                                                                <path d="M9.77752 0.654773C9.54873 0.426023 9.17771 0.426023 8.94893 0.654812L3.77475 5.82899L1.05104 3.10528C0.822246 2.87649 0.45123 2.87649 0.222402 3.10528C-0.00642578 3.33407 -0.00642578 3.70509 0.222402 3.93391L3.36041 7.07192C3.47482 7.18634 3.62478 7.24352 3.77471 7.24352C3.92463 7.24352 4.07463 7.1863 4.189 7.07192L9.77752 1.48341C10.0063 1.25462 10.0063 0.883601 9.77752 0.654773Z" fill="#794AFF" />
                                                            </svg>
                                                        </div>
                                                        <p className="mb-0 text-white">Run loyalty program to reward customers</p>
                                                    </li>
                                                    <li className="d-flex align-items-center mb-3 gap-3" data-aos="fade-up" data-aos-delay={400}>
                                                        <div className="position-relative">
                                                            <svg className="position-absolute top-50 start-50 translate-middle" xmlns="http://www.w3.org/2000/svg" width={20} height={21} viewBox="0 0 20 21" fill="none">
                                                                <path opacity="0.2" d="M17.0711 3.79219C15.1823 1.90348 12.6711 0.863281 10 0.863281C7.32887 0.863281 4.81762 1.90348 2.92891 3.79219C1.04016 5.68094 0 8.19219 0 10.8633C0 13.5344 1.04016 16.0456 2.92891 17.9343C4.81766 19.8231 7.32887 20.8633 10 20.8633C12.6711 20.8633 15.1823 19.8231 17.0711 17.9343C18.9598 16.0456 20 13.5344 20 10.8633C20 8.19219 18.9598 5.68098 17.0711 3.79219ZM10 19.6914C5.13215 19.6914 1.17188 15.7311 1.17188 10.8633C1.17188 5.99543 5.13215 2.03516 10 2.03516C14.8679 2.03516 18.8281 5.99543 18.8281 10.8633C18.8281 15.7311 14.8679 19.6914 10 19.6914Z" fill="white" />
                                                            </svg>
                                                            <svg className="fill-white" xmlns="http://www.w3.org/2000/svg" width={10} height={8} viewBox="0 0 10 8" fill="none">
                                                                <path d="M9.77752 0.654773C9.54873 0.426023 9.17771 0.426023 8.94893 0.654812L3.77475 5.82899L1.05104 3.10528C0.822246 2.87649 0.45123 2.87649 0.222402 3.10528C-0.00642578 3.33407 -0.00642578 3.70509 0.222402 3.93391L3.36041 7.07192C3.47482 7.18634 3.62478 7.24352 3.77471 7.24352C3.92463 7.24352 4.07463 7.1863 4.189 7.07192L9.77752 1.48341C10.0063 1.25462 10.0063 0.883601 9.77752 0.654773Z" fill="#794AFF" />
                                                            </svg>
                                                        </div>
                                                        <p className="mb-0 text-white">Keep notes on valuable customer preferences</p>
                                                    </li>
                                                </ul>
                                                <Link href="#" className="btn btn-white mt-4 hover-up">
                                                    <span className="text-primary">Download app now</span>
                                                    <img src="assets/imgs/pages/application/icons/arrow-right.svg" alt="AstraX" />
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </SwiperSlide>
                                <SwiperSlide>
                                    <div className="container">
                                        <div className="row py-120 align-items-center">
                                            <div className="col-lg-5 order-lg-2 offset-lg-1 text-center">
                                                <img className="mt-lg-0 mb-5 alltuchtopdown" src="assets/imgs/pages/application/page-features/phone-2.png" alt="AstraX" />
                                                <img className="mt-lg-0 mb-5 alltuchtopdown d-none d-md-inline-block" src="assets/imgs/pages/application/page-features/phone-3.png" alt="AstraX" />
                                            </div>
                                            <div className="col-lg-5 order-lg-1">
                                                <h2 className="my-3 text-white text-anime-style-2">Unlock the Power of Smarter Investments</h2>
                                                <p className="pb-4 text-white text-anime-style-1">Download the App Now and Start Maximizing Your ROI with Powerful, Data-Driven Insights—Your Success is Just a Tap Away!</p>
                                                <ul className="list-unstyled">
                                                    <li className="d-flex align-items-center mb-3 gap-3" data-aos="fade-up" data-aos-delay={200}>
                                                        <div className="position-relative">
                                                            <svg className="position-absolute top-50 start-50 translate-middle" xmlns="http://www.w3.org/2000/svg" width={20} height={21} viewBox="0 0 20 21" fill="none">
                                                                <path opacity="0.2" d="M17.0711 3.79219C15.1823 1.90348 12.6711 0.863281 10 0.863281C7.32887 0.863281 4.81762 1.90348 2.92891 3.79219C1.04016 5.68094 0 8.19219 0 10.8633C0 13.5344 1.04016 16.0456 2.92891 17.9343C4.81766 19.8231 7.32887 20.8633 10 20.8633C12.6711 20.8633 15.1823 19.8231 17.0711 17.9343C18.9598 16.0456 20 13.5344 20 10.8633C20 8.19219 18.9598 5.68098 17.0711 3.79219ZM10 19.6914C5.13215 19.6914 1.17188 15.7311 1.17188 10.8633C1.17188 5.99543 5.13215 2.03516 10 2.03516C14.8679 2.03516 18.8281 5.99543 18.8281 10.8633C18.8281 15.7311 14.8679 19.6914 10 19.6914Z" fill="white" />
                                                            </svg>
                                                            <svg className="fill-white" xmlns="http://www.w3.org/2000/svg" width={10} height={8} viewBox="0 0 10 8" fill="none">
                                                                <path d="M9.77752 0.654773C9.54873 0.426023 9.17771 0.426023 8.94893 0.654812L3.77475 5.82899L1.05104 3.10528C0.822246 2.87649 0.45123 2.87649 0.222402 3.10528C-0.00642578 3.33407 -0.00642578 3.70509 0.222402 3.93391L3.36041 7.07192C3.47482 7.18634 3.62478 7.24352 3.77471 7.24352C3.92463 7.24352 4.07463 7.1863 4.189 7.07192L9.77752 1.48341C10.0063 1.25462 10.0063 0.883601 9.77752 0.654773Z" fill="#794AFF" />
                                                            </svg>
                                                        </div>
                                                        <p className="mb-0 text-white">Run loyalty program to reward customers</p>
                                                    </li>
                                                    <li className="d-flex align-items-center mb-3 gap-3" data-aos="fade-up" data-aos-delay={400}>
                                                        <div className="position-relative">
                                                            <svg className="position-absolute top-50 start-50 translate-middle" xmlns="http://www.w3.org/2000/svg" width={20} height={21} viewBox="0 0 20 21" fill="none">
                                                                <path opacity="0.2" d="M17.0711 3.79219C15.1823 1.90348 12.6711 0.863281 10 0.863281C7.32887 0.863281 4.81762 1.90348 2.92891 3.79219C1.04016 5.68094 0 8.19219 0 10.8633C0 13.5344 1.04016 16.0456 2.92891 17.9343C4.81766 19.8231 7.32887 20.8633 10 20.8633C12.6711 20.8633 15.1823 19.8231 17.0711 17.9343C18.9598 16.0456 20 13.5344 20 10.8633C20 8.19219 18.9598 5.68098 17.0711 3.79219ZM10 19.6914C5.13215 19.6914 1.17188 15.7311 1.17188 10.8633C1.17188 5.99543 5.13215 2.03516 10 2.03516C14.8679 2.03516 18.8281 5.99543 18.8281 10.8633C18.8281 15.7311 14.8679 19.6914 10 19.6914Z" fill="white" />
                                                            </svg>
                                                            <svg className="fill-white" xmlns="http://www.w3.org/2000/svg" width={10} height={8} viewBox="0 0 10 8" fill="none">
                                                                <path d="M9.77752 0.654773C9.54873 0.426023 9.17771 0.426023 8.94893 0.654812L3.77475 5.82899L1.05104 3.10528C0.822246 2.87649 0.45123 2.87649 0.222402 3.10528C-0.00642578 3.33407 -0.00642578 3.70509 0.222402 3.93391L3.36041 7.07192C3.47482 7.18634 3.62478 7.24352 3.77471 7.24352C3.92463 7.24352 4.07463 7.1863 4.189 7.07192L9.77752 1.48341C10.0063 1.25462 10.0063 0.883601 9.77752 0.654773Z" fill="#794AFF" />
                                                            </svg>
                                                        </div>
                                                        <p className="mb-0 text-white">Keep notes on valuable customer preferences</p>
                                                    </li>
                                                </ul>
                                                <Link href="#" className="btn btn-white mt-4 hover-up">
                                                    <span className="text-primary">Download app now</span>
                                                    <img src="assets/imgs/pages/application/icons/arrow-right.svg" alt="AstraX" />
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </SwiperSlide>
                            </div>
                            <div className="swiper-pagination position-absolute bottom-0" />
                        </Swiper>
                    </div>
                </div>
            </section>
        </>
    );
}
