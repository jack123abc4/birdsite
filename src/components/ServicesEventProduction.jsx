
import React from "react";
import styled from "styled-components";
import heroBg from '../assets/carouselPhotos/apresNovaAlibi3.jpg';



const ServicesEventProduction = () => {
    return (
        <div>
            <div className="servicesImageDiv">
                    <img className="servicesImage servicesEventProductionImage" src={heroBg} /> 
            </div>
            <div className="servicesContentDiv servicesEventProductionContentDiv d-flex divide-x">
                    <div className="servicesContent servicesEventProductionContent px-3 py-2">
                        <div>
                            <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" class="bi bi-door-open-fill servicesIcon" viewBox="0 0 16 16">
                            <path d="M1.5 15a.5.5 0 0 0 0 1h13a.5.5 0 0 0 0-1H13V2.5A1.5 1.5 0 0 0 11.5 1H11V.5a.5.5 0 0 0-.57-.495l-7 1A.5.5 0 0 0 3 1.5V15zM11 2h.5a.5.5 0 0 1 .5.5V15h-1zm-2.5 8c-.276 0-.5-.448-.5-1s.224-1 .5-1 .5.448.5 1-.224 1-.5 1"/>
                            </svg>
                        </div>
                        <h3>
                            Venues
                        </h3>
                        <p>
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean nec dictum ipsum. Mauris aliquet vitae enim a facilisis. Praesent tempus luctus magna nec aliquet. Phasellus maximus nec tortor sit amet tempor. Sed eu luctus eros. Duis cursus sem orci, in dignissim magna volutpat sed. Maecenas condimentum, massa quis iaculis rutrum, tortor lacus imperdiet magna, at rutrum erat enim a eros. Nulla vitae tristique est. Nulla facilisi. Vivamus quis velit non quam laoreet cursus ac id mi. Donec dictum, lorem vitae molestie ornare, mi libero tempor quam, nec imperdiet nisl lectus semper purus. Vivamus imperdiet, arcu non faucibus convallis, erat felis suscipit augue, vel mollis odio erat quis elit.

                            Morbi nisi urna, porta nec venenatis at, porttitor vel turpis. Aenean vitae sollicitudin urna. Suspendisse ac sollicitudin arcu, a auctor orci. Morbi pellentesque non nunc non laoreet. Cras in condimentum turpis. Mauris ut libero et enim cursus mattis. Donec in hendrerit quam. Morbi condimentum tellus tincidunt, lobortis mauris tincidunt, pulvinar lectus. Pellentesque accumsan euismod sem in tempus.
                        </p>
                    </div>
                    <div className="servicesContent servicesEventProductionContent px-3 py-2">
                        <div>
                            <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" class="bi bi-house-fill servicesIcon" viewBox="0 0 16 16">
                            <path d="M8.707 1.5a1 1 0 0 0-1.414 0L.646 8.146a.5.5 0 0 0 .708.708L8 2.207l6.646 6.647a.5.5 0 0 0 .708-.708L13 5.793V2.5a.5.5 0 0 0-.5-.5h-1a.5.5 0 0 0-.5.5v1.293z"/>
                            <path d="m8 3.293 6 6V13.5a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 2 13.5V9.293z"/>
                            </svg>
                        </div>
                        <h3>
                            Private Events
                        </h3>
                        <p>
                            Duis ultricies volutpat massa. Vestibulum euismod ipsum sit amet lacus ultrices lacinia. Sed sagittis neque vel eros convallis dignissim. Duis dictum, sapien consequat congue sagittis, massa risus pharetra nunc, id facilisis quam eros eu erat. Fusce rhoncus risus sed nunc suscipit auctor. Sed mauris metus, hendrerit eget mauris eget, consectetur tincidunt justo. Morbi bibendum purus sed sapien iaculis placerat. Mauris mauris sapien, tristique et sagittis vel, imperdiet pulvinar libero. Phasellus imperdiet tristique urna, vitae bibendum lorem pharetra rutrum. Vestibulum non tellus id est aliquam egestas in eget sem. Donec laoreet enim rutrum orci fringilla dignissim. Pellentesque eleifend, mauris feugiat rhoncus condimentum, odio nunc porttitor nulla, at gravida nulla velit non enim. Morbi ut nibh mauris. Vivamus ante ex, accumsan vel leo lacinia, rhoncus pellentesque metus. In tincidunt in dui eget porttitor. Pellentesque suscipit placerat nisi ac imperdiet.

                            Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Etiam sollicitudin eget nulla eu semper. In hac habitasse platea dictumst. Aenean in velit sit amet libero efficitur lobortis. Nullam sagittis sagittis sapien quis varius. Vivamus pulvinar mollis nisi non dapibus. Integer consequat quam arcu, sit amet fermentum lectus dictum eget. Morbi pharetra urna ac nibh accumsan, et congue tortor feugiat. Sed mollis augue ut felis tempor, quis viverra odio auctor. Donec tristique libero quis semper varius. Aenean venenatis mauris sit amet lorem malesuada bibendum. Curabitur in turpis ut lacus molestie pulvinar et ut nisi. Vivamus vulputate massa eget commodo maximus. Nunc pharetra vitae nunc eget hendrerit. Suspendisse eu neque sit amet ipsum luctus mollis. Vestibulum laoreet sollicitudin magna egestas elementum.
                        </p>
                    </div>
                    <div className="servicesContent servicesEventProductionContent px-3 py-2">
                        <div>
                            <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" class="bi bi-briefcase-fill servicesIcon" viewBox="0 0 16 16">
                            <path d="M6.5 1A1.5 1.5 0 0 0 5 2.5V3H1.5A1.5 1.5 0 0 0 0 4.5v1.384l7.614 2.03a1.5 1.5 0 0 0 .772 0L16 5.884V4.5A1.5 1.5 0 0 0 14.5 3H11v-.5A1.5 1.5 0 0 0 9.5 1zm0 1h3a.5.5 0 0 1 .5.5V3H6v-.5a.5.5 0 0 1 .5-.5"/>
                            <path d="M0 12.5A1.5 1.5 0 0 0 1.5 14h13a1.5 1.5 0 0 0 1.5-1.5V6.85L8.129 8.947a.5.5 0 0 1-.258 0L0 6.85z"/>
                            </svg>
                        </div>
                        <h3>
                            Corporate Events
                        </h3>
                        <p>
                            In blandit fermentum orci, a tincidunt tellus efficitur nec. Nunc eu finibus neque. Phasellus et interdum metus. Pellentesque enim orci, lobortis at convallis vitae, laoreet eu diam. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Sed efficitur nisl at magna ultrices condimentum. Nullam blandit congue dolor, ut ultricies erat vulputate eu. Nam eros metus, ornare ac neque et, sagittis pharetra enim. Vestibulum ultrices tellus sit amet felis molestie luctus. Nullam maximus vestibulum iaculis. Nunc cursus varius ligula quis ultrices. Sed vehicula tempus mi vel viverra. Curabitur eu ligula ac massa mollis eleifend. Fusce luctus volutpat ante a laoreet. Suspendisse sed purus tempus, pretium odio sit amet, venenatis libero. Morbi mollis tortor in quam ultricies blandit id quis quam.

                            Integer lectus arcu, rhoncus a efficitur et, lacinia vitae tortor. Nulla et sollicitudin neque. Integer accumsan dolor sit amet finibus sodales. Mauris auctor molestie erat vitae efficitur. Phasellus nec massa ac neque rhoncus rutrum id nec augue. In nunc neque, porta nec euismod eget, finibus ac urna. Praesent condimentum finibus elit at cursus.
                        </p>
                        
                    </div>
                    
                </div>

            
        </div>
    );
}

export default ServicesEventProduction;

