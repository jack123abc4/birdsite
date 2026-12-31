import profPlacehold from '../assets/profile_avatar_placeholder_large.png';




export default function ServicesAudioConsultation() {
    return (
        <>
            <div>
                <div className="servicesAudioConsultationQuoteDiv">
                    <div className="servicesAudioConsultationQuoteContent">
                        <img src={profPlacehold}></img>
                    </div>
                    <div className="servicesAudioConsultationQuoteContent" >
                        <p>QUOTE FROM CUSTOMER 
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam ut elementum lectus. Nunc eu leo malesuada massa dictum posuere. Nulla et odio vehicula, interdum tellus vel, fermentum tellus. Pellentesque ipsum justo, ultricies nec mi a, vehicula tempus purus. In hendrerit, sapien eu consectetur consequat, eros diam commodo tellus, vitae luctus massa elit eget magna. </p>
                    </div>
                </div>
                <div className="servicesContentDiv servicesAudioConsultationContentDiv d-flex divide-x">
                    <div className="servicesContent servicesAudioConsultationContent px-3 py-2">
                        <div>
                            <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" class="bi bi-mic-fill servicesIcon" viewBox="0 0 16 16">
                            <path d="M5 3a3 3 0 0 1 6 0v5a3 3 0 0 1-6 0z"/>
                            <path d="M3.5 6.5A.5.5 0 0 1 4 7v1a4 4 0 0 0 8 0V7a.5.5 0 0 1 1 0v1a5 5 0 0 1-4.5 4.975V15h3a.5.5 0 0 1 0 1h-7a.5.5 0 0 1 0-1h3v-2.025A5 5 0 0 1 3 8V7a.5.5 0 0 1 .5-.5"/>
                            </svg>
                        </div>
                        <h3>
                            Artists
                        </h3>
                        <p>Get your sound ready for the road.</p>
                        <p>
                            Whether you’re running a complex setup, dialing in your sound for gigs or upgrading your gear for tour, we can help. We’ll go through your entire setup with you, talk about the sound you’re after, and make the adjustments that help it translate from venue to venue.
                        </p>
                    </div>
                    <div className="servicesContent servicesAudioConsultationContent px-3 py-2">
                        <div>
                            <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" class="bi bi-door-open-fill servicesIcon" viewBox="0 0 16 16">
                            <path d="M1.5 15a.5.5 0 0 0 0 1h13a.5.5 0 0 0 0-1H13V2.5A1.5 1.5 0 0 0 11.5 1H11V.5a.5.5 0 0 0-.57-.495l-7 1A.5.5 0 0 0 3 1.5V15zM11 2h.5a.5.5 0 0 1 .5.5V15h-1zm-2.5 8c-.276 0-.5-.448-.5-1s.224-1 .5-1 .5.448.5 1-.224 1-.5 1"/>
                            </svg>
                        </div>
                        <h3>
                            Venues
                        </h3>
                        <p>A sound system that works for both sides of the stage.</p>
                        <p>
                            Thinking about a sound system for your venue, but not sure where to start? As both engineers and musicians, we know what a room needs from the booth and from the stage. We’ll help you create a system that sounds great to your audience and feels great to the artists performing.
                        </p>                    
                    </div>
                    <div className="servicesContent servicesAudioConsultationContent px-3 py-2">
                        <div>
                            <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" class="bi bi-calendar-date servicesIcon" viewBox="0 0 16 16">
                            <path d="M6.445 11.688V6.354h-.633A13 13 0 0 0 4.5 7.16v.695c.375-.257.969-.62 1.258-.777h.012v4.61zm1.188-1.305c.047.64.594 1.406 1.703 1.406 1.258 0 2-1.066 2-2.871 0-1.934-.781-2.668-1.953-2.668-.926 0-1.797.672-1.797 1.809 0 1.16.824 1.77 1.676 1.77.746 0 1.23-.376 1.383-.79h.027c-.004 1.316-.461 2.164-1.305 2.164-.664 0-1.008-.45-1.05-.82zm2.953-2.317c0 .696-.559 1.18-1.184 1.18-.601 0-1.144-.383-1.144-1.2 0-.823.582-1.21 1.168-1.21.633 0 1.16.398 1.16 1.23"/>
                            <path d="M3.5 0a.5.5 0 0 1 .5.5V1h8V.5a.5.5 0 0 1 1 0V1h1a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2h1V.5a.5.5 0 0 1 .5-.5M1 4v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V4z"/>
                            </svg>
                        </div>
                        <h3>
                            Events
                        </h3>
                        <p>Have an event in mind? Start here.</p>
                        <p>
                            You don’t need to have it all figured out. We’ll talk through your vision and guide you through everything you need to make your event a success.
                        </p>                    
                    </div>
                </div>
            </div>
        
        </>
    );
}