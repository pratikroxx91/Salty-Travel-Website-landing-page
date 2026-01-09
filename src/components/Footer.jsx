import React from 'react'

const Footer = () => {
    return (
        <section className='mt-20 py-10'>
            <div className='grid grid-cols-5 gap-15'>
                <div className="flex flex-col space-y-6 md:pr-20 items-center md:items-start text-center md:text-left">

                    <div className="flex items-center gap-2">
                        <img src="/logo/Union.png" alt="Salty logo" />
                        <h4 className="font-semibold">Salty</h4>
                    </div>
                    <p className="text-gray-600">
                        Enjoy the touring with Salty
                    </p>
                    <div className="flex justify-center md:justify-start gap-4">
                        <button className="h-10 w-10 border rounded-full flex items-center justify-center hover:bg-gray-100 transition">
                            <img src="/icons/fb.jpg" alt="Facebook" />
                        </button>
                        <button className="h-10 w-10 border rounded-full flex items-center justify-center hover:bg-gray-100 transition">
                            <img src="/icons/twitter.jpg" alt="Twitter" />
                        </button>
                        <button className="h-10 w-10 border rounded-full flex items-center justify-center hover:bg-gray-100 transition">
                            <img src="/icons/insta.jpg" alt="Instagram" />
                        </button>
                    </div>

                </div>

                <div className='flex-col space-y-6'>
                    <h4 className='font-semibold text-lg'>Resources</h4>
                    <ul className='text-sm space-y-4'>
                        <li><a href="">Download</a></li>
                        <li><a href="">Help Center</a></li>
                        <li><a href="">Guide Book</a></li>
                        <li><a href="">App Directory</a></li>
                    </ul>
                </div>
                <div className='flex-col space-y-6'>
                    <h4 className='font-semibold text-lg'>Travellers</h4>
                    <ul className='text-sm space-y-4'>
                        <li><a href="">Why Travellers</a></li>
                        <li><a href="">Enterprise</a></li>
                        <li><a href="">Customer Stories</a></li>
                        <li><a href="">Instagram Post</a></li>
                    </ul>
                </div>
                <div className='flex-col space-y-6'>
                    <h4 className='font-semibold text-lg'>Company</h4>
                    <ul className='text-sm space-y-4'>
                        <li><a href="">About Us</a></li>
                        <li><a href="">Travelling</a></li>
                        <li><a href="">Our Success</a></li>
                        <li><a href="">Information</a></li>
                    </ul>
                </div>
                <div className='flex-col space-y-6'>
                    <h4 className='font-semibold text-lg'>Get App</h4>
                    <ul className='text-sm space-y-4'>
                        <li><a href="">App Store</a></li>
                        <li><a href="">Google Play Store</a></li>
                    </ul>
                </div>
            </div>
        </section>
    )
}

export default Footer
