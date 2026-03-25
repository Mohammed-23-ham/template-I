import React from 'react'

export default function Header({ scroll }) {

    const [menState, setMenState] = React.useState('d-none')
    const [iconState, seticonState] = React.useState('fas fa-bars')

    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
        // Close mobile menu after clicking
        setMenState('d-none');
        seticonState('fas fa-bars');
    }

    return (
        <>
            <div className={`header d-flex justify-content-between flex-row position-fixed w-100 fs-5 px-3 px-md-5 py-1 ${scroll ? 'bg-white main-color' : 'bg-transparent text-light'}`}>
                <span>Infinite Loop</span>
                <div className='d-flex gap-5'>
                    <span
                        onClick={() => {
                            setMenState(prev => (prev === 'd-none' ? 'd-flex' : 'd-none'))
                        
                            seticonState(prev => (prev === 'fas fa-bars' ? 'fas fa-bars-staggered' : 'fas fa-bars'))}}
                        className='menu-btn'
                    >
                        <i className={`${iconState} `}></i>
                    </span>
                    <div className='links gap-5'>
                        <a className='menu-item' href='#home' onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}>Home</a>
                        <a className='menu-item' href='#wwd' onClick={(e) => { e.preventDefault(); scrollToSection('wwd'); }}>What We Do</a>
                        <a className='menu-item' href='#testi' onClick={(e) => { e.preventDefault(); scrollToSection('testi'); }}>Testimonials</a>
                        <a className='menu-item' href='#gallery' onClick={(e) => { e.preventDefault(); scrollToSection('gallery'); }}>Gallery</a>
                        <a className='menu-item' href='#contact' onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}>Contact</a>
                    </div>
                </div>
            </div>
            <div className={`${menState} w-75 links-menu position-fixed top-0 end-0 bg-light p-2 rounded`}>
                <div className='h-100 d-flex flex-column justify-content-center align-content-end'>
                    <a href='#home' onClick={(e) => { e.preventDefault(); scrollToSection('home'); }} className='menu-item text-decoration-none'>Home</a>
                    <br />
                    <a href='#wwd' onClick={(e) => { e.preventDefault(); scrollToSection('wwd'); }} className='menu-item text-decoration-none'>What We Do</a>
                    <br />
                    <a href='#testi' onClick={(e) => { e.preventDefault(); scrollToSection('testi'); }} className='menu-item text-decoration-none'>Testimonials</a>
                    <br />
                    <a href='#gallery' onClick={(e) => { e.preventDefault(); scrollToSection('gallery'); }} className='menu-item text-decoration-none'>Gallery</a>
                    <br />
                    <a href='#contact' onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }} className='menu-item text-decoration-none'>Contact</a>
                    <br />
                </div>
            </div>
        </>
    )
}



