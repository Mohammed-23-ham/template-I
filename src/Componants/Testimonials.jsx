import { useEffect, useRef } from "react"
import Swiper from "swiper"
import { Navigation, Pagination, Scrollbar } from "swiper/modules"
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"
import "swiper/css/scrollbar"

export default function Testimonials() {
    const swiperEl = useRef(null)

    useEffect(() => {
        if (!swiperEl.current) return

        const swiper = new Swiper(swiperEl.current, {
            modules: [Navigation, Pagination, Scrollbar],
            loop: true,
            slidesPerView: 1,
            spaceBetween: 20,
            pagination: {
                el: ".swiper-pagination",
                clickable: true,
            },
            navigation: {
                nextEl: ".swiper-button-next",
                prevEl: ".swiper-button-prev",
            },
            scrollbar: {
                el: ".swiper-scrollbar",
                draggable: true,
            },
            breakpoints: {
                768: {
                    slidesPerView: 2,
                },
                1024: {
                    slidesPerView: 3,
                },
            },
        })

        return () => {
            swiper.destroy(true, true)
        }
    }, [])

    return (
        <div id="testi" className="testimoials">
            <div className="text-light container my-5 d-flex flex-column justify-content-center align-items-center">
                <h1 className="mt-5 mb-2">Testimonials</h1>
                <p className="w-50 text-center my-3">Nulla dictum sem non eros euismod, eu placerat tortor lobortis. Suspendisse id velit eu libero pellentesque interdum. Etiam quis congue eros.

                </p>
            </div>
            <div>
                <div className="swiper h-auto" ref={swiperEl}>
                    <div className="swiper-wrapper my-5 ">
                        <div className="swiper-slide d-flex flex-column justify-content-center align-items-center">
                            <img className="test-img w-25 h-25 rounded-circle my-4" src="/src/assets/imgs/testimonial-img-01.jpg" alt="" />
                            <p className=" w-75 text-center text-light">This background image includes a semi-transparent overlay layer. This section also has a parallax image effect.</p>
                            <h6 className=" text-secondary">Catherine Win (Designer)</h6>
                        </div>
                        <div className="swiper-slide d-flex flex-column justify-content-center align-items-center">
                            <img className="test-img w-25 h-25 rounded-circle my-4" src="/src/assets/imgs/testimonial-img-02.jpg" alt="" />
                            <p className=" w-75 text-center text-light">Testimonial section comes with carousel items. You can use Infinite Loop HTML CSS template for your websites.</p>
                            <h6 className=" text-secondary">Dual Rocker (CEO)</h6>
                        </div>
                        <div className="swiper-slide d-flex flex-column justify-content-center align-items-center">
                            <img className="test-img w-25 h-25 rounded-circle my-4" src="/src/assets/imgs/testimonial-img-03.jpg" alt="" />
                            <p className=" w-75 text-center text-light">Nulla finibus ligula nec tortor convallis tincidunt. Interdum et malesuada fames ac ante ipsum primis in faucibus.</p>
                            <h6 className=" text-secondary">Sandar Soft (Marketing)</h6>
                        </div>
                        <div className="swiper-slide d-flex flex-column justify-content-center align-items-center">
                            <img className="test-img w-25 h-25 rounded-circle my-4" src="/src/assets/imgs/testimonial-img-04.jpg" alt="" />
                            <p className=" w-75 text-center text-light">Curabitur rutrum pharetra lobortis. Pellentesque vehicula, velit quis eleifend fermentum, erat arcu aliquet neque.</p>
                            <h6 className=" text-secondary">Oliva Htoo (Designer)</h6>
                        </div>
                        <div className="swiper-slide d-flex flex-column justify-content-center align-items-center">
                            <img className="test-img w-25 h-25 rounded-circle my-4" src="/src/assets/imgs/testimonial-img-02.jpg" alt="" />
                            <p className=" w-75 text-center text-light">Integer sit amet risus et erat imperdiet finibus. Nam lacus nunc, vulputate id ex eget, euismod auctor augue.</p>
                            <h6 className=" text-secondary">Jacob Joker (CTO)</h6>
                        </div>
                    </div>

                    <div className="swiper-pagination"></div>
                    <div className="swiper-button-prev"></div>
                    <div className="swiper-button-next"></div>
                </div>
            </div>
        </div>
    )
}
