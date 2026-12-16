/* =========================================================
   KITTU GRAPHICS — WEBSITE INTERACTIONS
   HOW TO READ THIS FILE:
   1. Each numbered section controls one website feature.
   2. Read the section heading before changing its code.
   3. Keep the HTML element IDs in sync with index.html.
   ========================================================= */

/* SECTION 1: Mobile navigation menu open/close behaviour. */

const menuToggle=document.getElementById('mobile-toggle');
const nav=document.getElementById('nav-links');
if(menuToggle&&nav){menuToggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(open));});nav.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menuToggle.setAttribute('aria-expanded','false');}));}
/* SECTION 2: Products mega-menu open/close behaviour. */

const productsButton=document.getElementById('products-menu-button');
const mega=document.getElementById('mega-menu');
if(productsButton&&mega){productsButton.addEventListener('click',()=>{const open=mega.classList.toggle('show');productsButton.setAttribute('aria-expanded',String(open));});document.addEventListener('click',e=>{if(!e.target.closest('.nav-products')){mega.classList.remove('show');productsButton.setAttribute('aria-expanded','false');}});}
/* SECTION 3: Product catalogue search, category filters and result count. */

const productSearch=document.getElementById('product-search');
const siteSearch=document.getElementById('site-search');
const cards=[...document.querySelectorAll('.product-card')];
const groups=[...document.querySelectorAll('.catalog-group')];
const pills=[...document.querySelectorAll('.filter-pill')];
const noResults=document.getElementById('no-results');
const count=document.getElementById('catalog-count');
let activeFilter='all';
function applyFilters(){
 const q=(productSearch?.value||siteSearch?.value||'').trim().toLowerCase();let visible=0;
 groups.forEach(group=>{const category=group.id;const categoryMatch=activeFilter==='all'||category===activeFilter;let groupVisible=0;
 group.querySelectorAll('.product-card').forEach(card=>{const matches=categoryMatch&&card.textContent.toLowerCase().includes(q);card.hidden=!matches;if(matches){visible++;groupVisible++;}});
 group.hidden=groupVisible===0;
 });
 if(noResults)noResults.hidden=visible!==0;
 if(count)count.textContent=`Showing ${visible} of ${cards.length} products`;
}
[productSearch,siteSearch].filter(Boolean).forEach(input=>input.addEventListener('input',()=>{if(productSearch&&siteSearch){if(input===productSearch)siteSearch.value=input.value;else productSearch.value=input.value;}applyFilters();if(input===siteSearch)document.getElementById('catalog')?.scrollIntoView({behavior:'smooth'});}));
pills.forEach(pill=>pill.addEventListener('click',()=>{activeFilter=pill.dataset.filter;pills.forEach(p=>p.classList.toggle('active',p===pill));applyFilters();}));
applyFilters();
/* SECTION 4: Back-to-top button visibility while scrolling. */

const backTop=document.querySelector('.back-top');
if(backTop){const updateTop=()=>backTop.classList.toggle('visible',window.scrollY>500);window.addEventListener('scroll',updateTop,{passive:true});updateTop();}


/* SECTION 5: Same-page navigation and automatic menu closing. */
// Reliable same-page navigation: close menus, then scroll to the exact target.
document.querySelectorAll('a[href^="#"]').forEach(link=>{
  link.addEventListener('click', event=>{
    const href=link.getAttribute('href');
    if(!href || href==='#') return;
    const target=document.querySelector(href);
    if(!target) return;
    event.preventDefault();

    // Close mobile navigation after choosing a section.
    if(nav && menuToggle){
      nav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded','false');
    }
    if(mega && productsButton){
      mega.classList.remove('show');
      productsButton.setAttribute('aria-expanded','false');
    }

    target.scrollIntoView({behavior:'auto',block:'start'});
    // Keep the URL hash in sync without causing a second jump.
    if(history.replaceState) history.replaceState(null,'',href);
  });
});

/* SECTION 6: Enquiry form to WhatsApp message integration. */
// Send Enquiry form: prepare the customer's details in WhatsApp.
const enquiryForm=document.getElementById('enquiry-form');
if(enquiryForm){
 enquiryForm.addEventListener('submit',event=>{
  event.preventDefault();
  const data=new FormData(enquiryForm);
  const message=[
   'Hello Kittu Graphics, I want to send an enquiry.',
   'Name: '+(data.get('name')||''),
   'Mobile: '+(data.get('phone')||''),
   'Interested in: '+(data.get('product')||''),
   'Details: '+(data.get('details')||'')
  ].join('\n');
  window.open('https://wa.me/919123203897?text='+encodeURIComponent(message),'_blank','noopener');
 });
}


// =========================================================
/* SECTION 7: Hero product image slider and automatic rotation. */
// HERO PRODUCT SLIDER
// Automatically changes the product image every 3 seconds.
// =========================================================
const heroSlider = document.querySelector(".hero-product-slider");

if (heroSlider) {
    const slides = Array.from(
        heroSlider.querySelectorAll(".hero-product-tile")
    );

    const dots = Array.from(
        heroSlider.querySelectorAll(".hero-slider-dot")
    );

    const previousButton = heroSlider.querySelector(".hero-slider-prev");
    const nextButton = heroSlider.querySelector(".hero-slider-next");

    let currentSlide = 0;
    let sliderTimer;

    function showHeroSlide(index) {
        currentSlide = (index + slides.length) % slides.length;

        slides.forEach((slide, slideIndex) => {
            slide.classList.toggle(
                "is-active",
                slideIndex === currentSlide
            );
        });

        dots.forEach((dot, dotIndex) => {
            dot.classList.toggle(
                "is-active",
                dotIndex === currentSlide
            );
        });
    }

    function startHeroSlider() {
        clearInterval(sliderTimer);

        sliderTimer = setInterval(() => {
            showHeroSlide(currentSlide + 1);
        }, 3000);
    }

    function goToHeroSlide(index) {
        showHeroSlide(index);
        startHeroSlider();
    }

    if (slides.length > 0) {
        showHeroSlide(0);
        startHeroSlider();
    }

    if (previousButton) {
        previousButton.addEventListener("click", () => {
            goToHeroSlide(currentSlide - 1);
        });
    }

    if (nextButton) {
        nextButton.addEventListener("click", () => {
            goToHeroSlide(currentSlide + 1);
        });
    }

    dots.forEach((dot, index) => {
        dot.addEventListener("click", () => {
            goToHeroSlide(index);
        });
    });

    heroSlider.addEventListener("mouseenter", () => {
        clearInterval(sliderTimer);
    });

    heroSlider.addEventListener("mouseleave", startHeroSlider);
}
