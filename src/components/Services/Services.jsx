import React from 'react';
import { UpdateFollower } from 'react-mouse-follower';
import { motion } from 'framer-motion';
import { FaShippingFast, FaHeadphones, FaShieldAlt, FaUndoAlt } from 'react-icons/fa';

const fadeUp = (delay) => {
    return {
        hidden: {
            opacity: 0,
            y: 100,
            scale: 0.5,
        },
        show: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: {
                duration: 0.5,
                delay: delay,
                ease: 'easeInOut',
            },
        },
    };
};

const servicesData = [
    {
        id: 1,
        icon: <FaShippingFast />,
        title: "Free Shipping",
        subtitle: "Free shipping on all orders above $99. Fast and reliable delivery worldwide.",
        bgColor: "#8b5958"
    },
    {
        id: 2,
        icon: <FaHeadphones />,
        title: "24/7 Support",
        subtitle: "Get instant help anytime with our dedicated customer support team.",
        bgColor: "#638153"
    },
    {
        id: 3,
        icon: <FaShieldAlt />,
        title: "Secure Payment",
        subtitle: "Your transactions are protected with advanced encryption technology.",
        bgColor: "#5d818c"
    },
    {
        id: 4,
        icon: <FaUndoAlt />,
        title: "Easy Returns",
        subtitle: "30-day hassle-free return policy. No questions asked guarantee.",
        bgColor: "#7c6a9a"
    }
];

const Services = () => {
    return (
        <section id="services" className='bg-gray-900 text-white py-16'>
            <div className="container mx-auto px-8 md:px-16 lg:px-24">
                {/* Section Header */}
                <div className='text-center mb-16'>
                    <motion.div
                        variants={fadeUp(0.2)}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true }}
                        className='space-y-4'
                    >
                        <UpdateFollower
                            mouseOptions={{
                                backgroundColor: "white",
                                zIndex: 9999,
                                followSpeed: 0.5,
                                rotate: -720,
                                scale: 10,
                                mixBlendMode: "difference",
                            }}
                        >
                            <h2 className='text-3xl lg:text-5xl font-bold'>
                                Our Services
                            </h2>
                        </UpdateFollower>
                        <div className='flex items-center justify-center gap-4 mt-8'>
                            <div className='w-20 h-[1px] bg-white'></div>
                            <p className='uppercase text-sm text-white/80'>Why choose us</p>
                            <div className='w-20 h-[1px] bg-white'></div>
                        </div>
                    </motion.div>
                </div>

                {/* Services Grid */}
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8'>
                    {servicesData.map((service, index) => (
                        <motion.div
                            key={service.id}
                            variants={fadeUp(0.3 + index * 0.1)}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true }}
                        >
                            <UpdateFollower
                                mouseOptions={{
                                    backgroundColor: service.bgColor,
                                    zIndex: 9999,
                                    followSpeed: 0.5,
                                    scale: 6,
                                    text: "Learn More",
                                    textFontSize: "3px",
                                }}
                            >
                                <div className='group bg-gray-800 p-8 rounded-lg hover:bg-gray-700 transition-all duration-300 cursor-pointer border border-gray-700 hover:border-gray-600'>
                                    {/* Icon */}
                                    <div 
                                        className='text-4xl mb-6 group-hover:scale-110 transition-transform duration-300'
                                        style={{ color: service.bgColor }}
                                    >
                                        {service.icon}
                                    </div>
                                    
                                    {/* Content */}
                                    <div className='space-y-4'>
                                        <h3 className='text-xl font-bold group-hover:text-white/90'>
                                            {service.title}
                                        </h3>
                                        <p className='text-sm text-white/70 leading-relaxed group-hover:text-white/80'>
                                            {service.subtitle}
                                        </p>
                                    </div>

                                    {/* Hover Indicator */}
                                    <div className='mt-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300'>
                                        <div 
                                            className='w-12 h-[2px] rounded-full'
                                            style={{ backgroundColor: service.bgColor }}
                                        ></div>
                                    </div>
                                </div>
                            </UpdateFollower>
                        </motion.div>
                    ))}
                </div>

                {/* Bottom CTA Section */}
                <motion.div
                    variants={fadeUp(0.8)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className='text-center mt-16'
                >
                    <UpdateFollower
                        mouseOptions={{
                            backgroundColor: "#8b5958",
                            zIndex: 9999,
                            followSpeed: 0.5,
                            rotate: -720,
                            scale: 6,
                        }}
                    >
                        <button 
                            className='px-8 py-3 font-normal rounded-sm hover:scale-105 transition-transform duration-300'
                            style={{ backgroundColor: "#8b5958" }}
                        >
                            Explore All Services
                        </button>
                    </UpdateFollower>
                </motion.div>
            </div>
        </section>
    );
};

export default Services;