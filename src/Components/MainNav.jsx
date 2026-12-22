import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import Hamburger from "./Hamburger"
import { useState } from 'react';

function MainNav() {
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
    return (
        <Navbar className="navbar navbar-expand-lg bs-secondary-bg-subtle" data-bs-theme="dark" style={{'backgroundColor':'black'}}>
        <Container id="brand-container" expand="xl">
            
            <Navbar.Brand href="/">BURNSITE</Navbar.Brand>
        </Container>
        <Container id="nav-links-container" expand="lg">
            <Navbar.Toggle aria-controls="basic-navbar-nav" />
            <Navbar.Collapse id="basic-navbar-nav">
                <Nav id="nav-links" className="me-auto justify-content-end" style={{color:'white', width:'100%'}}>
                    <Nav.Link href="/">Home</Nav.Link>
                    <Nav.Link href="/about">About</Nav.Link>
                    <Nav.Link href="/services">Services</Nav.Link>
                    <Nav.Link href="/gallery">Gallery</Nav.Link>
                    <Nav.Link href="/contactus">Contact</Nav.Link>
                    
                </Nav>
            </Navbar.Collapse>
        </Container>
            
            
           
                
            
        
        <style>{`
                    .hamburger{
                        display: none;
                    }
                    
                    .navigation{
                        width: 100%;
                        height: 50px;
                        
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
                    
                    #nav-links{
                        
                    }
                    

                    @media (max-width: 767px){
                        #nav-links{
                            display: none;
                        }
                        #nav-links-collapse{
                            display: block;
                        }

                        .hamburger{
                            display:flex;
                            position:fixed;
                            padding-top: 10px;
                            margin-left: 10px;
                            z-index: 10;
                        }

                        .navigation ul{
                            display: ${hamburgerOpen ? 'inline' : 'none'};
                            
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
        </Navbar>
        
        

    );
}

export default MainNav;