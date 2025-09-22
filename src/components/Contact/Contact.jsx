import React, { useState } from 'react';
import { UpdateFollower } from 'react-mouse-follower';
import { motion } from 'framer-motion';
import {
    FaPhone,
    FaEnvelope,
    FaMapMarkerAlt,
    FaClock,
    FaPaperPlane,
    FaUser,
    FaComment,
} from 'react-icons/fa';

const fadeUp = (delay) => ({
    hidden: { opacity: 0, y: 100, scale: 0.5 },
    show: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { duration: 0.5, delay, ease: 'easeInOut' }
    }
});

const contactInfo = [
    {
        id: 1,
        icon: <FaPhone />,
        title: "Phone Number",
        info: "+123-4567",
        subtitle: "Mon-Fri 9AM-6PM EST",
        bgColor: "#8b5958"
    },
    {
        id: 2,
        icon: <FaEnvelope />,
        title: "Email Address",
        info: "hello@gmail.com",
        subtitle: "Get response within 24hrs",
        bgColor: "#638153"
    },
    {
        id: 3,
        icon: <FaMapMarkerAlt />,
        title: "Office Location",
        info: "12 Street, Tech City",
        subtitle: "New York, NY 10001",
        bgColor: "#5d818c"
    },
    {
        id: 4,
        icon: <FaClock />,
        title: "Working Hours",
        info: "Monday - Friday",
        subtitle: "9:00 AM - 6:00 PM EST",
        bgColor: "#7c6a9a"
    }
];

const Contact = () => {
    



    return (
        <section id="contact" className='bg-gray-900 text-white py-16'>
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
                        <UpdateFollower mouseOptions={{
                            backgroundColor: "white",
                            zIndex: 9999,
                            followSpeed: 0.5,
                            rotate: -720,
                            scale: 10,
                            mixBlendMode: "difference",
                        }}>
                            <h2 className='text-3xl lg:text-5xl font-bold'>
                                Get In Touch
                            </h2>
                        </UpdateFollower>
                        <div className='flex items-center justify-center gap-4 mt-8'>
                            <div className='w-20 h-[1px] bg-white'></div>
                            <p className='uppercase text-sm text-white/80'>Let's start a conversation</p>
                            <div className='w-20 h-[1px] bg-white'></div>
                        </div>
                        <p className='text-white/70 max-w-2xl mx-auto mt-6'>
                            Have questions about our headphones? Need technical support? Or just want to say hello?
                            We'd love to hear from you. Our team is here to help!
                        </p>
                    </motion.div>
                </div>

                {/* Contact Info Cards */}
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16 items-stretch'>
                    {contactInfo.map((info, index) => (
                        <motion.div
                            key={info.id}
                            variants={fadeUp(0.3 + index * 0.1)}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true }}
                            className="h-full"
                        >
                            <UpdateFollower mouseOptions={{
                                backgroundColor: info.bgColor,
                                zIndex: 9999,
                                followSpeed: 0.5,
                                scale: 6,
                                text: "Contact Us",
                                textFontSize: "3px",
                            }}>
                                <div className='group bg-gray-800 p-6 rounded-lg hover:bg-gray-700 transition-all duration-300 cursor-pointer border border-gray-700 hover:border-gray-600 text-center flex flex-col h-full'>
                                    <div
                                        className='text-3xl mb-4 mx-auto w-fit group-hover:scale-110 transition-transform duration-300'
                                        style={{ color: info.bgColor }}
                                    >
                                        {info.icon}
                                    </div>
                                    <div className='space-y-2 flex-grow'>
                                        <h3 className='text-lg font-bold group-hover:text-white/90'>{info.title}</h3>
                                        <p className='text-white/80 font-semibold'>{info.info}</p>
                                        <p className='text-sm text-white/60'>{info.subtitle}</p>
                                    </div>
                                </div>
                            </UpdateFollower>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Contact;