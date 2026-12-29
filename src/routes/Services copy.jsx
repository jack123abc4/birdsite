import MainNav from '../components/MainNav.jsx'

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
        <div class="row">
        <div>
            <div class="list-group" id="list-tab" role="tablist">
            <a id="list-tab-event-production" class="list-group-item list-group-item-action active" data-toggle="list" href="#list-pane-event-production" onClick={updatePane} role="tab">Event Production</a>
            <a id="list-tab-audio-consultation" class="list-group-item list-group-item-action" data-toggle="list" href="#list-pane-audio-consultation" role="tab" >Audio Consultation</a>
            <a id="list-tab-our-backline" class="list-group-item list-group-item-action"  data-toggle="list" href="#list-pane-our-backline" role="tab" >Our Backline</a>
            <a id="list-tab-talent-booking" class="list-group-item list-group-item-action" data-toggle="list" href="#list-pane-talent-booking" role="tab">Talent Booking</a>
            </div>
        </div>
        <div>
            <div class="tab-content">
                <div class="tab-pane active" id="list-pane-event-production" role="tabpanel">Eventprod Eventprod</div>
                <div class="tab-pane" id="list-pane-audio-consultation" role="tabpanel">Audioconsult Audioconsult</div>
                <div class="tab-pane" id="list-pane-our-backline" role="tabpanel">Ourbackline Ourbackline</div>
                <div class="tab-pane" id="list-pane-talent-booking" role="tabpanel">Talentbook Talentbook</div>

            </div>
        </div>
       
        </div>
        </>
    )   
}