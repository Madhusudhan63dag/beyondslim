import React, { useState, useEffect, useRef } from 'react';

const TransformationWithSlider = ({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const slideInterval = useRef(null);

  const startAutoSlide = () => {
    slideInterval.current = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === images.length - 1 ? 0 : prevIndex + 1
      );
    }, 4000);
  };

  const stopAutoSlide = () => {
    clearInterval(slideInterval.current);
  };

  useEffect(() => {
    startAutoSlide();
    return () => stopAutoSlide();
  }, []);

  const handlePrev = () => {
    setCurrentIndex(currentIndex === 0 ? images.length - 1 : currentIndex - 1);
  };

  const handleNext = () => {
    setCurrentIndex(currentIndex === images.length - 1 ? 0 : currentIndex + 1);
  };

  return (
    <section className=" py-1 md:py-20 bg-white text-gray-800 font-montserrat">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
        {/* LEFT: Transformation Content */}
        <div className="md:w-1/2 space-y-6">
          <h2 className="text-4xl md:text-5xl font-bold text-blue-700">
            Client Testimonial
          </h2>
          <h4 className="text-xl font-semibold text-blue-500">
            Transformation with Herbal Wellness
          </h4>
          <p className="text-gray-600 text-lg leading-relaxed">
            Experience visible results with our natural formula. Safe, effective, and trusted by thousands. See how real users have regained their confidence and energy.
          </p>
          <ul className="list-disc list-inside text-left text-gray-600">
            <li>Weight & inch loss in a few weeks</li>
            <li>Improved digestion & energy</li>
            <li>Completely natural & non-invasive</li>
          </ul>
        </div>

        {/* RIGHT: Image Slider */}
        <div
          className="md:w-1/2 relative w-full max-w-xl mx-auto overflow-hidden rounded-2xl shadow-lg bg-white"
          onMouseEnter={stopAutoSlide}
          onMouseLeave={startAutoSlide}
        >
          <img
            src={images[currentIndex]}
            alt={`Slide ${currentIndex + 1}`}
            className="w-full h-72 object-contain transition-all duration-700 ease-in-out"
          />

          {/* Arrows */}
          <button
            onClick={handlePrev}
            className="absolute top-1/2 left-4 -translate-y-1/2 bg-white/80 text-blue-600 p-2 rounded-full shadow hover:bg-white"
          >
            ◀
          </button>
          <button
            onClick={handleNext}
            className="absolute top-1/2 right-4 -translate-y-1/2 bg-white/80 text-blue-600 p-2 rounded-full shadow hover:bg-white"
          >
            ▶
          </button>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-4 absolute bottom-4 left-1/2 transform -translate-x-1/2">
            {images.map((_, i) => (
              <div
                key={i}
                className={`w-3 h-3 rounded-full ${
                  i === currentIndex ? 'bg-blue-600' : 'bg-blue-200'
                }`}
              ></div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TransformationWithSlider;
