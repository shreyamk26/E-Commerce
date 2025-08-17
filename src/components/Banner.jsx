/**
 * @file Banner.jsx
 * @description Renders a dynamic, clickable carousel on the home page
 * to feature different product categories.
 */
import React from 'react';
import { Carousel } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import './Banner.css';

const Banner = () => {
  return (
    <Carousel fade interval={3000} className="banner-carousel mb-4">
      {/* Slide 1: Electronics */}
      <Carousel.Item>
        <Link to="/?category=Electronics">
          <img
            className="d-block w-100 carousel-image"
            src="/banners/electronics.jpg"
            alt="Slide 1: Electronics"
          />
          <Carousel.Caption className="d-none d-md-block carousel-caption-custom">
            <h3>Discover the Latest in Electronics</h3>
            <p>Explore top-tier headphones, smart home devices, and more.</p>
          </Carousel.Caption>
        </Link>
      </Carousel.Item>

      {/* Slide 2: Pet Supplies */}
      <Carousel.Item>
        <Link to="/?category=Pet Supplies">
          <img
            className="d-block w-100 carousel-image"
            src="/banners/pet.jpg"
            alt="Slide 2: Pet Supplies"
          />
          <Carousel.Caption className="d-none d-md-block carousel-caption-custom">
            <h3>Everything for Your Furry Friends</h3>
            <p>Shop top-quality food, toys, and supplies for your pets.</p>
          </Carousel.Caption>
        </Link>
      </Carousel.Item>

      {/* Slide 3: Home & Kitchen */}
      <Carousel.Item>
        <Link to="/?category=Home & Kitchen">
          <img
            className="d-block w-100 carousel-image"
            src="/banners/home.jpg"
            alt="Slide 3: Home & Kitchen"
          />
          <Carousel.Caption className="d-none d-md-block carousel-caption-custom">
            <h3>Upgrade Your Home & Kitchen</h3>
            <p>Shop essentials that blend style and function perfectly.</p>
          </Carousel.Caption>
        </Link>
      </Carousel.Item>

      {/* Slide 4: Fashion */}
      <Carousel.Item>
        <Link to="/?category=Fashion">
          <img
            className="d-block w-100 carousel-image"
            src="/banners/fashion.jpg"
            alt="Slide 4: Fashion"
          />
          <Carousel.Caption className="d-none d-md-block carousel-caption-custom">
            <h3>Shop the Latest Fashion Trends</h3>
            <p>Discover new arrivals in clothing, shoes, and accessories.</p>
          </Carousel.Caption>
        </Link>
      </Carousel.Item>

      {/* Slide 5: Sports & Outdoors */}
      <Carousel.Item>
        <Link to="/?category=Sports & Outdoors">
          <img
            className="d-block w-100 carousel-image"
            src="/banners/sports.jpg"
            alt="Slide 5: Sports & Outdoors"
          />
          <Carousel.Caption className="d-none d-md-block carousel-caption-custom">
            <h3>Gear Up for Your Next Adventure</h3>
            <p>Find top-quality equipment for all your outdoor activities.</p>
          </Carousel.Caption>
        </Link>
      </Carousel.Item>
    </Carousel>
  );
};

export default Banner;