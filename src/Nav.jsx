import Hamburger from "./Hamburger"

export default function Nav() {
    return(
        <div>
            <div className="navigation">
                <ul>
                    <li>Home</li>
                    <li>About</li>
                    <li>Offerings</li> 
                </ul>
                
                <div className="hamburger">
                    <Hamburger />
                </div>

            </div>

            <style jsx>{`

                

                .navigation{
                    width: 100%;
                    height: 50px;
                    background-color:slateblue;
                }

                .navigation ul{
                    display:flex;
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