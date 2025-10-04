import{l as i}from"./main-NkSsxzLW.js";import"./featured-recipes-DHkHf2Ts.js";i().then(()=>{const e=["../images/food45.webp","../images/food5.webp","../images/food6.webp","../images/food8.webp"],a=Math.floor(Math.random()*e.length),o=document.createElement("style"),r=document.querySelector("header");r.classList.add("homeHeader"),o.innerHTML+=`
  #header::before {
    background-image: url('${e[a]}');
  }
`,r.appendChild(o);function t(d){const n=d.querySelector(".heroContainer");n.querySelector(".heroText").innerHTML=`<h2>Discover, Cook, and Share Your Favorite Recipes</h2>
    <p>Find your next favorite dish today!</p>`}t(document.querySelector("#partialHeader"))});
