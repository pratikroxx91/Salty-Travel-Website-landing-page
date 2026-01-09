import React from 'react'

const Testimonial = () => {
    return (
        <section id='testimonial' className='p-4 mt-30'>
            <div className='grid flex-col lg:grid-cols-2 gap-4'>
                <div className='flex justify-center'>
                    <img className='bg-[#EE8162] rounded-full' src="/images/guy.png" />
                </div>

                <div className='py-15 px-20'>
                    <div className='space-y-8'>
                        <h1 className='font-semibold sm:text-5xl md:text-6xl tracking-wider'>A Customer Said About Us:</h1>
                        <div className='bg-gray-100 p-8 rounded-lg'>
                            <p className='text-gray-600 text-xl'>Salty helped me a lot in finding the best place for our first outdoor adventure trip. They responded very quickly and gave me a detailed account of the place—its history, as well as its best features.</p>
                            <div className='mt-7 grid grid-cols-2'>
                                <div>
                                    <h4 className='font-semibold text-xl'>Andrew Sarma</h4>
                                    <span className='text-sm text-gray-600'>Entrepreneur</span>
                                </div>
                                <div className='flex justify-end items-center text-right gap-4'>
                                    <button className='rounded-full h-10 w-10 border text-black text-xl'>{'<'}</button>
                                    <button className='rounded-full bg-black h-10 w-10 text-white text-xl'>{'>'}</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Testimonial
