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
<figure class="hero__fig grid">
   <img src="${hero.image}" alt="${hero.headline}" class="hero__bg-img">
   <figcaption class="hero__figcap grid gap--32px">
      <h2 class="hero__heading">${headlineStringPart1} <span class="hero__heading--colored">${headlineStringPart2}</span> ${headlineStringPart3}</h2>
      <p class="hero__sub-heading">${hero.copy}</p>
      <a href="#" class="hero__btn btn"><img src="${hero.icon}" alt="" class="btn__icon">Explore</a>
   </figcaption>
</figure>
`;

heroSection.insertAdjacentHTML("afterbegin", heroContent);


/* --- services --- */

const serviceSection = document.querySelector(".services");

serviceSection.classList.add("content-container", "grid", "grid--3-col", "gap--40px");

services.forEach(service => serviceSection.insertAdjacentHTML("beforeend", `
   <figure class="services__fig grid gap--80px">
      <img src="${service.illustration}" alt="${service.linktext}" class="services__img">
      <figcaption class="services__figcap grid gap--16px">
         <h3 class="services__heading">${service.headline}</h3>
         <p class="services__txt">${service.text}</p>
         <a href="#" class="services__link">${service.linktext}</a>
      </figcaption>
   </figure>
`));


/* --- facilities --- */

const facilitySection = document.querySelector(".facilities");

facilitySection.classList.add("content-container", "grid", "gap--104px");

facilitySection.insertAdjacentHTML("afterbegin", `
   <h2 class="facilities__heading">${facilities.headline}</h2>

   <div class="facilities__content-container grid grid--4-col gap--48px">

   </div>
`);

let facilityContainer = document.querySelector(".facilities__content-container");

facilities.options.forEach(facility => facilityContainer.insertAdjacentHTML("beforeend", `
   <figure class="facilities__fig grid gap--64px">
         <img src="${facility.icon}" alt="" class="facilities__icon">
      <figcaption class="facilities__figcap flex">
         <h3 class="facilities__sub-heading">${facility.headline}</h3>
         <p class="facilities__txt">${facility.text}</p>
         <a href="#" class="facilities__link">Show me more</a>
      </figcaption>
   </figure>
`));


/* --- sites --- */

const sitesSection = document.querySelector(".sites");

sitesSection.classList.add("content-container", "grid", "grid--3-col", "gap--104px");

sitesSection.insertAdjacentHTML("afterbegin", `
   <article class="sites__article grid gap--40px">
      <h2 class="sites__heading">${sites.headline}</h2>
      <p class="sites__txt">${sites.text}</p>
      <a href="#" class="sites__btn btn"><img src="${sites.btnicon}" alt="" class="btn__icon">Start</a>
   </article>

   <div class="sites__places-container span--2-col grid grid--3-col gap--48px">

   </div>
`);

const placesContainer = document.querySelector(".sites__places-container");

sites.places.forEach(places => placesContainer.insertAdjacentHTML("beforeend", `
   <figure class="sites__place-card place-card grid gap--24px">
      <img src="${places.img}" alt="" class="place-card__img">
      <figcaption class="place-card__caption grid gap--10px">
         <h3 class="place-card__name">${places.name}</h3>
         <p class="place-card__city">${places.city}</p>
         <a href="#" class="place-card__link">View the Site</a>
      </figcaption>
   </figure>
`));


/* --- advantages --- */

const advantagesSection = document.querySelector(".advantages");

advantagesSection.classList.add("content-container", "grid", "gap--104px");

advantagesSection.insertAdjacentHTML("afterbegin", `
   <h2 class="advantages__heading span--all">Our Advantages</h2>

   <div class="advantages__content-container grid grid--3-col gap--40px">
   
   </div>
`);

let advantagesContainer = document.querySelector(".advantages__content-container");

advantages.forEach(advantage => advantagesContainer.insertAdjacentHTML("beforeend", `
   <figure class="advantages__fig grid gap--64px">
      <img src="${advantage.icon}" alt="" class="advantages__icon">
      <figcaption class="advantages__figcap flex gap--24px">
         <h3 class="advantages__heading">${advantage.headline}</h3>
         <p class="advantages__txt">${advantage.text}</p>
      </figcaption>
   </figure>
`));


/* --- footer --- */

const footerSection = document.querySelector(".footer");

footerSection.insertAdjacentHTML("afterbegin", `
   <div class="content-container grid grid--3-col gap--80px">
      <figure class="footer__fig grid gap--16px">
         <h1 class="footer__logo">${footer.logo}</h1>
         <figcaption class="footer__figcap">
            <p>${footer.catchphrase}</p>
         </figcaption>
      </figure>

      <div class="footer__nav-container span--2-col grid grid--3-col">
         ${footer.menus.map(menu => `
            <nav class="footer__nav grid gap--24px">
               <h2>${menu.headline}</h2>
               <menu class="grid gap--24px">
                  ${menu.menuItem.map(item => `<li>${item}</li>`).join('')}
               </menu>
            </nav>
         `).join('')}
      </div>

      <div class="footer__bottom-bar span--all flex">
         <small>${footer.copyright}</small>

         <nav>
            <menu class="flex gap--48px">
               ${footer.bottomMenu.map(botItem => `<li>${botItem}</li>`).join('')}
            </menu>
         </nav>
      </div>
   </div>
`);
   


//eksempel på at udskrive alle overskrifter i services i konsollen:
services.forEach(service => console.log(service.headline))





/* --- calling other elements --- */

/* --- main --- */

const main = document.querySelector("main");

main.classList.add("grid", "gap--240px");