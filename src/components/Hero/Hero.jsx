import React from 'react'
import Headphone1 from '../../assets/headphone.png';
import Headphone2 from '../../assets/headphone2.png';
import Headphone3 from '../../assets/headphone3.png';
import { FaWhatsapp, FaStar, FaPlay, FaHeart } from "react-icons/fa";
import { UpdateFollower } from 'react-mouse-follower';
import { AnimatePresence, motion } from 'framer-motion';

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
        exit: {
            opacity: 0,
            y: 50,
            scale: 0.5,
            transition: {
                duration: 0.2,
                ease: 'easeInOut',
            },
        }
    };
};

const slideIn = (delay) => {
    return {
        hidden: {
            opacity: 0,
            x: -50,
        },
        show: {
            opacity: 1,
            x: 0,
            transition: {
                duration: 0.6,
                delay: delay,
                ease: 'easeInOut',
            },
        }
    };
};

const headphoneData = [
    {
        id: 1,
        image: Headphone1,
        title: "Wireless Pro Elite",
        subtitle: "Experience studio-quality sound with our flagship wireless headphones. Advanced noise cancellation meets premium comfort for the ultimate audio journey.",
        price: "$299",
        originalPrice: "$399",
        modal: "Mocha Brown",
        bgColor: "#8b5958",
        rating: 4.9,
        features: ["40h Battery", "ANC", "Hi-Res Audio"]
    },
    {
        id: 2,
        image: Headphone2,
        title: "Gaming Beast X1",
        subtitle: "Dominate your games with crystal-clear spatial audio and ultra-low latency. Built for gamers who demand precision and immersive soundscapes.",
        price: "$249",
        originalPrice: "$329",
        modal: "Lime Tactical",
        bgColor: "#638153",
        rating: 4.8,
        features: ["7.1 Surround", "RGB Lighting", "Ultra-Low Latency"]
    },
    {
        id: 3,
        image: Headphone3,
        title: "Studio Master Pro",
        subtitle: "Professional-grade headphones trusted by audio engineers worldwide. Flat frequency response and exceptional detail for critical listening.",
        price: "$449",
        originalPrice: "$599",
        modal: "Ocean Blue",
        bgColor: "#5d818c",
        rating: 5.0,
        features: ["Flat Response", "Detachable Cable", "Pro Drivers"]
    }
]

const Hero = () => {
    const [activeData, setActiveData] = React.useState(headphoneData[0]);
    const [isHovered, setIsHovered] = React.useState(false);
    
    const handleActiveData = (data) => {
        setActiveData(data);
    }

    const renderStars = (rating) => {
        return Array.from({ length: 5 }, (_, i) => (
            <FaStar 
                key={i} 
                className={`text-xs ${i < Math.floor(rating) ? 'text-yellow-400' : 'text-gray-600'}`} 
            />
        ));
    };

    return (
        <>
            <section className='bg-gray-900 text-white relative overflow-hidden'>
                {/* Animated Background Elements */}
                <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-white/5 to-transparent rounded-full blur-3xl"></div>
                    <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-white/3 to-transparent rounded-full blur-3xl"></div>
                </div>

                <div className="relative grid grid-cols-1 md:grid-cols-2 min-h-[700px] px-8 md:px-16 lg:px-24">
                    {/* Headphone Info */}
                    <div className='flex flex-col justify-center py-14 md:py-0 xl:max-w-[600px] relative z-10'>
                        <div className='space-y-6 text-center md:text-left'>
                            

                            {/* Headphone Title */}
                            <AnimatePresence mode='wait'>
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
                                    <motion.h1
                                        key={activeData.id}
                                        variants={fadeUp(0.2)}
                                        initial="hidden"
                                        animate="show"
                                        exit="exit"
                                        className='text-4xl lg:text-7xl font-bold leading-tight bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent'
                                    >
                                        {activeData.title}
                                    </motion.h1>
                                </UpdateFollower>
                            </AnimatePresence>

                            {/* Rating */}
                            <AnimatePresence mode='wait'>
                                <motion.div
                                    key={activeData.id}
                                    variants={fadeUp(0.25)}
                                    initial="hidden"
                                    animate="show"
                                    exit="exit"
                                    className="flex items-center justify-center md:justify-start gap-2"
                                >
                                    <div className="flex items-center gap-1">
                                        {renderStars(activeData.rating)}
                                    </div>
                                    <span className="text-sm text-white/70">({activeData.rating}) • 2.5k+ Reviews</span>
                                </motion.div>
                            </AnimatePresence>

                            {/* Subtitle */}
                            <AnimatePresence mode='wait'>
                                <motion.p
                                    key={activeData.id}
                                    variants={fadeUp(0.3)}
                                    initial="hidden"
                                    animate="show"
                                    exit="exit"
                                    className='text-base leading-relaxed text-white/80 max-w-md mx-auto md:mx-0'
                                >
                                    {activeData.subtitle}
                                </motion.p>
                            </AnimatePresence>

                            {/* Features */}
                            <AnimatePresence mode='wait'>
                                <motion.div
                                    key={activeData.id}
                                    variants={fadeUp(0.35)}
                                    initial="hidden"
                                    animate="show"
                                    exit="exit"
                                    className="flex flex-wrap items-center justify-center md:justify-start gap-2"
                                >
                                    {activeData.features.map((feature, index) => (
                                        <span 
                                            key={index}
                                            className="px-3 py-1 bg-white/10 backdrop-blur-sm rounded-full text-xs font-medium border border-white/20"
                                        >
                                            {feature}
                                        </span>
                                    ))}
                                </motion.div>
                            </AnimatePresence>

                            {/* Price and Buttons */}
                            <AnimatePresence mode='wait'>
                                <motion.div
                                    key={activeData.id}
                                    variants={fadeUp(0.4)}
                                    initial="hidden"
                                    animate="show"
                                    exit="exit"
                                    className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4"
                                >
                                    {/* Price */}
                                    <div className="flex items-center gap-3">
                                        <span className="text-3xl font-bold" style={{ color: activeData.bgColor }}>
                                            {activeData.price}
                                        </span>
                                        <span className="text-lg text-white/50 line-through">
                                            {activeData.originalPrice}
                                        </span>
                                        <span className="px-2 py-1 bg-red-500 text-white text-xs rounded-full font-bold">
                                            25% OFF
                                        </span>
                                    </div>
                                </motion.div>
                            </AnimatePresence>

                            {/* Action Buttons */}
                            <AnimatePresence mode='wait'>
                                <motion.div
                                    key={activeData.id}
                                    variants={fadeUp(0.45)}
                                    initial="hidden"
                                    animate="show"
                                    exit="exit"
                                    className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4"
                                >
                                    <UpdateFollower
                                        mouseOptions={{
                                            backgroundColor: activeData.bgColor,
                                            zIndex: 9999,
                                            followSpeed: 0.5,
                                            rotate: -720,
                                            scale: 6,
                                            backgroundElement:
                                                <div>
                                                    <motion.img src={activeData.image} />
                                                </div>
                                        }}
                                    >
                                        <button
                                            style={{ backgroundColor: activeData.bgColor }}
                                            className='px-8 py-3 font-semibold rounded-lg hover:scale-105 transition-all duration-300 shadow-lg flex items-center gap-2'
                                            onMouseEnter={() => setIsHovered(true)}
                                            onMouseLeave={() => setIsHovered(false)}
                                        >
                                            Buy Now
                                            <motion.div
                                                animate={{ x: isHovered ? 5 : 0 }}
                                                transition={{ duration: 0.2 }}
                                            >
                                                →
                                            </motion.div>
                                        </button>
                                    </UpdateFollower>

                                    <UpdateFollower
                                        mouseOptions={{
                                            backgroundColor: "white",
                                            zIndex: 9999,
                                            followSpeed: 0.5,
                                            scale: 4,
                                            mixBlendMode: "difference",
                                        }}
                                    >
                                        <button className='px-6 py-3 border-2 border-white/30 rounded-lg hover:bg-white/10 transition-all duration-300 flex items-center gap-2'>
                                            <FaPlay className="text-sm" />
                                            Watch Demo
                                        </button>
                                    </UpdateFollower>
                                </motion.div>
                            </AnimatePresence>

                            {/* Headphone List Separator */}
                            <motion.div 
                                variants={slideIn(0.5)}
                                initial="hidden"
                                animate="show"
                                className='flex items-center justify-center md:justify-start gap-4 !mt-16'
                            >
                                <div className='w-20 h-[2px] bg-gradient-to-r from-transparent to-white'></div>
                                <p className='uppercase text-sm font-medium tracking-wider text-white/90'>Choose Your Style</p>
                                <div className='w-20 h-[2px] bg-gradient-to-l from-transparent to-white'></div>
                            </motion.div>

                            {/* Headphones list switcher */}
                            <motion.div 
                                variants={slideIn(0.6)}
                                initial="hidden"
                                animate="show"
                                className='grid grid-cols-3 gap-6'
                            >
                                {headphoneData.map((item, index) => {
                                    const isActive = item.id === activeData.id;
                                    return (
                                        <UpdateFollower
                                            key={item.id}
                                            mouseOptions={{
                                                backgroundColor: item.bgColor,
                                                zIndex: 9999,
                                                followSpeed: 0.5,
                                                scale: 5,
                                                text: "Select Model",
                                                textFontSize: "3px",
                                            }}
                                        >
                                            <motion.div 
                                                onClick={() => handleActiveData(item)} 
                                                className={`relative p-4 rounded-xl cursor-pointer transition-all duration-300 ${
                                                    isActive 
                                                        ? 'bg-white/10 backdrop-blur-sm border-2' 
                                                        : 'bg-white/5 hover:bg-white/8 border-2 border-transparent'
                                                }`}
                                                style={{ 
                                                    borderColor: isActive ? item.bgColor : 'transparent' 
                                                }}
                                                whileHover={{ scale: 1.05 }}
                                                whileTap={{ scale: 0.95 }}
                                            >
                                                {isActive && (
                                                    <div className="absolute top-2 right-2">
                                                        <FaHeart 
                                                            className="text-sm animate-pulse" 
                                                            style={{ color: item.bgColor }}
                                                        />
                                                    </div>
                                                )}
                                                
                                                <div className='grid grid-cols-2 place-items-center gap-2'>
                                                    <div className="relative">
                                                        <img 
                                                            src={item.image} 
                                                            className='w-[80px] md:w-[100px] transition-transform duration-300 hover:scale-110' 
                                                            alt={item.title}
                                                        />
                                                    </div>
                                                    <div className='space-y-1 text-center'>
                                                        <p className='text-sm font-bold' style={{ color: item.bgColor }}>
                                                            {item.price}
                                                        </p>
                                                        <p className='text-xs font-medium text-white/80 leading-tight'>
                                                            {item.modal}
                                                        </p>
                                                        <div className="flex justify-center">
                                                            {renderStars(item.rating).slice(0, 3)}
                                                        </div>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        </UpdateFollower>
                                    )
                                })}
                            </motion.div>
                        </div>
                    </div>

                    {/* Hero Image */}
                    <div className='flex flex-col justify-end items-center relative'>
                        {/* Floating Elements */}
                        <motion.div
                            animate={{ y: [-10, 10, -10] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute top-20 right-10 w-20 h-20 bg-white/5 rounded-full blur-xl"
                        ></motion.div>
                        
                        <motion.div
                            animate={{ y: [10, -10, 10] }}
                            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute bottom-40 left-10 w-16 h-16 bg-gradient-to-r from-white/10 to-transparent rounded-full blur-lg"
                        ></motion.div>

                        <AnimatePresence mode='wait'>
                            <motion.div
                                key={activeData.id}
                                initial={{ opacity: 0, y: 100, scale: 0.9 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                transition={{ duration: 0.6, delay: 0.2, ease: 'easeInOut' }}
                                exit={{ opacity: 0, y: 100, scale: 0.9, transition: { duration: 0.3 } }}
                                className="relative"
                            >
                                {/* Glow Effect */}
                                <div 
                                    className="absolute inset-0 blur-3xl opacity-20 scale-110"
                                    style={{ backgroundColor: activeData.bgColor }}
                                ></div>
                                
                                {/* Main Image */}
                                <img
                                    src={activeData.image}
                                    alt={activeData.title}
                                    className='w-[300px] md:w-[450px] xl:w-[600px] relative z-10 drop-shadow-2xl'
                                />
                                
                                {/* Floating Info Cards */}
                                <motion.div
                                    initial={{ opacity: 0, x: 50 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.8 }}
                                    className="absolute top-10 -right-4 bg-white/10 backdrop-blur-md rounded-lg p-3 border border-white/20"
                                >
                                    <div className="text-center">
                                        <p className="text-xs text-white/70">Battery Life</p>
                                        <p className="text-sm font-bold">40 Hours</p>
                                    </div>
                                </motion.div>

                                <motion.div
                                    initial={{ opacity: 0, x: -50 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 1.0 }}
                                    className="absolute bottom-20 -left-4 bg-white/10 backdrop-blur-md rounded-lg p-3 border border-white/20"
                                >
                                    <div className="text-center">
                                        <p className="text-xs text-white/70">Noise Reduction</p>
                                        <p className="text-sm font-bold">-35dB</p>
                                    </div>
                                </motion.div>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {/* Enhanced WhatsApp Icon */}
                    <UpdateFollower
                        mouseOptions={{
                            backgroundColor: "#25D366",
                            zIndex: 9999,
                            followSpeed: 0.5,
                            scale: 6,
                            text: "Chat with us",
                            textFontSize: "3px",
                        }}
                    >
                        <motion.div 
                            className='fixed bottom-8 right-8 z-[99999] cursor-pointer group'
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                        >
                            <div className="relative">
                                <div className="absolute inset-0 bg-green-500 rounded-full blur-lg opacity-50 group-hover:opacity-70 transition-opacity duration-300"></div>
                                <div className='relative w-14 h-14 bg-green-500 rounded-full flex items-center justify-center text-white text-xl shadow-lg hover:shadow-xl transition-all duration-300'>
                                    <FaWhatsapp />
                                </div>
                                <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center">
                                    <span className="text-xs font-bold text-white">1</span>
                                </div>
                            </div>
                        </motion.div>
                    </UpdateFollower>
                </div>
            </section>
        </>
    )
}

export default Hero