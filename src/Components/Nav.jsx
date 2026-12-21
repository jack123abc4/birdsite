import Hamburger from "./Hamburger"
import { useState } from 'react';

export default function Nav() {
    const [hamburgerOpen, setHamburgerOpen] = useState(false);

    const toggleHamburger = () =>{
        const navListEl = document.getElementById("navlist");
        setHamburgerOpen(!hamburgerOpen)
        if (hamburgerOpen) {
            navListEl.classList.remove("slide-in-left");
            navListEl.classList.add("slide-out-left");
        }
        else {
            navListEl.classList.add("slide-in-left");
            navListEl.classList.remove("slide-out-left");
        }

        console.log(`hamburgerOpen = ${hamburgerOpen}`);
    }

    return(
        <div>
            <div className="navigation">
                <h3 id="burnsite">BURNSITE</h3>
                <ul id="navlist" className="slide-in-left">
                    <li>Home</li>
                    <li>About</li>
                    <li>Offerings</li> 
                </ul>
                
                <div className="hamburger" onClick={toggleHamburger}>
                    <Hamburger isOpen={hamburgerOpen}/>
                </div>

            </div>

            <style>{`
                .hamburger{
                    display: none;
                }
                
                .navigation{
                    width: 100%;
                    height: 50px;
                    background-color: #000000;
                    color: #D9DCD6;
                }

                
                .navigation ul{
                    display: flex;
                    flex-wrap:wrap;
                    float: right;
                    margin: 10px 0 0 0; 
                    padding: 0 25px;
                }

                .navigation ul li{
                    list-style-type: none;
                    padding-right: 10px;
                }

                @media (max-width: 767px){
                
                    .hamburger{
                        display:flex;
                        position:fixed;
                        padding-top: 10px;
                        margin-left: 10px;
                        z-index: 10;
                    }

                    .navigation ul{
                        display: ${hamburgerOpen ? 'inline' : 'none'};
                        background-color: gray;
                        height: 100vh;
                        width: 50vw;
                        margin-top: 50px;
                        position: absolute;
                        left: 0px;
                        z-index: 5;
                    }

                    .slide-in-left {
                        animation: slideInLeft 0.6s ease-out forwards;
                    }

                    @keyframes slideInLeft {
                        from {
                            opacity: 0;
                            transform: translateX(-100%);
                        }
                        to {
                            opacity: 1;
                            transform: translateX(0);
                        }
                    }

                    .slide-out-left {
                        animation: slideOutLeft 2s ease-in forwards infinite;
                    }


                    @keyframes slideOutLeft {
                        from {
                            transform: translateX(0);
                            opacity: 1;
                        }
                        to {
                            transform: translateX(-100%);
                            opacity: 0;
                        }
                    }

                    
                    
                }
            `}</style>
        </div>
    )
}