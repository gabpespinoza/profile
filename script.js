        /**
 * Product Portfolio Smooth Scroll Reveal Logic
 * Runs high-efficiency intersection monitors to fire sliding animation cascades
 */
document.addEventListener("DOMContentLoaded", () => {
    const revealElements = document.querySelectorAll(".scroll-reveal");

    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                observer.unobserve(entry.target); // Triggers once for optimal rendering speeds
            }
        });
    };

    const revealOptions = {
        root: null,
        threshold: 0.1, // Element activates as soon as 10% crosses the viewport
        rootMargin: "0px 0px -40px 0px"
    };

    const observer = new IntersectionObserver(revealCallback, revealOptions);

    revealElements.forEach(element => {
        observer.observe(element);
    });

    // Optional: Add staggered animation for carousel items
    const carouselItems = document.querySelectorAll('.carousel-item');
    carouselItems.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.1}s`;
    });
});

/// tool category carrusel
const categories = document.querySelectorAll(".tool-category");

let current = 0;
let autoSlide;

function showCategory(index){

    categories.forEach((cat,i)=>{

        cat.classList.remove("active");

    });

    categories[index].classList.add("active");

}

function nextSlide(){

    current++;

    if(current >= categories.length){
        current = 0;
    }

    showCategory(current);

}

function startSlider(){

    autoSlide = setInterval(nextSlide,3500);

}

function stopSlider(){

    clearInterval(autoSlide);

}

showCategory(current);

startSlider();

const slider=document.querySelector(".category-container");

slider.addEventListener("mouseenter",stopSlider);

slider.addEventListener("mouseleave",startSlider);


document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.category-container .tools-grid').forEach((grid, idx) => {
    const tools = grid.querySelectorAll('.tool');
    if (!tools.length) return;

    let angle = idx * 1.57; // Desfase inicial entre cada bloque
    const speed = idx % 2 === 0 ? 0.006 : -0.006;
    let paused = false;

    grid.addEventListener('mouseenter', () => (paused = true));
    grid.addEventListener('mouseleave', () => (paused = false));

    function animate() {
      if (!paused) angle += speed;

      const isSmallScreen = window.innerWidth <= 768;
      const rx = isSmallScreen ? 105 : 125; // Coincide con la mitad del ancho de .orbit-ring
      const ry = isSmallScreen ? 33 : 38;   // Coincide con la mitad del alto de .orbit-ring

      tools.forEach((tool, i) => {
        const theta = angle + (i * Math.PI * 2) / tools.length;
        const x = Math.cos(theta) * rx;
        const y = Math.sin(theta) * ry;
        const depth = (Math.sin(theta) + 1) / 2;

        tool.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${0.65 + depth * 0.45})`;
        tool.style.opacity = 0.6 + depth * 0.4;
        tool.style.zIndex = Math.round(depth * 100);
      });

      requestAnimationFrame(animate);
    }

    animate();
  });
});