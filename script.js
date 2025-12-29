function toggleMenu(){
    document.querySelector(".nav-links").classList.toggle("show")
}




document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    document.querySelectorAll(".nav-links a")
      .forEach(l => l.classList.remove("active"))
    link.classList.add("active")
  });
});



document.getElementById("darkmode").onclick=()=>{
    document.body.classList.toggle("dark")
}
document.querySelectorAll(".selectbtn").forEach(button =>{
    button.addEventListener("click",()=>{
        alert("Details updated soon!")

    })
  
})
    



const hero=document.querySelector(".hero")

const images=[
    "https://picsum.photos/1600/900?random/beach",
    "https://picsum.photos/1600/900?random/mountain",
    "https://picsum.photos/1600/900?random/travel"
];

let i=0;
setInterval(()=>{
    hero.style.backgroundImage=`url(${images[i]})`
    i=(i+1) % images.length; 


},4000)


document.querySelectorAll(".card").forEach(card=>{
    card.onclick=()=>alert("Details coming soon!")
})

document.querySelectorAll(".gallery img").forEach(img=>{
    img.onclick=()=>img.classList.toggle("zoom")
})
document.querySelector(".contact-form").onsubmit = e=>{
    e.preventDefault();
    alert("Message sent successfully!")
    e.target.reset();
}


document.getElementById("explore-btn").onclick = () => {
  document.querySelector("#destinations")
    .scrollIntoView({ behavior: "smooth" });
alert("Bookings closes Soon! Hurryup!")
};



