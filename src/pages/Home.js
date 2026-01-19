import React, { useEffect, useState } from 'react';
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { why } from '../utility/data';
import SEO from '../components/SEO';
import Second from '../components/home/Second';

import FAQ from '../components/home/FAQ';
import why1 from '../assets/why1.jpeg';
import why2 from '../assets/why2.png';
import why3 from '../assets/why3.png';
import why4 from '../assets/why4.png';
import one from '../assets/t_one.svg';
import two from '../assets/t_two.svg';
import three from '../assets/t_three.svg';
import four from '../assets/t_four.png';
import five from '../assets/hala.png';
import six from '../assets/t_six.png';
import seven from '../assets/t_seven.png';
import eight from '../assets/t_eight.png';
import nine from '../assets/t_nine.png';
import Ingredients from '../components/home/Ingredients';
import { motion } from 'framer-motion';
import banner from '../assets/homebanner1.jpg';
import banner2 from '../assets/homebanner3.png';
import banner3 from '../assets/homebanner2.png';
import BlogPreview from '../components/home/BlogPreview';
import ImageSliderSection from '../components/home/ImageSliderSection';


import teight from '../assets/test/8.webp';
import tnine from '../assets/test/9.webp';
import tten from '../assets/test/10.webp';
import tone_two from '../assets/test/11.webp';
import tone_three from '../assets/test/12.webp';
import product2 from '../assets/product/2.webp';
import product3 from '../assets/product/3.webp';
import product4 from '../assets/product/4.webp';
import product5 from '../assets/product/5.webp';
import card1 from '../assets/pr/1.webp';
import card2 from '../assets/pr/2.webp';
import card3 from '../assets/pr/3.webp';
import card4 from '../assets/pr/4.webp';
import card5 from '../assets/pr/5.webp';
import card6 from '../assets/pr/6.webp';
import card7 from '../assets/pr/7.webp';
import card8 from '../assets/pr/8.webp';
import card9 from '../assets/pr/9.webp';
import card10 from '../assets/pr/10.webp';
import card11 from '../assets/pr/11.webp';
import card12 from '../assets/pr/12.webp';
import card13 from '../assets/pr/13.webp';




const images = [ teight , tnine, tten, tone_two, tone_three ];


gsap.registerPlugin(ScrollTrigger);


const Home = () => {
    const [currentBannerIndex, setCurrentBannerIndex] = useState(0);
    const [currentProductIndex, setCurrentProductIndex] = useState(0);
    const bannerImages = [banner, banner2, banner3]; // Images for the banner slider
    const productImages = [product2, product3, product4, product5];
    
    
    const prData = [
        {
        image: card1,
        },
        {
        image: card2,
        },
        {
        image: card3,
        },
        {
        image: card4,
        },
        {
        image: card5,
        },
        {
        image: card6,
        },
        {
        image: card7,
        },
        {
        image: card8,
        },
        {
        image: card9,
        },
        {
        image: card10,
        },
        {
        image: card11,
        },
        {
        image: card12,
        },
        {
        image: card13,
        }
    ];


    
    useEffect(() => {
        // Use standard scrolling behavior
        document.documentElement.style.scrollBehavior = 'auto';

        // Initialize ScrollTrigger without Lenis
        // No smooth scrolling implementation needed

        // Handle window resizing if needed
        const handleResize = () => {
            // Window resize handling without smooth scrolling
            ScrollTrigger.refresh();
        };

        window.addEventListener('resize', handleResize);

        // Cleanup
        return () => {
            window.removeEventListener('resize', handleResize);
            document.documentElement.style.scrollBehavior = '';
        };
    }, []);

    // Banner auto-rotation
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentBannerIndex((prev) => (prev + 1) % bannerImages.length);
        }, 4000);
        
        return () => clearInterval(interval);
    }, [bannerImages.length]);

    return (
        <>
            <SEO 
                title="Beyond Slim - Home"
                description="Welcome to Beyond Slim - Your Journey to a Healthier You"
                canonicalUrl={`${window.location.origin}/`}
            />
            <main className='relative overflow-hidden font-montserrat'>
            {/* Image Banner Header Section */}
            <section className='relative z-20 mt-20 md:mt-16 overflow-hidden'>
                <div className='relative z-10 w-full'>
                    {/* Banner Image Slider */}
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1 }}
                        className='relative w-full aspect-[1280/500] mx-auto overflow-hidden'
                    >
                        {bannerImages.map((img, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0 }}
                                animate={{ 
                                    opacity: currentBannerIndex === index ? 1 : 0,
                                    zIndex: currentBannerIndex === index ? 10 : 0
                                }}
                                transition={{ duration: 0.8, ease: "easeOut" }}
                                className='absolute inset-0 w-full h-full'
                            >
                                <img 
                                    src={img} 
                                    alt={`Banner ${index + 1}`}
                                    className='w-full h-full object-cover object-center' 
                                />
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Trusted By Section - with improved styling and infinite slider */}
            <div className="w-full py-5">
                <motion.h3
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-xl sm:text-2xl md:text-3xl font-bold text-center mb-6 md:mb-10 text-gray-800"
                >
                    Trusted By Leading Brands
                </motion.h3>

                <div className="relative overflow-hidden">
                    <motion.div
                    className="flex items-center"
                    animate={{ x: [0, "-50%"] }}
                    transition={{
                        x: {
                        repeat: Infinity,
                        repeatType: "loop",
                        duration: 15,
                        ease: "linear"
                        }
                    }}
                    style={{ width: "200%" }}
                    >
                    {[...Array(2)].flatMap((_, dup) =>
                        [one, two, three, four, five, six, seven, eight, nine].map((img, index) => (
                        <div
                            key={`${dup}-${index}`}
                            className="flex-shrink-0 px-2 sm:px-3 md:px-4 flex justify-center items-center"
                            style={{ width: "11.11%" }} // 100 / 9 images
                        >
                            <img
                            src={img}
                            alt={`Trusted partner ${index + 1}`}
                            className="h-16 sm:h-20 md:h-28 w-auto filter transition-all duration-300 hover:scale-105"
                            />
                        </div>
                        ))
                    )}
                    </motion.div>
                </div>
            </div>


            {/* Second Section */}
            <div>
                <Second />
            </div>

            {/* product Section */}
            <div>
                <section className="relative py-16 md:py-10">
                    <div className="px-4">
                        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
                            {/* Images Side - Product Gallery */}
                            <div className="w-full md:w-1/2">
                                <div className="space-y-4">
                                    {/* Main Product Image */}
                                    <div className="relative overflow-hidden rounded-2xl p-4">
                                        <motion.img
                                            key={currentProductIndex}
                                            initial={{ opacity: 0, scale: 0.9 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            transition={{ duration: 0.5 }}
                                            src={productImages[currentProductIndex]}
                                            alt={`Product view ${currentProductIndex + 1}`}
                                            className="w-full h-80 md:h-96 object-contain rounded-xl"
                                        />
                                    </div>
                                    
                                    {/* Thumbnail Images */}
                                    <div className="flex gap-3 justify-center overflow-x-auto py-2">
                                        {productImages.map((img, index) => (
                                            <motion.button
                                                key={index}
                                                onClick={() => setCurrentProductIndex(index)}
                                                className={`flex-shrink-0 w-16 h-16 md:w-20 md:h-20 rounded-lg overflow-hidden border-2 transition-all duration-300 ${
                                                    currentProductIndex === index 
                                                        ? 'border-blue-500 ring-2 ring-blue-300' 
                                                        : 'border-gray-200 hover:border-blue-300'
                                                }`}
                                                whileHover={{ scale: 1.05 }}
                                                whileTap={{ scale: 0.95 }}
                                            >
                                                <img
                                                    src={img}
                                                    alt={`Product thumbnail ${index + 1}`}
                                                    className="w-full h-full object-contain p-1"
                                                />
                                            </motion.button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                            
                            {/* Content Side */}
                            <div className="w-full md:w-1/2">
                                <h2 className="text-3xl md:text-4xl font-bold text-blue-600 mb-4">
                                    {"Ayurvedic Slimming Oil – Visible Results, Naturally"}
                                </h2>
                                <p className="text-lg text-gray-700 mb-4">
                                    {"Reclaim your shape with our doctor-trusted Ayurvedic Slimming Oil – crafted to support healthy weight loss, firm skin, and detoxification without chemicals."}
                                </p>
                                <ul className="list-disc pl-5 text-gray-600 mb-6 space-y-2">
                                    <li>Reduces stubborn fat from tummy, thighs & arms</li>
                                    <li>Improves circulation and tones the skin naturally</li>
                                    <li>Free from harsh chemicals – only herbs and oils</li>
                                    <li>Proven results with 10,000+ satisfied users</li>
                                </ul>
                                <div className="flex items-center gap-4">
                                    <a href="/product"  className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition-all duration-300 shadow-md" >
                                        Shop Now
                                    </a>
                                </div>
                            </div>

                        </div>
                    </div>
                </section>
            </div>
            
            <div className="w-full py-5">
                    <div className="relative overflow-hidden">
                        <motion.div
                        className="flex items-center"
                        animate={{
                            x: [0, "-50%"]
                        }}
                        transition={{
                            x: {
                            repeat: Infinity,
                            repeatType: "loop",
                            duration: 15,
                            ease: "linear"
                            }
                        }}
                        style={{
                            width: "200%"
                        }}
                        >
                        {/* Original logos */}
                        {prData.map((img, index) => (
                            <div
                            key={index}
                            className="flex-shrink-0 px-4 sm:px-6 md:px-8 flex justify-center items-center"
                            style={{ width: "16.66%" }} // 100 / 6
                            >
                            <img
                                src={img.image}
                                alt={`Trusted partner ${index + 1}`}
                                className="h-16 sm:h-20 md:h-28 w-auto filter transition-all duration-300 hover:scale-105"
                            />
                            </div>
                        ))}
                        {/* Duplicate logos for seamless loop */}
                        {prData.map((img, index) => (
                            <div
                            key={`duplicate-${index}`}
                            className="flex-shrink-0 px-4 sm:px-6 md:px-8 flex justify-center items-center"
                            style={{ width: "16.66%" }}
                            >
                            <img
                                src={img.image}
                                alt={`Trusted partner duplicate ${index + 1}`}
                                className="h-16 sm:h-20 md:h-28 w-auto filter transition-all duration-300 hover:scale-105"
                            />
                            </div>
                        ))}
                        </motion.div>
                    </div>
            </div>

            {/* Ingredients Section */}
            <div className='relative z-20'>
                <Ingredients />
            </div>

            {/* Review Section */}
            <div>
                <ImageSliderSection images={images} />
                {/* <img src={banner3} alt="Banner 3"  /> */}
            </div>

            {/* Why Use Section - with improved styling */}
            <div className="py-10">
                <div className='px-4 md:px-8'>
                    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 mt-12'>
                        {[
                            { img: why1, title: why.title4, para: why.para4 },
                            { img: why3, title: why.title1, para: why.para1 },
                            { img: why4, title: why.title2, para: why.para2 }
                        ].map((item, index) => (
                            <motion.div 
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: index * 0.2 }}
                                viewport={{ once: true }}
                                className='flex flex-col items-center justify-start gap-4 md:gap-5 p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300'
                            >
                                <div className="p-3 bg-blue-100 rounded-full">
                                    <img src={item.img} alt={item.title} className='w-16 md:w-20' />
                                </div>
                                <h2 className='font-bold text-lg md:text-xl text-blue-600 text-center'>{item.title}</h2>
                                <p className='text-center text-sm md:text-base text-gray-600'>{item.para}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

            {/* FAQ Section */}
            <div className='relative'>
                <FAQ />
            </div>

            <BlogPreview />

        </main>
        </>
    );
};

export default Home;