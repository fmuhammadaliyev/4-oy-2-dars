const container = document.createElement("div");
container.style.width = "1110px";
container.style.margin = " auto";
container.style.padding = "20px";
document.body.appendChild(container);

//kirish qismi
const ell = document.createElement("h1");
ell.textContent = "Advanced Statistics";
container.appendChild(ell);

const el = document.createElement("p");
el.textContent =
  "Track how your links are performing across the web with our advanced statistics dashboard.";
container.appendChild(el);
//1-card
//rasm
const rasm = document.createElement("img");
rasm.src = "./images/rasm--1.svg";
document.body.appendChild(rasm);
//malumot
const e = document.createElement("h1");
e.textContent = "Brand Recognition";
document.body.appendChild(e);
//matn
const p = document.createElement("p");
p.textContent =
  "Boost your brand recognition with each click. Generic links don’t mean a thing. Branded links help instil confidence in your content. ";
document.body.appendChild(p);

//2-card
const img = document.createElement("img");
img.src = "./images/rasm--2.svg";
document.body.appendChild(img);
//malumot
const two = document.createElement("h1");
two.textContent = "Detailed Records ";
document.body.appendChild(two);
//matn
const pop = document.createElement("p");
pop.textContent =
  "Gain insights into who is clicking your links. Knowing when and where people engage with your content helps inform better decisions.";
document.body.appendChild(pop);

//3-card
const threimg = document.createElement("img");
threimg.src = "./images/rasm--3.svg";
document.body.appendChild(threimg);
//malumot
const thre = document.createElement("h1");
thre.textContent = "Fully Customizable  ";
document.body.appendChild(thre);
//matn
const threp = document.createElement("p");
threp.textContent =
  "Improve brand awareness and content discoverability through customizable links, supercharging audience engagement.";
document.body.appendChild(threp);
