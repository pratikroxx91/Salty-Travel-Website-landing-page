import React from 'react'

const Experience = () => {
    return (
        <section
            id="experience"
            className="px-4 py-12 sm:px-6 lg:p-8 lg:mt-30"
        >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-4 items-center">
                <div className="relative flex justify-center">
                    <img
                        src="/images/pic2.png"
                        alt=""
                        className="max-w-xs sm:max-w-sm lg:max-w-none"
                    />
                    <img
                        src="/images/card1.png"
                        alt=""
                        className="
                            absolute
                            top-10 left-4
                            sm:top-20 sm:left-10
                            w-28 sm:w-36 lg:w-auto
                            hidden lg:block
                            "
                    />
                    <img
                        src="/images/card2.png"
                        alt=""
                        className="
                            absolute
                            bottom-0 right-4
                            sm:bottom-2 sm:right-10
                            w-28 sm:w-36 lg:w-auto
                            hidden lg:block
                        "
                    />
                </div>

                <div className="px-2 sm:px-6 lg:py-15 lg:px-20">
                    <div className="space-y-6 lg:space-y-8">

                        <h4 className="tracking-widest font-semibold text-[#F66F4D] text-base sm:text-lg lg:text-xl">
                            Our Experience
                        </h4>

                        <h1 className="font-semibold tracking-wider text-3xl sm:text-4xl lg:text-6xl">
                            Our Stories Have Adventures
                        </h1>

                        <p className="text-sm sm:text-base text-gray-600">
                            We are experienced in bringing adventures to stay their journey,
                            with all outdoor destinations in the world as our specialties.
                            Start your adventure now! Nature has already called you!
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            <div className="bg-gray-200 rounded-lg flex flex-col justify-center items-center space-y-2 py-8 px-6">
                                <span className="text-3xl lg:text-4xl text-red-400 font-bold">
                                    12K+
                                </span>
                                <p className="text-center text-sm text-gray-500">
                                    Successful Bookings
                                </p>
                            </div>

                            <div className="bg-gray-200 rounded-lg flex flex-col justify-center items-center space-y-2 py-8 px-6">
                                <span className="text-3xl lg:text-4xl text-red-400 font-bold">
                                    16+
                                </span>
                                <p className="text-center text-sm text-gray-500">
                                    Awards & Accolades
                                </p>
                            </div>

                            <div className="bg-gray-200 rounded-lg flex flex-col justify-center items-center space-y-2 py-8 px-6">
                                <span className="text-3xl lg:text-4xl text-red-400 font-bold">
                                    20+
                                </span>
                                <p className="text-center text-sm text-gray-500">
                                    Years of Experience
                                </p>
                            </div>
                        </div>

                    </div>
                </div>

            </div>
        </section>
    )
}

export default Experience
