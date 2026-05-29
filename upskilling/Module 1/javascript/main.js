
console.log("Welcome to the Community Portal");

window.onload = function(){
    alert("Page Loaded Successfully");
};

/* Data Types */

const eventName = "Music Fest";
const eventDate = "10-Aug-2026";
let seats = 50;

console.log(`${eventName} on ${eventDate}`);

seats--;

/* Class */

class Event{

    constructor(name,category,seats){
        this.name = name;
        this.category = category;
        this.seats = seats;
    }
}

/* Prototype */

Event.prototype.checkAvailability = function(){
    return this.seats > 0;
};

/* Array */

let events = [

new Event("Music Fest","Music",20),
new Event("Sports Day","Sports",10),
new Event("Dance Show","Music",0)

];

/* Push */

events.push(
new Event("Workshop","Education",15)
);

/* Object Entries */

console.log(
Object.entries(events[0])
);

/* Filter */

let musicEvents =
events.filter(
e => e.category === "Music"
);

console.log(musicEvents);

/* Map */

let cards =
events.map(
e => `Event : ${e.name}`
);

console.log(cards);

/* Functions */

function addEvent(event){
    events.push(event);
}

function registerUser(eventObj){

    try{

        if(eventObj.seats <= 0){
            throw "No Seats Available";
        }

        eventObj.seats--;

        displayEvents();

    }

    catch(error){
        alert(error);
    }
}

function filterEventsByCategory(category){

    return events.filter(
        e => category === "All"
        || e.category === category
    );
}

/* Closure */

function registrationCounter(){

    let count = 0;

    return function(){

        count++;

        console.log(
        "Registrations : " + count
        );
    };
}

const counter =
registrationCounter();

/* DOM */

const eventList =
document.querySelector("#eventList");

function displayEvents(list = events){

    eventList.innerHTML = "";

    list.forEach(event => {

        if(event.seats > 0){

            let div =
            document.createElement("div");

            div.className = "card";

            div.innerHTML = `

            <h3>${event.name}</h3>

            <p>
            Category :
            ${event.category}
            </p>

            <p>
            Seats :
            ${event.seats}
            </p>

            <button onclick=
            "registerUser(events.find(e=>e.name==='${event.name}'))">

            Register

            </button>

            `;

            eventList.appendChild(div);
        }
    });
}

displayEvents();

/* Event Handling */

document
.getElementById("categoryFilter")
.onchange = function(){

    displayEvents(
    filterEventsByCategory(
    this.value
    ));
};

document
.getElementById("searchBox")
.addEventListener(
"keydown",
function(){

    let text =
    this.value.toLowerCase();

    let result =
    events.filter(
    e => e.name.toLowerCase()
    .includes(text)
    );

    displayEvents(result);
});

/* Form */

document
.getElementById("regForm")
.addEventListener(
"submit",

function(event){

event.preventDefault();

let name =
this.elements["name"].value;

let email =
this.elements["email"].value;

if(name=="" || email==""){

document
.getElementById("error")
.innerHTML =
"All fields required";

return;
}

document
.getElementById("error")
.innerHTML =
"Registration Successful";

sendData(name,email);

});

/* Fetch API */

function sendData(name,email){

let data = {
name,
email
};

setTimeout(()=>{

fetch(
"https://jsonplaceholder.typicode.com/posts",

{
method:"POST",

headers:{
"Content-Type":
"application/json"
},

body:
JSON.stringify(data)

})

.then(res=>res.json())

.then(result=>{

console.log(
"Success",
result
);

})

.catch(error=>{

console.log(
"Error",
error
);

});

},2000);

}

/* Async Await */

async function loadEvents(){

try{

console.log(
"Loading..."
);

let response =
await fetch(
"https://jsonplaceholder.typicode.com/users"
);

let data =
await response.json();

console.log(data);

}

catch(error){

console.log(error);

}

}

loadEvents();

/* ES6 */

function showEvent(
name="Unknown Event"
){

console.log(name);

}

showEvent();

let copyEvents =
[...events];

let [firstEvent] =
events;

console.log(firstEvent);

