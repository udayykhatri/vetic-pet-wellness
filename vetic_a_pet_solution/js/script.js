AOS.init({
    duration: 1000, // Customize your settings here
    once: false,
});

// gsap.to(".paw-1", {
//     y: -15,
//     duration: 2.5,
//     repeat: -1,
//     yoyo: true,
//     ease: "power1.inOut"
// });

// gsap.to(".paw-2", {
//     y: -20,
//     duration: 3,
//     repeat: -1,
//     yoyo: true,
//     ease: "power1.inOut"
// });

// gsap.to(".paw-3", {
//     y: -12,
//     duration: 2.2,
//     repeat: -1,
//     yoyo: true,
//     ease: "power1.inOut"
// });

// gsap.to(".paw-4", {
//     y: -18,
//     duration: 3.2,
//     repeat: -1,
//     yoyo: true,
//     ease: "power1.inOut"
// });

gsap.from(".paw", {
    opacity: 0,
    y: 40,
    duration: 1,
    stagger: 0.2,
    ease: "power3.out"
});

gsap.utils.toArray(".paw").forEach((paw, index) => {

    gsap.to(paw, {
        y: -15,
        duration: 2.5 + index * 0.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
    });

});


// const galleryItems = document.querySelectorAll(".gallery-item");

// galleryItems.forEach((item) => {

//     item.addEventListener("mouseenter", () => {

//         galleryItems.forEach((otherItem) => {

//             if (otherItem === item) {

//                 gsap.to(otherItem, {
//                     scale: 1.08,
//                     duration: 0.5,
//                     ease: "power3.out"
//                 });

//             } else {

//                 gsap.to(otherItem, {
//                     scale: 0.92,
//                     duration: 0.5,
//                     ease: "power3.out"
//                 });

//             }

//         });

//     });

//     item.addEventListener("mouseleave", () => {

//         galleryItems.forEach((card) => {

//             gsap.to(card, {
//                 scale: 1,
//                 duration: 0.5,
//                 ease: "power3.out"
//             });

//         });

//     });

// });


const galleryItems = document.querySelectorAll(".gallery-item");

galleryItems.forEach((item) => {

    item.addEventListener("mouseenter", () => {

        galleryItems.forEach((otherItem) => {

            const image = otherItem.querySelector("img");

            if (otherItem === item) {

                gsap.to(image, {
                    scale: 1.12,
                    duration: 0.6,
                    ease: "power3.out"
                });

                gsap.to(otherItem, {
                    scale: 1.03,
                    duration: 0.6
                });

            } else {

                gsap.to(otherItem, {
                    scale: 0.9,
                    duration: 0.6
                });

            }

        });

    });

    item.addEventListener("mouseleave", () => {

        galleryItems.forEach((card) => {

            gsap.to(card, {
                scale: 1,
                duration: 0.6
            });

            gsap.to(card.querySelector("img"), {
                scale: 1,
                duration: 0.6
            });

        });

    });

});

document.querySelectorAll(".heading-hover").forEach((heading) => {

    heading.addEventListener("mouseenter", () => {

        gsap.to(heading, {
            rotationX: 8,
            rotationY: -8,
            scale: 1.03,
            duration: 0.5,
            ease: "power3.out"
        });

    });

    heading.addEventListener("mouseleave", () => {

        gsap.to(heading, {
            rotationX: 0,
            rotationY: 0,
            scale: 1,
            duration: 0.5,
            ease: "power3.out"
        });

    });

});

const swiper = new Swiper(".tagsSwiper", {
    slidesPerView: "auto",
    spaceBetween: 20,
    loop: true,
    speed: 6000,

    autoplay: {
        delay: 0,
        disableOnInteraction: false,
        pauseOnMouseEnter: false,
    },

    // freeMode: true,
    freeModeMomentum: false,

    allowTouchMove: false,
});

new Swiper(".tagsSwiperTwo", {
    slidesPerView: "auto",
    spaceBetween: 20,
    loop: true,
    speed: 6000,
    autoplay: {
        delay: 0,
        disableOnInteraction: false,
        reverseDirection: true,
    },
    
    allowTouchMove: false,
});


