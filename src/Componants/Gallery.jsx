import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from "swiper/modules"
import "swiper/css"
import "swiper/css/pagination"
import img01 from "../assets/imgs/gallery-img-01.jpg"
import img03 from "../assets/imgs/gallery-img-03.jpg"
import img04 from "../assets/imgs/gallery-img-04.jpg"
import img05 from "../assets/imgs/gallery-img-05.jpg"
import img06 from "../assets/imgs/gallery-img-06.jpg"

export default function Gallery() {

    return (
        <div id="gallery" className="d-flex justify-content-center align-items-center flex-column w-100">
            <>
            <div className="info d-flex flex-column my-5 justify-content-center align-items-center bg-light w-100">
                <h1 className='mb-4 main-color'>Gallery</h1>
                <p className="text-center w-75 text-secondary">Praesent sed pharetra lorem, blandit convallis mi. Aenean ornare elit ac metus lacinia, sed iaculis nibh semper. Pellentesque est urna, lobortis eu arcu a, aliquet tristique urna.</p>
            </div>
            <Swiper
                className="w-100"
                modules={[Autoplay, Pagination]}
                loop={false}
                centeredSlides={false}
                watchOverflow={true}
                roundLengths={true}
                resistance={true}
                resistanceRatio={0.85}
                speed={450}
                simulateTouch={true}
                pagination={{ clickable: true, dynamicBullets: false }}
                breakpoints={{
                    320: {
                        slidesPerView: 1,
                        slidesPerGroup: 1,
                        spaceBetween: 16,
                    },
                    578: {
                        slidesPerView: 2,
                        slidesPerGroup: 2,
                        spaceBetween: 18,
                    },
                    768: {
                        slidesPerView: 3,
                        slidesPerGroup: 3,
                        spaceBetween: 20,
                    },
                    1024: {
                        slidesPerView: 3,
                        slidesPerGroup: 3,
                        spaceBetween: 24,
                    },
                    1280: {
                        slidesPerView: 4,
                        slidesPerGroup: 4,
                        spaceBetween: 24,
                    },
                }}
            >
                <SwiperSlide>
                    <div className="position-relative me-3" style={{maxWidth: '100%'}}>
                        <div className="gallery-img" style={{backgroundImage: `url(${img01})`, backgroundSize: 'cover', backgroundPosition: 'center', width: '100%', height: '250px'}}></div>
                        <div className="after-img position-absolute top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-end" style={{background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)'}}>
                            <h4 className="text-center text-light mb-3">Project 1</h4>
                        </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide className="my-5">
                    <div className="position-relative">
                        <div className="gallery-img" style={{backgroundImage: `url(${img05})`, backgroundSize: 'cover', backgroundPosition: 'center', width: '100%', height: '250px'}}></div>
                        <div className="after-img position-absolute top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-end" style={{background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)'}}>
                            <h4 className="text-center text-light mb-3">Project 2</h4>
                        </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide className="my-5">
                    <div className="position-relative">
                        <div className="gallery-img" style={{backgroundImage: `url(${img03})`, backgroundSize: 'cover', backgroundPosition: 'center', width: '100%', height: '250px'}}></div>
                        <div className="after-img position-absolute top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-end" style={{background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)'}}>
                            <h4 className="text-center text-light mb-3">Project 3</h4>
                        </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide className="my-5">
                    <div className="position-relative">
                        <div className="gallery-img" style={{backgroundImage: `url(${img04})`, backgroundSize: 'cover', backgroundPosition: 'center', width: '100%', height: '250px'}}></div>
                        <div className="after-img position-absolute top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-end" style={{background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)'}}>
                            <h4 className="text-center text-light mb-3">Project 4</h4>
                        </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide className="my-5">
                    <div className="position-relative">
                        <div className="gallery-img" style={{backgroundImage: `url(${img05})`, backgroundSize: 'cover', backgroundPosition: 'center', width: '100%', height: '250px'}}></div>
                        <div className="after-img position-absolute top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-end" style={{background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)'}}>
                            <h4 className="text-center text-light mb-3">Project 5</h4>
                        </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide className="my-5">
                    <div className="position-relative">
                        <div className="gallery-img" style={{backgroundImage: `url(${img06})`, backgroundSize: 'cover', backgroundPosition: 'center', width: '100%', height: '250px'}}></div>
                        <div className="after-img position-absolute top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-end" style={{background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)'}}>
                            <h4 className="text-center text-light mb-3">Project 6</h4>
                        </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide className="my-5">
                    <div className="position-relative">
                        <div className="gallery-img" style={{backgroundImage: `url(${img01})`, backgroundSize: 'cover', backgroundPosition: 'center', width: '100%', height: '250px'}}></div>
                        <div className="after-img position-absolute top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-end" style={{background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)'}}>
                            <h4 className="text-center text-light mb-3">Project 7</h4>
                        </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide className="my-5">
                    <div className="position-relative">
                        <div className="gallery-img" style={{backgroundImage: `url(${img04})`, backgroundSize: 'cover', backgroundPosition: 'center', width: '100%', height: '250px'}}></div>
                        <div className="after-img position-absolute top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-end" style={{background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)'}}>
                            <h4 className="text-center text-light mb-3">Project 8</h4>
                        </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide className="my-5">
                    <div className="position-relative">
                        <div className="gallery-img" style={{backgroundImage: `url(${img03})`, backgroundSize: 'cover', backgroundPosition: 'center', width: '100%', height: '250px'}}></div>
                        <div className="after-img position-absolute top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-end" style={{background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)'}}>
                            <h4 className="text-center text-light mb-3">Project 9</h4>
                        </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide className="my-5">
                    <div className="position-relative">
                        <div className="gallery-img" style={{backgroundImage: `url(${img06})`, backgroundSize: 'cover', backgroundPosition: 'center', width: '100%', height: '250px'}}></div>
                        <div className="after-img position-absolute top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-end" style={{background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)'}}>
                            <h4 className="text-center text-light mb-3">Project 10</h4>
                        </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide className="my-5">
                    <div className="position-relative">
                        <div className="gallery-img" style={{backgroundImage: `url(${img03})`, backgroundSize: 'cover', backgroundPosition: 'center', width: '100%', height: '250px'}}></div>
                        <div className="after-img position-absolute top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-end" style={{background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)'}}>
                            <h4 className="text-center text-light mb-3">Project 11</h4>
                        </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide className="my-5">
                    <div className="position-relative">
                        <div className="gallery-img" style={{backgroundImage: `url(${img03})`, backgroundSize: 'cover', backgroundPosition: 'center', width: '100%', height: '250px'}}></div>
                        <div className="after-img position-absolute top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-end" style={{background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)'}}>
                            <h4 className="text-center text-light mb-3">Project 12</h4>
                        </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide className="my-5">
                    <div className="position-relative">
                        <div className="gallery-img" style={{backgroundImage: `url(${img05})`, backgroundSize: 'cover', backgroundPosition: 'center', width: '100%', height: '250px'}}></div>
                        <div className="after-img position-absolute top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-end" style={{background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)'}}>
                            <h4 className="text-center text-light mb-3">Project 13</h4>
                        </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide className="my-5">
                    <div className="position-relative">
                        <div className="gallery-img" style={{backgroundImage: `url(${img01})`, backgroundSize: 'cover', backgroundPosition: 'center', width: '100%', height: '250px'}}></div>
                        <div className="after-img position-absolute top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-end" style={{background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)'}}>
                            <h4 className="text-center text-light mb-3">Project 14</h4>
                        </div>
                    </div>
                </SwiperSlide>
                </Swiper>
            </>
        </div>
    )
}
