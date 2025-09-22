import React from 'react';
import { UpdateFollower } from 'react-mouse-follower';
import { motion } from 'framer-motion';
import { FaPlay, FaUsers, FaAward, FaHeadphones, FaGlobe } from 'react-icons/fa';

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

const statsData = [
    {
        id: 1,
        icon: <FaUsers />,
        number: "500K+",
        title: "Happy Customers",
        bgColor: "#8b5958"
    },
    {
        id: 2,
        icon: <FaHeadphones />,
        number: "50+",
        title: "Product Models",
        bgColor: "#638153"
    },
    {
        id: 3,
        icon: <FaGlobe />,
        number: "25+",
        title: "Countries Served",
        bgColor: "#5d818c"
    },
    {
        id: 4,
        icon: <FaAward />,
        number: "15+",
        title: "Industry Awards",
        bgColor: "#7c6a9a"
    }
];

const teamData = [
    {
        id: 1,
        name: "Anika Rahman",
        role: "Chief Executive Officer",
        image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=300&h=300&fit=crop&crop=face",
        bgColor: "#8b5958"
    },
    {
        id: 2,
        name: "Arifa Chowdhury",
        role: "Head of Engineering",
        image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=300&h=300&fit=crop&crop=face",
        bgColor: "#638153"
    },
    {
        id: 3,
        name: "Rafiq Hasan",
        role: "Design Director",
        image: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?w=300&h=300&fit=crop&crop=face",
        bgColor: "#5d818c"
    }
    

];

const About = () => {
    return (
        <section id="about" className='bg-gray-900 text-white py-16'>
            <div className="container mx-auto px-8 md:px-16 lg:px-24">

                {/* Team Section */}
                <div className='mb-16'>
                    <motion.div
                        variants={fadeUp(0.6)}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true }}
                        className='text-center mb-12'
                    >
                        <h3 className='text-2xl lg:text-3xl font-bold mb-4'>Meet Our Leadership</h3>
                        <p className='text-white/80 max-w-2xl mx-auto'>
                            The visionary minds behind Playing Market, dedicated to pushing the boundaries of audio innovation.
                        </p>
                    </motion.div>

                    <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
                        {teamData.map((member, index) => (
                            <motion.div
                                key={member.id}
                                variants={fadeUp(0.7 + index * 0.1)}
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true }}
                            >
                                <UpdateFollower
                                    mouseOptions={{
                                        backgroundColor: member.bgColor,
                                        zIndex: 9999,
                                        followSpeed: 0.5,
                                        scale: 6,
                                        text: "View Profile",
                                        textFontSize: "3px",
                                    }}
                                >
                                    <div className='group text-center cursor-pointer'>
                                        <div className='relative mb-6 mx-auto w-fit'>
                                            <img
                                                src={member.image}
                                                alt={member.name}
                                                className='w-32 h-32 rounded-full object-cover group-hover:scale-105 transition-transform duration-300 border-4 border-gray-700 group-hover:border-gray-600'
                                            />
                                            <div
                                                className='absolute -bottom-2 -right-2 w-8 h-8 rounded-full flex items-center justify-center'
                                                style={{ backgroundColor: member.bgColor }}
                                            >
                                                <div className='w-3 h-3 bg-white rounded-full'></div>
                                            </div>
                                        </div>
                                        <div className='space-y-2'>
                                            <h4 className='text-xl font-bold group-hover:text-white/90'>
                                                {member.name}
                                            </h4>
                                            <p
                                                className='text-sm font-medium'
                                                style={{ color: member.bgColor }}
                                            >
                                                {member.role}
                                            </p>
                                        </div>
                                    </div>
                                </UpdateFollower>
                            </motion.div>
                        ))}
                    </div>
                </div>
                {/* Stats Section */}
                <motion.div
                    variants={fadeUp(0.5)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className='mb-20'
                >
                    <div className='grid grid-cols-2 lg:grid-cols-4 gap-8'>
                        {statsData.map((stat, index) => (
                            <UpdateFollower
                                key={stat.id}
                                mouseOptions={{
                                    backgroundColor: stat.bgColor,
                                    zIndex: 9999,
                                    followSpeed: 0.5,
                                    scale: 6,
                                    text: stat.title,
                                    textFontSize: "3px",
                                }}
                            >
                                <div className='text-center group cursor-pointer'>
                                    <div
                                        className='text-3xl mb-4 mx-auto w-fit group-hover:scale-110 transition-transform duration-300'
                                        style={{ color: stat.bgColor }}
                                    >
                                        {stat.icon}
                                    </div>
                                    <div className='space-y-2'>
                                        <h4 className='text-2xl lg:text-3xl font-bold group-hover:text-white/90'>
                                            {stat.number}
                                        </h4>
                                        <p className='text-sm text-white/70 group-hover:text-white/80 uppercase tracking-wide'>
                                            {stat.title}
                                        </p>
                                    </div>
                                </div>
                            </UpdateFollower>
                        ))}
                    </div>
                </motion.div>


            </div>
        </section>
    );
};

export default About;