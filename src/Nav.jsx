import Hamburger from "./Hamburger"
import { useState } from 'react';

export default function Nav() {
    const [hamburgerOpen, setHamburgerOpen] = useState(false);

    const toggleHamburger = () =>{
        setHamburgerOpen(!hamburgerOpen)
    }

    return(
        <div>
            <div className="navigation">
                <ul>
                    <li>Home</li>
                    <li>About</li>
                    <li>Offerings</li> 
                </ul>
                
                <div className="hamburger" onClick={toggleHamburger}>
                    <Hamburger />
                </div>

            </div>

            <style>{`
                .hamburger{
                    display: none;
                }

                @media (max-width: 767px){
                
                    .hamburger{
                        display:flex;
                        position:fixed;
                        padding-top: 10px;
                        margin-left: 10px;
                        z-index: 10;
                    }
                }
                

                .navigation{
                    width: 100%;
                    height: 50px;
                    background-color:slateblue;
                }

                .navigation ul{
                    display: ${hamburgerOpen ? 'inline' : 'none'};
                    flex-wrap:wrap;
                    float: right;
                    margin: 20 0px; 
                    padding: 0 25px;
                }

                .navigation ul li{
                    list-style-type: none;
                    padding-right: 10px;
                }
            `}</style>
        </div>
    )
}