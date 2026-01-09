import React from 'react'

const Newsletter = () => {
    return (
        <section id='newsletter' className='flex justify-center mt-30'>
            <div className='w-full bg-[#FFD482] p-20 rounded-2xl'>
                <div className='flex flex-col justify-center items-center text-center space-y-4'>
                    <h2 className='font-semibold text-4xl'>Sign up to our newsletter</h2>
                    <p className='text-gray-600'>Recieve latest news, update, and many other things every week.</p>

                    <div class="relative flex items-center mt-10">
                        <input
                            type="email"
                            placeholder="Enter your email address"
                            className="w-125 py-4 px-8 pl-4 pr-20 bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                        <button
                            type="submit"
                            class="absolute right-1 top-1/2 transform -translate-y-1/2 bg-[#F66F4D] hover:bg-[#ec957f] text-white font-semibold py-1.5 px-4 rounded-md transition duration-200"
                        >
                            Sign Up
                        </button>
                    </div>
                </div>
            </div>

        </section>
    )
}

export default Newsletter
