import React from 'react';
import 'bootstrap/dist/css/bootstrap.css';
import Carousel from 'react-bootstrap/Carousel';


function PopulateImages() {
    
    
}

export default function MainCarousel() {
    const IMAGE_FOLDER = '../assets/carouselPhotos/'
    const imageModules = import.meta.glob(`../assets/carouselPhotos/*.{png,jpg,jpeg,webp,svg}`, {
        eager: true,
        query: '?url',
        import: 'default',
    });

        // Convert the returned object into a clean array of URLs
    const imageUrls = Object.values(imageModules);
    const imageMap = imageUrls.map((src, index) => 
        <Carousel.Item key={index} interval={3000}>
            <img className = "d-block w-100" src={src} alt={`Slide ${index + 1}`}  />

            <Carousel.Caption>
                <h3 text-content= "helloworld"></h3>
                <p>Sample text</p>
            </Carousel.Caption>
        </Carousel.Item>
    );
    console.log(imageMap);


    
  return (
    <div style={{ display: 'block', width: 700, padding: 30 }}>
        <Carousel>
            {imageMap}  
        </Carousel>
    </div>
  );
}