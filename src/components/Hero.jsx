import React from 'react'

const Hero = () => {
    return (
        <>
            <section id='home' className='mt-25'>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-8 mt-15'>
                    <div className='flex flex-col px-4 py-12 space-y-6 text-center lg:text-left'>
                        <h1 className='font-bold text-xl sm:text-4xl md:text-5xl lg:text-7xl tracking-wide'>Discover the Best Lovely Places</h1>
                        <p className='text-xl'>Plan and book your perfect trip with expert advice, travel tips, destination information and inspiration from us.</p>

                        <div className='flex justify-center gap-4'>
                            <input type="text" placeholder="Enter Location" className="input border-orange-600 outline-orange-600" />
                            <input type="date" className="input border-orange-600 outline-orange-600" />
                        </div>

                        <button className='bg-orange-500 hover:bg-orange-600 rounded-full w-full py-4 text-white text-xl font-bold'>Search</button>

                    </div>
                    <div className='flex justify-center items-center'>
                        <img src="/images/pic1.jpg" alt="" />
                    </div>
                </div>
            </section>
        </>
    )
}

export default Hero
