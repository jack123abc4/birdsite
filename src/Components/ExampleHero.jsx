
import React from "react";
import styled from "styled-components";
import heroBg from '../assets/carouselPhotos/mountainlodge2.jpg';

console.log(heroBg);


const ExampleHero = () => {
    return (
        <div>
            <HeroSection className="light hero">
                <div className="heroInner">
                    <span>
                        <h1>Event production done right</h1>
                        <a href="/Services" className="btn btn-light">
                            Our Services
                        </a>
                    </span>
                </div>
            </HeroSection>
        </div>
    );
}

export default ExampleHero;

const HeroSection = styled.section`
  background: linear-gradient(to bottom, #0a0c2c80 3rem, transparent 10rem),
    url(${heroBg});
  background-position: center, bottom left;
  background-size: cover, cover;
  height: fit-content;
  color: #fafafc;
  padding: 15rem 3rem 6rem;
  .heroInner {
    display: flex;
    max-width: 1200px;
    margin: 0 auto;
  }
  span {
    max-width: 50%;
  }
  h1 {
    font-weight: 900;
    font-size: clamp(2rem, 5.5vw, 3.25rem);
    line-height: 1.2;
    margin-bottom: 1.5rem;
  }
  @media (max-width: 576px) {
    background: linear-gradient(to bottom, #0a0c2c80 3rem, transparent),
      url(https://images.pexels.com/photos/133325/pexels-photo-133325.jpeg?auto=compress&cs=tinysrgb&w=800&h=750&dpr=1);
    background-position: center, bottom left;
    background-size: cover, cover;
    align-items: flex-start;
    padding-top: 7.5rem;
    height: 75vh;
    max-height: 720px;
  }
`;