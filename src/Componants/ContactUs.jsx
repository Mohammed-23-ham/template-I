import React from 'react'

export default function ContactUs() {
    return (
        <div id='contact' className='contact-us text-light d-flex flex-column justify-content-around align-items-center mt-5'>
            <div className="header d-flex flex-column justify-content-start my-5 align-items-center ">
                <h1 className='my-3'>Contact Us</h1>
                <p className='mx-5 my-2 text-center'>Proin enim orci, tincidunt quis suscipit in, placerat nec est. Vestibulum posuere faucibus posuere. Quisque aliquam velit eget leo blandit egestas. Nulla id posuere felis, quis tristique nulla.</p>
            </div>
            <div className="form-section mx-3 mx-md-5 d-flex flex-column flex-md-row justify-content-between gap-1">
                <div className="form-side mb-5 d-flex flex-column gap-5 justify-content-start align-items-center">
                    <form action="submit" className='d-flex flex-column gap-3 justify-content-start align-items-center'>
                        <input className='w-100 w-md-400 main-color input-group-text bg-transparent' type="text" placeholder='Your Name!' />
                        <input className='w-100 w-md-400 main-color input-group-text bg-transparent' type="email" placeholder='Your Email!' />
                        <textarea className='w-100 w-md-400 main-color input-group-text bg-transparent' placeholder='Your Massage!' name="" id=""></textarea>
                        <button className='btn border-1 bg-primary text-light' type='submit'>Submit</button>
                    </form>
                </div>
            <div className="info-side mx-3 mx-md-5 text-primary d-flex flex-column gap-1 justify-content-start align-items-start align-items-md-start">
                <div className="d-flex gap-3 fs-4"><span><i className="fas fa-comment"></i></span> <p>Chat Online!</p></div>
                <div className="d-flex gap-3 fs-4"><span><i className="fas fa-envelope"></i></span> <p>name@mail.com</p></div>
                <div className="d-flex gap-3 fs-4"><span><i className="fas fa-envelope"></i></span> <p>Location!</p></div>
                <div className="d-flex gap-3 fs-4"><span><i className="fas fa-phone"></i></span> <p>234-4-533-324234</p></div>
            </div>
            </div>
            <p className='footer border-top w-100 text-center p-1'>Copyright © 2020 Company Name . Designed by TOOPLATE</p>
        </div>
    )
}
