function preloader(){

const imagesList=[
"./img/img-1.jpg",
"./img/img-2.jpg",
"./img/img-3.jpg"
];

const images=[];

for(let i=0;i<imagesList.length;i++){
images[i]=new Image();
images[i].src=imagesList[i];
}

}

window.addEventListener("load",preloader);

const buttons=document.querySelectorAll(".buttons button");

const content=document.querySelector("#content");

const data={

web:{

headingContent:"Web Development Projects",

imgUrl:"./img/img-1.jpg",

imgAlt:"web development project",

bodyText:`

These projects showcase responsive websites and digital interfaces
created using HTML, CSS and JavaScript during my Interactive Media
Management studies.

Key skills demonstrated:

• Responsive web design
• HTML structure and semantic layout
• CSS styling and layout techniques
• JavaScript interaction and dynamic content

The objective is to create engaging user interfaces and improve
the overall usability of web applications.

`

},

marketing:{

headingContent:"Marketing & Event Projects",

imgUrl:"./img/img-2.jpg",

imgAlt:"marketing and event projects",

bodyText:`

These projects highlight my experience in digital marketing,
campaign strategy and event coordination.

They include work related to:

• Marketing campaign planning
• Digital communication strategies
• Event promotion and coordination
• Audience engagement and branding

Through these experiences I developed strong communication
and organizational skills while managing marketing activities
for events and community initiatives.

`

},

creative:{

headingContent:"Creative Media Projects",

imgUrl:"./img/img-3.jpg",

imgAlt:"creative media design",

bodyText:`

Creative media projects focus on visual communication and
digital content creation.

They include work using tools such as:

• Adobe Photoshop
• Adobe Illustrator
• Premiere Pro
• Graphic design and visual identity

These projects demonstrate the ability to combine creativity
with technical skills to produce visually engaging digital content.

`

}

};

function handleSelection(event){

buttons.forEach(function(btn){

if(btn.hasAttribute("id")){
btn.removeAttribute("id");
}

});

event.target.setAttribute("id","active-button");

let selected = event.target.textContent.toLowerCase().split(" ")[0];

content.innerHTML = `

<h1>${data[selected].headingContent}</h1>

<img src="${data[selected].imgUrl}" alt="${data[selected].imgAlt}">

<p>${data[selected].bodyText}</p>

`;

}

buttons.forEach(function(button){

button.addEventListener("click",handleSelection);

});
