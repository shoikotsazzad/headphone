import React from 'react';
import { UpdateFollower } from 'react-mouse-follower';
import { motion } from 'framer-motion';
import { FaCalendarAlt, FaUser, FaArrowRight } from 'react-icons/fa';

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

const blogData = [
    {
        id: 1,
        title: "The Future of Wireless Audio Technology",
        excerpt: "Discover how cutting-edge wireless technology is revolutionizing the way we experience music and audio content.",
        author: "Sarah Johnson",
        date: "Dec 15, 2024",
        readTime: "5 min read",
        category: "Technology",
        image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=250&fit=crop",
        bgColor: "#8b5958"
    },
    {
        id: 2,
        title: "Top 10 Headphones for Music Producers",
        excerpt: "Professional-grade headphones that deliver studio-quality sound for music production and mixing.",
        author: "Mike Chen",
        date: "Dec 12, 2024",
        readTime: "7 min read",
        category: "Reviews",
        image: "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400&h=250&fit=crop",
        bgColor: "#638153"
    },
    {
        id: 3,
        title: "How Noise Cancellation Actually Works",
        excerpt: "Understanding the science behind active noise cancellation and why it makes such a difference in audio quality.",
        author: "Dr. Lisa Park",
        date: "Dec 10, 2024",
        readTime: "6 min read",
        category: "Science",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=250&fit=crop",
        bgColor: "#5d818c"
    },
    {
        id: 4,
        title: "Gaming Headsets: Performance vs Comfort",
        excerpt: "Finding the perfect balance between audio performance and long-term comfort for gaming sessions.",
        author: "Alex Rivera",
        date: "Dec 8, 2024",
        readTime: "4 min read",
        category: "Gaming",
        image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&h=250&fit=crop",
        bgColor: "#7c6a9a"
    },
];

const Blog = () => {
    return (
        <section id="blog" className='bg-gray-900 text-white py-16'>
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
                                Latest Blog Posts
                            </h2>
                        </UpdateFollower>
                        <div className='flex items-center justify-center gap-4 mt-8'>
                            <div className='w-20 h-[1px] bg-white'></div>
                            <p className='uppercase text-sm text-white/80'>Stay updated with audio trends</p>
                            <div className='w-20 h-[1px] bg-white'></div>
                        </div>
                    </motion.div>
                </div>

                {/* Featured Post */}
                <motion.div
                    variants={fadeUp(0.3)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className='mb-16'
                >
                    <UpdateFollower
                        mouseOptions={{
                            backgroundColor: blogData[0].bgColor,
                            zIndex: 9999,
                            followSpeed: 0.5,
                            scale: 6,
                            text: "Read Article",
                            textFontSize: "3px",
                        }}
                    >
                        <div className='group bg-gray-800 rounded-lg overflow-hidden hover:bg-gray-700 transition-all duration-300 cursor-pointer border border-gray-700 hover:border-gray-600'>
                            <div className='grid grid-cols-1 md:grid-cols-2'>
                                {/* Featured Image */}
                                <div className='relative overflow-hidden h-64 md:h-auto'>
                                    <img 
                                        src={blogData[0].image} 
                                        alt={blogData[0].title}
                                        className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-500'
                                    />
                                    <div className='absolute top-4 left-4'>
                                        <span 
                                            className='px-3 py-1 text-xs font-bold rounded-full text-white'
                                            style={{ backgroundColor: blogData[0].bgColor }}
                                        >
                                            FEATURED
                                        </span>
                                    </div>
                                </div>
                                
                                {/* Featured Content */}
                                <div className='p-8 flex flex-col justify-center'>
                                    <div className='space-y-4'>
                                        <div className='flex items-center gap-4 text-sm text-white/60'>
                                            <span className='flex items-center gap-2'>
                                                <FaUser className='text-xs' />
                                                {blogData[0].author}
                                            </span>
                                            <span className='flex items-center gap-2'>
                                                <FaCalendarAlt className='text-xs' />
                                                {blogData[0].date}
                                            </span>
                                            <span>{blogData[0].readTime}</span>
                                        </div>
                                        
                                        <h3 className='text-2xl lg:text-3xl font-bold group-hover:text-white/90'>
                                            {blogData[0].title}
                                        </h3>
                                        
                                        <p className='text-white/70 leading-relaxed group-hover:text-white/80'>
                                            {blogData[0].excerpt}
                                        </p>
                                        
                                        <div className='flex items-center gap-3 pt-4'>
                                            <span 
                                                className='text-sm font-semibold'
                                                style={{ color: blogData[0].bgColor }}
                                            >
                                                Read More
                                            </span>
                                            <FaArrowRight 
                                                className='text-sm group-hover:translate-x-2 transition-transform duration-300'
                                                style={{ color: blogData[0].bgColor }}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </UpdateFollower>
                </motion.div>

                {/* Blog Grid */}
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
                    {blogData.slice(1).map((post, index) => (
                        <motion.div
                            key={post.id}
                            variants={fadeUp(0.4 + index * 0.1)}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true }}
                        >
                            <UpdateFollower
                                mouseOptions={{
                                    backgroundColor: post.bgColor,
                                    zIndex: 9999,
                                    followSpeed: 0.5,
                                    scale: 6,
                                    text: "Read More",
                                    textFontSize: "3px",
                                }}
                            >
                                <div className='group bg-gray-800 rounded-lg overflow-hidden hover:bg-gray-700 transition-all duration-300 cursor-pointer border border-gray-700 hover:border-gray-600 h-full'>
                                    {/* Post Image */}
                                    <div className='relative overflow-hidden h-48'>
                                        <img 
                                            src={post.image} 
                                            alt={post.title}
                                            className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-500'
                                        />
                                        <div className='absolute top-4 left-4'>
                                            <span 
                                                className='px-2 py-1 text-xs font-semibold rounded text-white'
                                                style={{ backgroundColor: post.bgColor }}
                                            >
                                                {post.category}
                                            </span>
                                        </div>
                                    </div>
                                    
                                    {/* Post Content */}
                                    <div className='p-6 flex flex-col flex-grow'>
                                        <div className='space-y-3 flex-grow'>
                                            <div className='flex items-center gap-4 text-xs text-white/60'>
                                                <span className='flex items-center gap-1'>
                                                    <FaCalendarAlt />
                                                    {post.date}
                                                </span>
                                                <span>{post.readTime}</span>
                                            </div>
                                            
                                            <h3 className='text-lg font-bold group-hover:text-white/90 line-clamp-2'>
                                                {post.title}
                                            </h3>
                                            
                                            <p className='text-sm text-white/70 leading-relaxed group-hover:text-white/80 line-clamp-3'>
                                                {post.excerpt}
                                            </p>
                                        </div>
                                        
                                        <div className='flex items-center justify-between pt-4 mt-auto border-t border-gray-700 group-hover:border-gray-600'>
                                            <span className='text-xs text-white/60'>{post.author}</span>
                                            <FaArrowRight 
                                                className='text-sm group-hover:translate-x-1 transition-transform duration-300'
                                                style={{ color: post.bgColor }}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </UpdateFollower>
                        </motion.div>
                    ))}
                </div>

                {/* Bottom CTA Section */}
                <motion.div
                    variants={fadeUp(1.0)}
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
                            View All Articles
                        </button>
                    </UpdateFollower>
                </motion.div>
            </div>
        </section>
    );
};

export default Blog;