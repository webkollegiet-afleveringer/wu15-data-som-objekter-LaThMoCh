// slå dig løs her... 

/* --- hero --- */

const heroSection = document.querySelector(".hero");

let heroHeadlineArray = hero.headline.split(" ");
   let headlinePart1 = heroHeadlineArray.slice(0, 5);
   let headlinePart2 = heroHeadlineArray.slice(5, 8);
   let headlinePart3 = heroHeadlineArray.slice(8, heroHeadlineArray.length);

   let headlineStringPart1 = headlinePart1.map((element) => element).join(" ");
   let headlineStringPart2 = headlinePart2.map((element) => element).join(" ");
   let headlineStringPart3 = headlinePart3.map((element) => element).join(" ");

let heroContent = `
<figure class="hero__fig">
   <img src="${hero.image}" alt="${hero.headline}" class="hero__bg-img">
   <figcaption class="hero__figcap">
      <h2 class="hero__heading">${headlineStringPart1} <span class="hero__heading--colored">${headlineStringPart2}</span> ${headlineStringPart3}</h2>
      <p class="hero__sub-heading">${hero.copy}</p>
      <a href="#" class="hero__btn btn"><img src="${hero.icon}" alt="" class="btn__icon">Explore</a>
   </figcaption>
</figure>
`;

heroSection.insertAdjacentHTML("afterbegin", heroContent);


/* --- services --- */

const serviceSection = document.querySelector(".services");

services.forEach(service => serviceSection.insertAdjacentHTML("afterbegin", `
   <article class="services__card">
      <img src="${services.illustration}" alt="${services.linktext}" class="services__img">
      <h3>${services.headline}</h3>
      <p>${services.text}</p>
      <a>${services.linktext}</a>
   </article>
   `));

   


//eksempel på at udskrive alle overskrifter i services i konsollen:
services.forEach(service => console.log(service.headline))
