const album=document.getElementById("album");

const history=document.getElementById("history");
const band=document.getElementById("band");  
const deep=document.getElementById("deep");


const pages = document.querySelectorAll(".page");

const links={
    "album":"hero",
    "nav-tracks":"tracks-page",
    "history": "history-page",
    "band": "band-page",
    "deep": "dive-page"
};

function show(navId){
    pages.forEach(p => p.classList.remove("active"));
    document.getElementById(links[navId]).classList.add("active");

    document.querySelectorAll("#nav div").forEach(d=> d.classList.remove("current"));
    document.getElementById(navId).classList.add("current");
    window.scrollTo(0,0);
}

for (const navId in links){
    document.getElementById(navId).addEventListener("click", ()=> show(navId));
}

show("album");

const songLinks=[
    "https://music.youtube.com/watch?v=nsYZiO1FotI&list=OLAK5uy_nswo1jp2sgcPk7n2cCRlEiEMfA6xLEqHE",
    "https://music.youtube.com/watch?v=upr0CVDw8Co&list=OLAK5uy_nswo1jp2sgcPk7n2cCRlEiEMfA6xLEqHE",
    "https://music.youtube.com/watch?v=n6P0SitRwy8&list=OLAK5uy_nswo1jp2sgcPk7n2cCRlEiEMfA6xLEqHE",
    "https://music.youtube.com/watch?v=SuSjiQwrKYo&list=OLAK5uy_nswo1jp2sgcPk7n2cCRlEiEMfA6xLEqHE",
    "https://music.youtube.com/watch?v=9UwdINMMo_E&list=OLAK5uy_nswo1jp2sgcPk7n2cCRlEiEMfA6xLEqHE",
    "https://music.youtube.com/watch?v=4YFu4dvMHHY&list=OLAK5uy_nswo1jp2sgcPk7n2cCRlEiEMfA6xLEqHE",
    "https://music.youtube.com/watch?v=Ge3r3EF8dGE&list=OLAK5uy_nswo1jp2sgcPk7n2cCRlEiEMfA6xLEqHE",
    "https://music.youtube.com/watch?v=YdcordL3ItA&list=OLAK5uy_nswo1jp2sgcPk7n2cCRlEiEMfA6xLEqHE",
    "https://music.youtube.com/watch?v=Ly2x_XUw4qU&list=OLAK5uy_nswo1jp2sgcPk7n2cCRlEiEMfA6xLEqHE",
    "https://music.youtube.com/watch?v=x309D4ABLv0&list=OLAK5uy_nswo1jp2sgcPk7n2cCRlEiEMfA6xLEqHE",
    "https://music.youtube.com/watch?v=2pvP6xJdDx4&list=OLAK5uy_nswo1jp2sgcPk7n2cCRlEiEMfA6xLEqHE",
    "https://music.youtube.com/watch?v=tLVVhfJqohU&list=OLAK5uy_nswo1jp2sgcPk7n2cCRlEiEMfA6xLEqHE"
]


const tracks=document.querySelectorAll(".track");
let current=0;


function select(i){

    current=(i+tracks.length)% tracks.length;
    tracks.forEach(t=>t.classList.remove("active"));
    tracks[current].classList.add("active");
    tracks[current].scrollIntoView({block: "nearest"});
}

tracks.forEach((track,i)=>{
    track.addEventListener("click",()=>
        select(i)
    );
});

document.getElementById("next").addEventListener("click", ()=> select(current+1));
document.getElementById("previous").addEventListener("click",()=> select(current-1));

document.getElementById("play").addEventListener("click",()=>{


    window.open(songLinks[current] || search, "_blank");
});

select(0);