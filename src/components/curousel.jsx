import React, { useState } from 'react';
import './curousel.css';
import './homepage.css'
import placeholder from "../assets/Placeholder.jpg"
import arrow from "../assets/arrow.png"

const CustomCarousel = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const totalSlides = 3;

  const nextSlide = () => {
    setActiveIndex((prevIndex) => (prevIndex + 1) % totalSlides);
  };

  const prevSlide = () => {
    setActiveIndex((prevIndex) => (prevIndex - 1 + totalSlides) % totalSlides);
  };

  const goToSlide = (index) => {
    setActiveIndex(index);
  };

  return (
    <div className="figma-carousel-container">
      {/* Main Carousel Area */}
      <div className="figma-carousel">
        <div className="carousel-slides">
          {[...Array(totalSlides)].map((_, index) => (
            <div
              key={index}
              className={`carousel-slide ${index === activeIndex ? 'active' : ''}`}
            >
              <div className="carousel-placeholder">
                {/* <div>{index+1}</div> */}
                <img
                  className="placeholder-img"
                  src={placeholder}
                  alt=""
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Controls */}
      <div className="carousel-navigation">
        <button
          className="nav-arrow nav-arrow-left"
          onClick={prevSlide}
          aria-label="Previous slide"
        >
          <img src={arrow} width={30} style={{marginLeft:12}}></img>
        </button>

        <div className="carousel-dots">
          {[...Array(totalSlides)].map((_, index) => (
            <div
              key={index}
              className={`carousel-dot ${index === activeIndex ? 'active' : ''}`}
              onClick={() => goToSlide(index)}
              role="button"
              aria-label={`Go to slide ${index + 1}`}
              tabIndex={0}
            />
          ))}
        </div>

        <button
          className="nav-arrow nav-arrow-right"
          onClick={nextSlide}
          aria-label="Next slide"
        >
          <img src={arrow}  width={30}  alt="right arrow" style={{ transform: 'scaleX(-1)',marginRight:12 }} />
        </button>
      </div>
    </div>
  );
};

export default CustomCarousel;
