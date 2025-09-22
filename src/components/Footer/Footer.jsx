import React from 'react';
import { UpdateFollower } from 'react-mouse-follower';
import { motion } from 'framer-motion';
import { 
    FaFacebook, 
    FaTwitter, 
    FaInstagram, 
    FaLinkedin, 
    FaYoutube,
    FaPhone, 
    FaEnvelope, 
    FaMapMarkerAlt,
    FaArrowUp,
    FaHeart,
    FaHeadphones,
    FaMusic,
    FaPlay
} from 'react-icons/fa';

const fadeUp = (delay) => {
    return {
        hidden: {
            opacity: 0,
            y: 50,
        },
        show: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.5,
                delay: delay,
                ease: 'easeInOut',
            },
        },
    };
};

const footerLinks = {
    products: [
        { name: "Wireless Headphones", href: "#" },
        { name: "Gaming Headsets", href: "#" },
        { name: "Studio Monitors", href: "#" },
        { name: "Earbuds", href: "#" },
        { name: "Accessories", href: "#" },
    ],
    company: [
        { name: "About Us", href: "#" },
        { name: "Our Story", href: "#" },
        { name: "Careers", href: "#" },
        { name: "Press", href: "#" },
        { name: "Blog", href: "#" },
    ],
    support: [
        { name: "Help Center", href: "#" },
        { name: "Contact Us", href: "#" },
        { name: "Warranty", href: "#" },
        { name: "Returns", href: "#" },
        { name: "Shipping Info", href: "#" },
    ],
    legal: [
        { name: "Privacy Policy", href: "#" },
        { name: "Terms of Service", href: "#" },
        { name: "Cookie Policy", href: "#" },
        { name: "GDPR", href: "#" },
    ]
};

const socialMedia = [
    { id: 1, icon: <FaFacebook />, name: "Facebook", bgColor: "#8b5958", href: "#" },
    { id: 2, icon: <FaTwitter />, name: "Twitter", bgColor: "#638153", href: "#" },
    { id: 3, icon: <FaInstagram />, name: "Instagram", bgColor: "#5d818c", href: "#" },
    { id: 4, icon: <FaLinkedin />, name: "LinkedIn", bgColor: "#7c6a9a", href: "#" },
    { id: 5, icon: <FaYoutube />, name: "YouTube", bgColor: "#8b7355", href: "#" },
];

const contactInfo = [
    {
        icon: <FaPhone />,
        text: "+1 (555) 123-4567",
        bgColor: "#8b5958"
    },
    {
        icon: <FaEnvelope />,
        text: "hello@playingmarket.com",
        bgColor: "#638153"
    },
    {
        icon: <FaMapMarkerAlt />,
        text: "123 Audio Street, NYC",
        bgColor: "#5d818c"
    }
];

const Footer = () => {
    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    return (
        <footer className='bg-gradient-to-b from-gray-900 to-black text-white relative overflow-hidden'>
            {/* Aesthetic Background Elements */}
            <div className="absolute inset-0">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-purple-900/10 to-transparent rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-gradient-to-tl from-blue-900/10 to-transparent rounded-full blur-3xl"></div>
                <div className="absolute top-1/2 left-0 w-64 h-64 bg-gradient-to-r from-pink-900/5 to-transparent rounded-full blur-2xl"></div>
            </div>
            {/* Main Footer Content */}
            <div className="relative z-10 container mx-auto px-8 md:px-16 lg:px-24 py-16">
                {/* Top Section */}
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mb-12">
                    {/* Brand Section */}
                    <motion.div
                        variants={fadeUp(0.2)}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true }}
                        className="lg:col-span-1"
                    >
                        <UpdateFollower
                            mouseOptions={{
                                backgroundColor: "#8b5958",
                                zIndex: 9999,
                                followSpeed: 0.5,
                                scale: 8,
                                backgroundElement: <FaHeadphones />
                            }}
                        >
                            <div className="mb-6 cursor-pointer group">
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-gray-700 to-gray-800 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                        <FaMusic className="text-xl" style={{ color: "#8b5958" }} />
                                    </div>
                                    <h3 className='text-2xl font-bold uppercase group-hover:text-white/90 transition-colors duration-300'>
                                        Playing / <span className='font-extralight text-white/70'>Market</span>
                                    </h3>
                                </div>
                            </div>
                        </UpdateFollower>
                        
                        <p className='text-white/70 leading-relaxed mb-8'>
                            Experience premium audio quality with our cutting-edge headphone technology. 
                            Trusted by music lovers worldwide since 2015.
                        </p>

                        

                        
                    </motion.div>

                    {/* Links Sections */}
                    <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-4 gap-8">
                        {/* Products */}
                        <motion.div
                            variants={fadeUp(0.3)}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true }}
                        >
                            <h4 className="text-lg font-bold mb-6 text-white">Products</h4>
                            <ul className="space-y-3">
                                {footerLinks.products.map((link, index) => (
                                    <li key={index}>
                                        <UpdateFollower
                                            mouseOptions={{
                                                backgroundColor: "#8b5958",
                                                zIndex: 9999,
                                                followSpeed: 0.5,
                                                scale: 3,
                                            }}
                                        >
                                            <a 
                                                href={link.href}
                                                className="text-white/70 hover:text-white hover:translate-x-1 transition-all duration-300 text-sm block"
                                            >
                                                {link.name}
                                            </a>
                                        </UpdateFollower>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>

                        {/* Company */}
                        <motion.div
                            variants={fadeUp(0.4)}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true }}
                        >
                            <h4 className="text-lg font-bold mb-6 text-white">Company</h4>
                            <ul className="space-y-3">
                                {footerLinks.company.map((link, index) => (
                                    <li key={index}>
                                        <UpdateFollower
                                            mouseOptions={{
                                                backgroundColor: "#638153",
                                                zIndex: 9999,
                                                followSpeed: 0.5,
                                                scale: 3,
                                            }}
                                        >
                                            <a 
                                                href={link.href}
                                                className="text-white/70 hover:text-white hover:translate-x-1 transition-all duration-300 text-sm block"
                                            >
                                                {link.name}
                                            </a>
                                        </UpdateFollower>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>

                        {/* Support */}
                        <motion.div
                            variants={fadeUp(0.5)}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true }}
                        >
                            <h4 className="text-lg font-bold mb-6 text-white">Support</h4>
                            <ul className="space-y-3">
                                {footerLinks.support.map((link, index) => (
                                    <li key={index}>
                                        <UpdateFollower
                                            mouseOptions={{
                                                backgroundColor: "#5d818c",
                                                zIndex: 9999,
                                                followSpeed: 0.5,
                                                scale: 3,
                                            }}
                                        >
                                            <a 
                                                href={link.href}
                                                className="text-white/70 hover:text-white hover:translate-x-1 transition-all duration-300 text-sm block"
                                            >
                                                {link.name}
                                            </a>
                                        </UpdateFollower>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>

                        {/* Legal */}
                        <motion.div
                            variants={fadeUp(0.6)}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true }}
                        >
                            <h4 className="text-lg font-bold mb-6 text-white">Legal</h4>
                            <ul className="space-y-3">
                                {footerLinks.legal.map((link, index) => (
                                    <li key={index}>
                                        <UpdateFollower
                                            mouseOptions={{
                                                backgroundColor: "#7c6a9a",
                                                zIndex: 9999,
                                                followSpeed: 0.5,
                                                scale: 3,
                                            }}
                                        >
                                            <a 
                                                href={link.href}
                                                className="text-white/70 hover:text-white hover:translate-x-1 transition-all duration-300 text-sm block"
                                            >
                                                {link.name}
                                            </a>
                                        </UpdateFollower>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    </div>
                </div>


                {/* Social Media Section */}
                <motion.div
                    variants={fadeUp(0.8)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="text-center mb-8"
                >
                    <h4 className="text-lg font-bold mb-6">Follow Us</h4>
                    <div className="flex justify-center gap-4">
                        {socialMedia.map((social) => (
                            <UpdateFollower
                                key={social.id}
                                mouseOptions={{
                                    backgroundColor: social.bgColor,
                                    zIndex: 9999,
                                    followSpeed: 0.5,
                                    scale: 6,
                                    text: social.name,
                                    textFontSize: "3px",
                                }}
                            >
                                <a 
                                    href={social.href}
                                    className="group cursor-pointer"
                                >
                                    <div 
                                        className="w-12 h-12 rounded-full flex items-center justify-center text-xl group-hover:scale-110 transition-transform duration-300 border-2 border-gray-800 group-hover:border-gray-700"
                                        style={{ backgroundColor: social.bgColor }}
                                    >
                                        {social.icon}
                                    </div>
                                </a>
                            </UpdateFollower>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-gray-800">
                <div className="container mx-auto px-8 md:px-16 lg:px-24 py-6">
                    <motion.div
                        variants={fadeUp(0.9)}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true }}
                        className="flex flex-col md:flex-row justify-between items-center gap-4"
                    >
                        <p className="text-white/60 text-sm text-center md:text-left">
                            © 2024 Playing Market. All rights reserved. Made with <FaHeart className="inline text-red-500 mx-1" /> by our team.
                        </p>
                        
                        <div className="flex items-center gap-6">
                            <div className="hidden md:flex items-center gap-4 text-sm text-white/60">
                                <span>Privacy</span>
                                <span>•</span>
                                <span>Terms</span>
                                <span>•</span>
                                <span>Cookies</span>
                            </div>
                            
                            {/* Back to Top */}
                            <UpdateFollower
                                mouseOptions={{
                                    backgroundColor: "#8b5958",
                                    zIndex: 9999,
                                    followSpeed: 0.5,
                                    scale: 6,
                                    text: "Back to Top",
                                    textFontSize: "3px",
                                }}
                            >
                                <button
                                    onClick={scrollToTop}
                                    className="group cursor-pointer"
                                >
                                    <div 
                                        className="w-10 h-10 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300 border border-gray-800 group-hover:border-gray-700"
                                        style={{ backgroundColor: "#8b5958" }}
                                    >
                                        <FaArrowUp className="text-sm" />
                                    </div>
                                </button>
                            </UpdateFollower>
                        </div>
                    </motion.div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;