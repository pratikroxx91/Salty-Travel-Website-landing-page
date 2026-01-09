import React from 'react'

const Categories = () => {
    const cards = [
        {
            type: "Beach",
            photo: "/images/beach.jpg"
        },
        {
            type: "Desert",
            photo: "/images/desert.jpg"
        },
        {
            type: "Mountain",
            photo: "/images/mountain.jpg"
        },
        {
            type: "Temple",
            photo: "/images/temple.jpg"
        },
        {
            type: "Tower",
            photo: "/images/tower.jpg"
        },
        {
            type: "Pyramid",
            photo: "/images/pyramid.jpg"
        }

    ]
    return (
        <>
            <section>
                <div className='grid grid-cols-2 gap-8 mt-20 py-4'>
                    <div className='space-y-6 px-6'>
                        <h1 className='font-bold text-6xl'>Categories</h1>
                        <p className='w-1/2'>Here are lots of interesting destinations to visit, but don’t be confused—they’re already grouped by category.</p>
                    </div>
                    <div className='flex justify-center items-center text-right gap-4'>
                        <button className='rounded-full h-14 w-14 border text-black text-2xl'>{'<'}</button>
                        <button className='rounded-full bg-black h-14 w-14 text-white text-2xl'>{'>'}</button>
                    </div>
                </div>
                <div className='grid sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 mt-10'>
                    {cards.map((card, i) => (
                        <div key={i} className='flex justify-center'>
                            <div>
                                <div className='relative group'>
                                    <img src={card.photo} className='h-58 w-46 rounded-full' />
                                    <div className="absolute inset-0 bg-black/50 rounded-full opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300">
                                        <span className="text-white text-xl font-semibold tracking-wider">Visit</span>
                                    </div>
                                </div>
                                <h4 className='text-center font-semibold text-2xl mt-4'>{card.type}</h4>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </>
    )
}

export default Categories

