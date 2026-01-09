import { useState } from "react";

const Navbar = () => {
    const navLinks = [
        { name: "Home", href: "#home" },
        { name: "Experience", href: "#experience" },
        { name: "Testimonial", href: "#testimonial" },
        { name: "Newsletter", href: "#newsletter" },
    ];

    const [isOpen, setIsOpen] = useState(false);

    return (
        <section>
            <nav className="fixed top-0 left-0 w-full z-50 py-2 bg-white">
                <div className="flex justify-between items-center px-4">


                    <div className="flex items-center gap-2">
                        <img src="/logo/Union.png" />
                        <h4 className="font-semibold">Salty</h4>
                    </div>


                    <ul className="hidden md:flex gap-8">
                        {navLinks.map((link, i) => (
                            <li key={i} className="relative group">
                                <a href={link.href} className="text-gray-700">
                                    {link.name}
                                </a>
                                <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-orange-500 transition-all duration-300 group-hover:w-full" />
                            </li>
                        ))}
                    </ul>


                    <a className="hidden md:flex items-center gap-2 py-3 px-9 rounded-full font-semibold border-2 border-[#F66F4D] text-[#F66F4D] hover:bg-[#F66F4D] hover:text-white">
                        Book Now
                        <img className="h-4 w-4" src="/icons/Vector.jpg" />
                    </a>

                    {/* Mobile Toggle */}
                    <button
                        className="md:hidden text-2xl"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        ☰
                    </button>
                </div>


                <div
                    className={`md:hidden overflow-hidden bg-black transition-all duration-300 ${isOpen ? "max-h-64" : "max-h-0"
                        }`}
                >
                    <ul className="flex flex-col gap-4 px-4 pt-4">
                        {navLinks.map((link, i) => (
                            <li key={i}>
                                <a
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className="block text-white"
                                >
                                    {link.name}
                                </a>
                            </li>
                        ))}
                        <a className="mt-2 py-3 px-6 text-center rounded-full border-2 border-[#F66F4D] text-[#F66F4D]">
                            Book Now
                        </a>
                    </ul>
                </div>
            </nav>
        </section>
    );
};

export default Navbar;
