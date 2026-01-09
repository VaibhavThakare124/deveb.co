import React from 'react'
import LandingPageThreeScene from './landingPage'

const App = () => {
  return (
    <div className='w-full'>

      <nav className='w-full flex justify-between items-center px-32 py-10 fixed top-0 left-0 '>
        <h3 className='tracking-tight'>devb.co</h3>

        <div className='flex gap-10 justify-between items-center'>
          <a className='text-sm' href="#home">Home</a>
          <a className='text-sm' href="#about">About</a>
          <a className='text-sm' href="#Services">Services</a>
          <a className='text-sm' href="#Contact">Contact</a>

        </div>
      </nav>

      <div className='landing w-full h-[200vh] '>
        {/* <div className='w-full h-full sticky top-0 left-0'>

        </div> */}

          <h1 className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-7xl font-bold tracking-tighter whitespace-nowrap'>Design . Develop . Deploy</h1>
          <p className='opacity-0 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none text-2xl text-center tracking-tight leading-loose'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores sed ab quod ducimus aliquid nulla voluptatem quibusdam praesentium tempora amet ullam corrupti culpa, eveniet vel commodi, modi optio sunt, voluptate accusantium dolores.
          </p>
      <LandingPageThreeScene/>        
      </div>
      <div className='w-full h-screen bg-white'></div>
    </div>
  )
}

export default App
