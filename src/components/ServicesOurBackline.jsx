import DV12 from '../assets/gearPhotos/dv12.avif';
import VS21 from '../assets/gearPhotos/vs21.avif';
import CDJ3000 from '../assets/gearPhotos/CDJ-3000.webp';
import DJMA9 from '../assets/gearPhotos/djma9.png';
import QSCCP8 from '../assets/gearPhotos/qsc-cp8.png';



export default function ServicesOurBackline() {
    return (
        <>
        <div>
            <div>
                <h3>Industry-standard equipment, ready for your event.</h3>
            </div>
            <div className="servicesOurBacklineListDiv">
                <div className="servicesOurBacklineListCol">
                    <div className="servicesOurBacklineListCell">
                        <img src={DV12} alt="DV12-MK3 PA Head" />
                    </div>
                    <div>
                        <img src={VS21} alt="VS21-MK3 Powered Subwoofer"/>
                    </div>
                    <div>
                        <img src={CDJ3000} alt="CDJ-3000 DJ Multi Player"/>
                    </div>
                    <div>
                        <img src={DJMA9} alt="DJM-A9 DJ Mixer"/>
                    </div>
                    <div>
                        <img src={QSCCP8} alt="CP8 Powered Loudspeaker"/>
                    </div>
                </div>
                <div className="servicesOurBacklineListCol">
                    <div>
                        <h4>DV12-MK3 PA Heads</h4>
                        <ul>
                            <li>12" Powered Top</li>
                            <li>3200W Class D Amp</li>
                            <li>128dB Max Sustained SPL</li>
                            <li>45Hz Low Extension</li>
                            <li>120° Horizontal Coverage</li>
                        </ul>
                    </div>
                    <div>
                        <h4>VS21-MK3</h4>
                        <ul>
                            <li>21" Powered Subwoofer</li>
                            <li>2500W Class D Amp</li>
                            <li>135dB Max Sustained SPL</li>
                            <li>28Hz Low Extension</li>
                            <li>21" Neodymiuim Woofer</li>
                        </ul>
                    </div>
                    <div>
                       <h4>CDJ-3000</h4>
                       <ul>
                            <li>Professional DJ Multi Player</li>
                       </ul>
                       
                    </div>
                    <div>
                        <h4>DJM-A9</h4>
                        <ul>
                            <li>4-channel Professional DJ Mixer</li>
                        </ul>
                    </div>
                    <div>
                        <h4>CP8</h4>
                        <ul>
                            <li>8" Compact Powered Loudspeaker</li>
                        </ul>
                    </div>
                </div>
            </div>    
        </div>  
        </>
    ); 
}