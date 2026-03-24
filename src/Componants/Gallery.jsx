import { useEffect, useRef } from "react"
import Swiper from "swiper"
import { Autoplay, Pagination } from "swiper/modules"
import "swiper/css"
import "swiper/css/pagination"
import img01 from "../assets/imgs/gallery-img-01.jpg"
import img03 from "../assets/imgs/gallery-img-03.jpg"
import img04 from "../assets/imgs/gallery-img-04.jpg"
import img05 from "../assets/imgs/gallery-img-05.jpg"
import img06 from "../assets/imgs/gallery-img-06.jpg"

export default function Gallery() {

    const swiperEl = useRef(null)

    useEffect(() => {
        if (!swiperEl.current) return

        const swiper = new Swiper(swiperEl.current, {
            modules: [Autoplay, Pagination],
            loop: false,
            resistance: true,
            resistanceRatio: 0.5,
            pagination: {
                el: ".swiper-pagination",
                clickable: true,
            },
            breakpoints: {
                320: {
                    slidesPerView: 2,
                    spaceBetween: 10,
                },
                578: {
                    slidesPerView: 2,
                    spaceBetween: 10,
                },
                768: {
                    slidesPerView: 3,
                    spaceBetween: 10,
                },
                1024: {
                    slidesPerView: 3,
                    spaceBetween: 20,
                },
            },
        })

        return () => {
            swiper.destroy(true, true)
        }
    }, [])

    return (
        <div id="gallery" className="d-flex justify-content-center align-items-center flex-column">
            <div className="info d-flex flex-column my-5 justify-content-center align-items-center bg-light">
                <h1 className='mb-4 main-color'>Gallery</h1>
                <p className="text-center w-75 text-secondary">Praesent sed pharetra lorem, blandit convallis mi. Aenean ornare elit ac metus lacinia, sed iaculis nibh semper. Pellentesque est urna, lobortis eu arcu a, aliquet tristique urna.</p>
            </div>
            <div className="swiper" ref={swiperEl}>
                <div className="swiper-wrapper">
                <div className="swiper-slide my-5">
                    <div className="gallery-img" style={{backgroundImage: `url(${img01})`, backgroundSize: 'cover', backgroundPosition: 'center', width: '220px', height: '250px'}}></div>
                    <div className="after-img  d-flex justify-content-center align-items-end" style={{position: 'relative',  width: '220px', height: '250px'}}>
                        <span className=" d-flex justify-content-center align-items-end w-100 ">
                            <h4 className=" border-bottom border-5 border-primary w-100 text-center text-light">qqq</h4>
                        </span>
                    </div>
                </div>
                <div className="swiper-slide my-5">
                    <div className="gallery-img" style={{backgroundImage: `url(${img05})`, backgroundSize: 'cover', backgroundPosition: 'center', width: '220px', height: '250px'}}></div>
                    <div className="after-img  d-flex justify-content-center align-items-end" style={{position: 'relative',  width: '220px', height: '250px'}}>
                        <span className=" d-flex justify-content-center align-items-end w-100 ">
                            <h4 className=" border-bottom border-5 border-primary w-100 text-center text-light">qqq</h4>
                        </span>
                    </div>
                </div>
                <div className="swiper-slide my-5">
                    <div className="gallery-img" style={{backgroundImage: `url(${img03})`, backgroundSize: 'cover', backgroundPosition: 'center', width: '220px', height: '250px'}}></div>
                    <div className="after-img  d-flex justify-content-center align-items-end" style={{position: 'relative',  width: '220px', height: '250px'}}>
                        <span className=" d-flex justify-content-center align-items-end w-100 ">
                            <h4 className=" border-bottom border-5 border-primary w-100 text-center text-light">qqq</h4>
                        </span>
                    </div>
                </div>
                <div className="swiper-slide my-5">
                    <div className="gallery-img" style={{backgroundImage: `url(${img04})`, backgroundSize: 'cover', backgroundPosition: 'center', width: '220px', height: '250px'}}></div>
                    <div className="after-img  d-flex justify-content-center align-items-end" style={{position: 'relative',  width: '220px', height: '250px'}}>
                        <span className=" d-flex justify-content-center align-items-end w-100 ">
                            <h4 className=" border-bottom border-5 border-primary w-100 text-center text-light">qqq</h4>
                        </span>
                    </div>
                </div>
                <div className="swiper-slide my-5">
                    <div className="gallery-img" style={{backgroundImage: `url(${img05})`, backgroundSize: 'cover', backgroundPosition: 'center', width: '220px', height: '250px'}}></div>
                    <div className="after-img  d-flex justify-content-center align-items-end" style={{position: 'relative',  width: '220px', height: '250px'}}>
                        <span className=" d-flex justify-content-center align-items-end w-100 ">
                            <h4 className=" border-bottom border-5 border-primary w-100 text-center text-light">qqq</h4>
                        </span>
                    </div>
                </div>
                <div className="swiper-slide my-5">
                    <div className="gallery-img" style={{backgroundImage: `url(${img06})`, backgroundSize: 'cover', backgroundPosition: 'center', width: '220px', height: '250px'}}></div>
                    <div className="after-img  d-flex justify-content-center align-items-end" style={{position: 'relative',  width: '220px', height: '250px'}}>
                        <span className=" d-flex justify-content-center align-items-end w-100 ">
                            <h4 className=" border-bottom border-5 border-primary w-100 text-center text-light">qqq</h4>
                        </span>
                    </div>
                </div>
                <div className="swiper-slide my-5">
                    <div className="gallery-img" style={{backgroundImage: `url(${img01})`, backgroundSize: 'cover', backgroundPosition: 'center', width: '220px', height: '250px'}}></div>
                    <div className="after-img  d-flex justify-content-center align-items-end" style={{position: 'relative',  width: '220px', height: '250px'}}>
                        <span className=" d-flex justify-content-center align-items-end w-100 ">
                            <h4 className=" border-bottom border-5 border-primary w-100 text-center text-light">qqq</h4>
                        </span>
                    </div>
                </div>
                <div className="swiper-slide my-5">
                    <div className="gallery-img" style={{backgroundImage: `url(${img04})`, backgroundSize: 'cover', backgroundPosition: 'center', width: '220px', height: '250px'}}></div>
                    <div className="after-img  d-flex justify-content-center align-items-end" style={{position: 'relative',  width: '220px', height: '250px'}}>
                        <span className=" d-flex justify-content-center align-items-end w-100 ">
                            <h4 className=" border-bottom border-5 border-primary w-100 text-center text-light">qqq</h4>
                        </span>
                    </div>
                </div>
                <div className="swiper-slide my-5">
                    <div className="gallery-img" style={{backgroundImage: `url(${img03})`, backgroundSize: 'cover', backgroundPosition: 'center', width: '220px', height: '250px'}}></div>
                    <div className="after-img  d-flex justify-content-center align-items-end" style={{position: 'relative',  width: '220px', height: '250px'}}>
                        <span className=" d-flex justify-content-center align-items-end w-100 ">
                            <h4 className=" border-bottom border-5 border-primary w-100 text-center text-light">qqq</h4>
                        </span>
                    </div>
                </div>
                <div className="swiper-slide my-5">
                    <div className="gallery-img" style={{backgroundImage: `url(${img06})`, backgroundSize: 'cover', backgroundPosition: 'center', width: '220px', height: '250px'}}></div>
                    <div className="after-img  d-flex justify-content-center align-items-end" style={{position: 'relative',  width: '220px', height: '250px'}}>
                        <span className=" d-flex justify-content-center align-items-end w-100 ">
                            <h4 className=" border-bottom border-5 border-primary w-100 text-center text-light">qqq</h4>
                        </span>
                    </div>
                </div>
                <div className="swiper-slide my-5">
                    <div className="gallery-img" style={{backgroundImage: `url(${img01})`, backgroundSize: 'cover', backgroundPosition: 'center', width: '220px', height: '250px'}}></div>
                    <div className="after-img  d-flex justify-content-center align-items-end" style={{position: 'relative',  width: '220px', height: '250px'}}>
                        <span className=" d-flex justify-content-center align-items-end w-100 ">
                            <h4 className=" border-bottom border-5 border-primary w-100 text-center text-light">qqq</h4>
                        </span>
                    </div>
                </div>
                </div>
            </div>
        </div>
    )
}
