
import React from "react";
import styled from "styled-components";
import heroBg from '../assets/carouselPhotos/apresNovaAlibi3.jpg';




const ServicesEventProduction = () => {
    return (
        <div>
            <div className="servicesImageDiv">
                    <img className="servicesImage servicesEventProductionImage" src={heroBg} /> 
            </div>
            <div className="servicesContentDiv servicesEventProductionContentDiv">
                <div className="servicesContent servicesEventProductionContent">
                    Item1
                </div>
                <div className="servicesContent servicesEventProductionContent">
                    Item2
                </div>
                <div className="servicesContent servicesEventProductionContent">
                    Item3
                </div>

            </div>
        </div>
    );
}

export default ServicesEventProduction;

