import React, { useState, useEffect } from 'react'
import '../styles/ImageSlider.css'

// Import all images
import Student from '../Images/Student.jfif'
import UnderGraduate from '../Images/UnderGraduate.jfif'
import CollegePassedout from '../Images/CollagePassedout.jfif'
import Housewife from '../Images/HouseWife.jfif'
import RetiredPerson from '../Images/RetairedPerson.jfif'

const ImageSlider: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0)

  const slides = [
    { id: 1, image: Student, title: 'Students', slogan: 'Shaping Young Minds for Tomorrow\'s Success.' },
    { id: 2, image: UnderGraduate, title: 'Undergraduates', slogan: 'Transforming Education into Opportunity.' },
    { id: 3, image: CollegePassedout, title: 'Graduates', slogan: 'Empowering Graduates for a Future of Excellence.' },
    { id: 4, image: Housewife, title: 'Homemakers', slogan: 'Honoring the Strength Behind Every Home.' },
    { id: 5, image: RetiredPerson, title: 'Senior Citizens', slogan: 'Celebrating a Lifetime of Wisdom and Experience.' }
  ]

  // Auto-slide effect
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 4000) // Change image every 4 seconds

    return () => clearInterval(interval)
  }, [slides.length])

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
  }

  const goToPrevious = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const goToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  return (
    <section className="hero-section">
      <div className="slider-container">
        <div className="slider-wrapper">
          {slides.map((slide, index) => (
            <div
              key={slide.id}
              className={`slide ${index === currentSlide ? 'active' : ''}`}
            >
              <img src={slide.image} alt={slide.title} />
              <div className="slide-overlay">
                <div className="slide-content">
                  <h2>{slide.slogan}</h2>
                  <p>Join ASAP Kerala and unlock your potential</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Previous Button */}
        <button className="slider-btn prev-btn" onClick={goToPrevious} aria-label="Previous slide">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>

        {/* Next Button */}
        <button className="slider-btn next-btn" onClick={goToNext} aria-label="Next slide">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>

        {/* Dots Indicator */}
        <div className="slider-dots">
          {slides.map((_, index) => (
            <button
              key={index}
              className={`dot ${index === currentSlide ? 'active' : ''}`}
              onClick={() => goToSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default ImageSlider
