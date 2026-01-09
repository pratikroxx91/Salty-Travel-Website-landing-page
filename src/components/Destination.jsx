import React from 'react'

const Destination = () => {
    const cards = [
        {
            title: "Taj Mahal, Agra",
            photo: "/images/taj.jpg",
            description: "Historical Monument",
            price: "$89"
        },
        {
            title: "Machu Picchu, Peru",
            photo: "/images/machu.jpg",
            description: "Historical Monument",
            price: "$99"
        },
        {
            title: "The Grand Canyon, Arizona",
            photo: "/images/canyon.jpg",
            description: "Mountain Hiking Tour",
            price: "$70"
        },
        {
            title: "Yosemite National Park, California",
            photo: "/images/yosemite.jpg",
            description: "National Park",
            price: "$65"
        }
    ]
    return (
        <section>
            <div className='grid grid-cols-2 gap-8 mt-20 py-4'>
                <div className='space-y-6 py-4 px-6'>
                    <h1 className='font-semibold text-6xl'>Find a Popular Destination</h1>
                </div>
                <div className='flex justify-center items-center text-right gap-4'>
                    <button className='rounded-full h-14 w-14 border text-black text-2xl'>{'<'}</button>
                    <button className='rounded-full bg-black h-14 w-14 text-white text-2xl'>{'>'}</button>
                </div>
            </div>
            <div className='grid grid-cols-2 lg:grid-cols-4'>
                {cards.map((card, i) => (
                    <div key={i} className='flex justify-center my-8 px-4'>
                        <div className='bg-gray-100 p-4 rounded-lg border-2 border-gray-200 shadow-lg'>
                            <img src={card.photo} className='h-60 w-90 rounded-lg' />

                            <h4 className='font-semibold text-2xl mt-4'>{card.title}</h4>

                            <p className='text-gray-900 text-sm mt-4'>{card.description}</p>

                            <div className='my-6 flex justify-between'>
                                <h4><span className='font-bold text-2xl'>{card.price}</span> /Person</h4>
                                <button className='py-1 px-3 border rounded-full text-sm hover:bg-black hover:text-white'>Book Now</button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Destination
