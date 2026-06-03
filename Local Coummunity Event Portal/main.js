console.log("Welcome to the Community Portal");

window.onload = () => {
    alert("Community Portal Loaded");

    let savedEvent =
        localStorage.getItem("preferredEvent");

    if(savedEvent){
        document.getElementById("eventType").value =
            savedEvent;
    }

    displayEvents();
};

const events = [
    {
        name:"Music Festival",
        category:"Music",
        seats:50
    },
    {
        name:"Football Tournament",
        category:"Sports",
        seats:30
    },
    {
        name:"Baking Workshop",
        category:"Workshop",
        seats:20
    }
];

function displayEvents(){

    const container =
        document.querySelector("#eventContainer");

    container.innerHTML="";

    events.forEach(event=>{

        const card =
            document.createElement("div");

        card.className="eventCard";

        card.innerHTML=`
            <h3>${event.name}</h3>
            <p>${event.category}</p>
            <p>Seats: ${event.seats}</p>
            <button onclick="registerUser('${event.name}')">
            Register
            </button>
        `;

        container.appendChild(card);

    });
}

function registerUser(eventName){

    try{

        alert(`Registered for ${eventName}`);

    }
    catch(error){

        console.log(error);

    }

}

document.getElementById("categoryFilter")
.addEventListener("change",function(){

    const value = this.value;

    const cards =
        document.querySelectorAll(".eventCard");

    cards.forEach(card=>{

        if(value==="all" ||
            card.innerText.includes(value))
        {
            card.style.display="block";
        }
        else{
            card.style.display="none";
        }

    });

});

document.getElementById("phone")
.addEventListener("blur",()=>{

    const phone =
        document.getElementById("phone").value;

    if(phone.length < 10){

        document.getElementById("phoneError")
        .innerText =
        "Invalid Phone Number";

    }
    else{

        document.getElementById("phoneError")
        .innerText="";

    }

});

document.getElementById("eventType")
.addEventListener("change",function(){

    let fee = 0;

    switch(this.value){

        case "Music":
            fee=100;
            break;

        case "Sports":
            fee=150;
            break;

        case "Workshop":
            fee=200;
            break;
    }

    document.getElementById("feeDisplay")
    .innerText =
    `Fee: ₹${fee}`;

    localStorage.setItem(
        "preferredEvent",
        this.value
    );

});

document.getElementById("feedback")
.addEventListener("keyup",()=>{

    document.getElementById("charCount")
    .innerText =
    document.getElementById("feedback")
    .value.length;

});

document.getElementById("registrationForm")
.addEventListener("submit",(event)=>{

    event.preventDefault();

    document.getElementById("confirmation")
    .innerHTML =
    "Registration Successful!";

});

function videoReady(){

    document.getElementById("videoStatus")
    .innerText =
    "Video ready to play";

}

window.onbeforeunload = function(){

    return "You have unsaved changes.";

};

function clearPreferences(){

    localStorage.clear();
    sessionStorage.clear();

    alert("Preferences Cleared");

}

function findLocation(){

    if(navigator.geolocation){

        navigator.geolocation.getCurrentPosition(

            (position)=>{

                document.getElementById("location")
                .innerHTML =
                `Latitude:
                ${position.coords.latitude}
                <br>
                Longitude:
                ${position.coords.longitude}`;

            },

            (error)=>{

                alert(error.message);

            },

            {
                enableHighAccuracy:true,
                timeout:5000
            }

        );

    }

}