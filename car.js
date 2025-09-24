// // 1. Get elements
// const slides = document.querySelectorAll('.slide');
// const arrowRight = document.getElementById('next');
// const arrowLeft = document.getElementById('prev');

// // Info band elements
// const carName = document.getElementById('car-name');
// const carPrice = document.getElementById('car-price');
// const carEngine = document.getElementById('car-engine');
// const carPower = document.getElementById('car-power');
// const carTorque = document.getElementById('car-torque');

// // 2. Track the current index
// let currentIndex = 0;

// // 3. Update classes (center, left, right cars)
// function updateCarousel() {
//     slides.forEach((slide, i) => {
//         slide.classList.remove('active', 'prev', 'next');
//         if (i === currentIndex) {
//             slide.classList.add('active'); // center car
//             updateInfo(slide); // update text info
//         } else if (i === (currentIndex - 1 + slides.length) % slides.length) {
//             slide.classList.add('prev'); // left car
//         } else if (i === (currentIndex + 1) % slides.length) {
//             slide.classList.add('next'); // right car
//         }
//     });
// }

// // 4. Update the info band
// function updateInfo(slide) {
//     carName.textContent = slide.dataset.name;
//     carPrice.textContent = slide.dataset.price;
//     carEngine.textContent = slide.dataset.engine;
//     carPower.textContent = slide.dataset.power;
//     carTorque.textContent = slide.dataset.torque;
// }

// // 5. Add button listeners
// arrowRight.addEventListener('click', () => {
//     currentIndex = (currentIndex + 1) % slides.length; // move forward in circle
//     updateCarousel();
// });

// arrowLeft.addEventListener('click', () => {
//     currentIndex = (currentIndex - 1 + slides.length) % slides.length; // move backward
//     updateCarousel();
// });

// // 6. Start with first car
// updateCarousel();


//hamburger menu dropdown
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});

const cars = [
    {
        name: "Ferrari 812",
        price: "$434,000",
        engine: "6.5L V12",
        power: "789 Hp",
        torque: "530 Ib-ft",
        image: "ferrari812.png"
    },
    {
        name: "Lamborghini",
        price: "$550,000",
        engine: "6.5L V12",
        power: "770 Hp",
        torque: "531 Ib-ft",
        image: "aventador.png"
    },
    {
        name: "McLaren",
        price: "$300,000",
        engine: "4.0L V8",
        power: "710 Hp",
        torque: "568 Ib-ft",
        image: "mclaren720s.png"
    }
];

const track = document.querySelector('.carousel-track');
const slides = Array.from(track.children);
const arrowRight = document.querySelector('#next');
const arrowLeft = document.querySelector('#prev');

let currentIndex = 0;

function updateInfo(car) {
    // ✅ Only update text, never overwrite class
    document.getElementById("car-name").textContent = car.name;
    document.getElementById("car-price").textContent = car.price;
    document.getElementById("car-engine").textContent = car.engine;
    document.getElementById("car-power").textContent = car.power;
    document.getElementById("car-torque").textContent = car.torque;
}

function updateSlides() {
    slides.forEach((slide) => {
        slide.classList.remove("active", "prev", "next");
    });

    const activeSlide = slides[currentIndex];
    const prevSlide = slides[(currentIndex - 1 + slides.length) % slides.length];
    const nextSlide = slides[(currentIndex + 1) % slides.length];

    activeSlide.classList.add("active");
    prevSlide.classList.add("prev");
    nextSlide.classList.add("next");

    updateInfo(cars[currentIndex]);
}

arrowRight.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % slides.length;
    updateSlides();
});

arrowLeft.addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    updateSlides();
});

// init
updateSlides();


