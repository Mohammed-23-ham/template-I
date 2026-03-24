import React from 'react'

export default function Home() {

    const scrollToBottom = () => {
        const element = document.getElementById('contact');
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    }

  return (
    <>
    <div id='home' className='home d-flex justify-content-center flex-column align-items-center text-light'>
        <h1>Infinite Loop</h1>
        <span className='home-text text-center'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Numquam, soluta.</span>
        <span className='arrow-span' onClick={scrollToBottom} style={{ cursor: 'pointer' }}><i className="fas fa-arrow-down arrow-icon"></i></span>
    </div>
    </>
  )
}
