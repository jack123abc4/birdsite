import MainNav from '../components/MainNav.jsx'
import Tab from 'bootstrap/js/dist/tab';

/*

const tabEventProd = document.getElementById("list-tab-event-production");
const tabAudioConsult = document.getElementById("list-tab-audio-consultation");
const tabBackline = document.getElementById("list-tab-our-backline");
const tabTalent = document.getElementById("list-tab-talent-booking");


tabEventProd.on('click', function (e) {
    e.preventDefault();
    console.log(e);
    // $(this).tab('show');
});


$('#list-tab-audio-consultation a').on('click', function (e) {
    e.preventDefault();
    console.log(e);
    // $(this).tab('show');
});

$('#list-tab-our-backline a').on('click', function (e) {
    e.preventDefault();
    console.log(e);
    // $(this).tab('show');
});

$('#list-tab-talent-booking a').on('click', function (e) {
    e.preventDefault();
    console.log(e);
    // $(this).tab('show');
});
*/

function updatePane(e) {
    console.log(e);
    e.target.lastChild.tab("show");
}

export default function Services() {
    return (
        <>
        <MainNav />
        <h1>Services</h1>
        <div>
            <ul class="nav nav-pills mb-3" id="pills-tab" role="tablist">
                <li class="nav-item" role="presentation">
                    <button class="nav-link active" id="pills-event-production-tab" data-bs-toggle="pill" data-bs-target="#pills-event-production" type="button" role="tab" aria-controls="pills-event-production" aria-selected="true">Event Production</button>
                </li>
                <li class="nav-item" role="presentation">
                    <button class="nav-link" id="pills-audio-consultation-tab" data-bs-toggle="pill" data-bs-target="#pills-audio-consultation" type="button" role="tab" aria-controls="pills-audio-consultation" aria-selected="false">Audio Consultation</button>
                </li>
                <li class="nav-item" role="presentation">
                    <button class="nav-link" id="pills-our-backline-tab" data-bs-toggle="pill" data-bs-target="#pills-our-backline" type="button" role="tab" aria-controls="pills-our-backline" aria-selected="false">Our Backline</button>
                </li>
                <li class="nav-item" role="presentation">
                    <button class="nav-link" id="pills-talent-booking-tab" data-bs-toggle="pill" data-bs-target="#pills-talent-booking" type="button" role="tab" aria-controls="pills-talent-booking" aria-selected="false">Talent Booking</button>
                </li>
            </ul>
            <div class="tab-content" id="pills-tabContent">
            <div class="tab-pane fade show active" id="pills-event-production" role="tabpanel" aria-labelledby="pills-event-productiion-tab">Eventprod eventprod EVENTPROD</div>
            <div class="tab-pane fade" id="pills-audio-consultation" role="tabpanel" aria-labelledby="pills-audio-consultation-tab">Audioconsult audioconsult AUDIOCONSULT</div>
            <div class="tab-pane fade" id="pills-our-backline" role="tabpanel" aria-labelledby="pills-our-backline-tab">Ourback ourback OURBACK</div>
            
            <div class="tab-pane fade" id="pills-talent-booking" role="tabpanel" aria-labelledby="pills-talent-booking-tab">Talentbook talentbook TALENTBOOK</div>
            </div>
        </div>
        </>
    )   
}