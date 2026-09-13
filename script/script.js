document.addEventListener("DOMContentLoaded",()=>{

    const homePlay = document.querySelector(".home-play-btn");
    const homePopup = document.querySelector(".home-video-popup");
    const homeClose = document.querySelector(".home-close");
    const iframe = homePopup?.querySelector("iframe");


    if(homePlay && homePopup && iframe){

        homePlay.onclick = ()=>{

            homePopup.style.display = "flex";

            iframe.src = 
         "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1687981315682432%2F&show_text=false&width=476&t=0";

        };


    }


    if(homeClose){

        homeClose.onclick = ()=>{

            homePopup.style.display = "none";

            iframe.src = "";

        };

    }




const aboutPlay = document.querySelector(".about-play-btn");
const aboutPopup = document.querySelector(".about-video-popup");
const aboutClose = document.querySelector(".about-close");


if(aboutPlay){

    aboutPlay.onclick=()=>{

        aboutPopup.style.display="flex";

        aboutPopup.querySelector("iframe").src =
        "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1687981315682432%2F&show_text=false&width=476&t=0";

    };

}



if(aboutClose){

    aboutClose.onclick=()=>{

        aboutPopup.style.display="none";

        aboutPopup.querySelector("iframe").src="";

    };

}


});

// ---------------- HERO SLIDER ----------------
document.addEventListener("DOMContentLoaded", () => {
    const slides = document.querySelectorAll(".hero-slide");
    const dotsWrap = document.querySelector(".hero-dots");
    const currentNum = document.querySelector(".hero-slide-index .current");
    const totalNum = document.querySelector(".hero-slide-index .total");
    const prevBtn = document.querySelector(".hero-arrow.prev");
    const nextBtn = document.querySelector(".hero-arrow.next");

    if (!slides.length || !dotsWrap || !currentNum || !totalNum) return;

    let index = 0;
    let timer;

    totalNum.textContent = String(slides.length).padStart(2, "0");

    slides.forEach((_, i) => {
        const dot = document.createElement("button");
        dot.className = "dot" + (i === 0 ? " active" : "");
        dot.addEventListener("click", () => goTo(i));
        dotsWrap.appendChild(dot);
    });
    const dots = document.querySelectorAll(".hero-dots .dot");

    function goTo(i) {
        slides[index].classList.remove("active");
        dots[index].classList.remove("active");
        index = (i + slides.length) % slides.length;
        slides[index].classList.add("active");
        dots[index].classList.add("active");
        currentNum.textContent = String(index + 1).padStart(2, "0");
        resetTimer();
    }

    function resetTimer() {
        clearInterval(timer);
        timer = setInterval(() => goTo(index + 1), 6000);
    }

    if (nextBtn) nextBtn.addEventListener("click", () => goTo(index + 1));
    if (prevBtn) prevBtn.addEventListener("click", () => goTo(index - 1));

    resetTimer();
});

// ---------------- HEADER / COUNTER / KEY-PAIN (page-wide, run after parse via defer) ----------------
const header = document.querySelector('.header');
const heroSection = document.querySelector(".hero-premium");

const first = document.getElementById("count");
const second = document.getElementById("count2");

const heading = document.querySelectorAll(".key-pain li");
const objimg = document.querySelectorAll(".image-point");

let count1 = 0;
let count2 = 20000;

const min = 10;
const max = 21600;

let fire = false;


// ---------------- SCROLL HEADER ----------------

if (header) {
    window.addEventListener('scroll', () => {
        header.classList.toggle(
            'scrolled',
            window.scrollY > 100
        );
    });
}

// ---------------- MOBILE MENU (single source of truth) ----------------
// This is the ONLY place the mobile menu toggle, hamburger icon
// animation, and outside-click close are wired up. Do not repeat
// this logic in any other script file (e.g. premium-conditions.js)
// — a second identical handler on the same click event toggles the
// class on and then immediately back off, making the menu look
// completely unresponsive.
document.addEventListener("DOMContentLoaded", function () {

    const menuBtn = document.querySelector(".fa-bars");
    const nav = document.querySelector(".header nav");

    if (menuBtn && nav) {

        menuBtn.addEventListener("click", function () {
            nav.classList.toggle("mobile-active");
            menuBtn.classList.toggle("icon-active");
        });

        // close menu when tapping outside of it
        document.addEventListener("click", function (event) {
            if (!nav.contains(event.target) && nav.classList.contains("mobile-active")) {
                nav.classList.remove("mobile-active");
                menuBtn.classList.remove("icon-active");
            }
        });

    }

});
// ---------------- COUNTER ----------------

function countEx(){

    const interval = setInterval(()=>{


        if(count1 <= min){

            if(first)
            first.textContent = `${count1}+`;

            count1++;
         

        }



        if(count2 <= max){

            if(second)
            second.textContent = `${count2}+`;

            count2++;
       
        }



        if(count1 > min && count2 > max){

            clearInterval(interval);

        }


    },50);

}



// ---------------- COUNTER ON SCROLL ----------------


window.addEventListener("scroll",()=>{


    if(!fire){

        const homePosition = heroSection ? heroSection.offsetTop : 0;

        const screenBottom = window.scrollY + window.innerHeight;


        if(screenBottom > homePosition){

            fire = true;

            countEx();

        }

    }


});




// ---------------- KEY PAIN IMAGE CHANGE ----------------


heading.forEach((title)=>{


    title.addEventListener("click",()=>{


        const index = title.dataset.index;


        heading.forEach(item=>{

            item.classList.remove("change");

        });


        title.classList.add("change");



        objimg.forEach(image=>{

            image.classList.remove("click");

        });



        if(objimg[index]){

            objimg[index].classList.add("click");

        }


    });


});

// ---------------- SERVICE CARD SLIDER ----------------
document.addEventListener('DOMContentLoaded', function () {

    const slider = document.querySelector('.service-card');
    const slides = document.querySelectorAll('.sevice-content');
    const prevBtn = document.getElementById('left');
    const nextBtn = document.getElementById('right');
    const dotsContainer = document.querySelector('.service-dots');
    const service2 = document.querySelector('.service2');

    if (!slider || !slides.length || !prevBtn || !nextBtn || !dotsContainer || !service2) return;

    const autoPlay = service2.dataset.autoplay === 'true';
    const delay = parseInt(service2.dataset.delay) || 3000;

    let currentIndex = 0;
    let autoSlideInterval;


    function createDots(){

        dotsContainer.innerHTML = "";

        let totalDots;


        if(window.innerWidth <= 786){

            totalDots = slides.length;

        }else{

            totalDots = 4;

        }



        for(let i = 0; i < totalDots; i++){


            let dot = document.createElement("span");

            dot.classList.add("dot");


            if(i === 0){

                dot.classList.add("active");

            }


            dot.addEventListener("click",()=>{

                currentIndex = i;

                updateSlider();

                resetAutoSlide();

            });


            dotsContainer.appendChild(dot);

        }

    }


    function getSlideWidth(){

        return slides[0].offsetWidth + 
        parseInt(window.getComputedStyle(slider).gap);

    }



    function updateSlider(){

        let slideWidth = getSlideWidth();


        slider.style.transform =
        `translateX(-${currentIndex * slideWidth}px)`;


        document.querySelectorAll('.dot')
        .forEach((dot,index)=>{

            dot.classList.toggle(
                "active",
                index === currentIndex
            );

        });

    }



    function nextSlide(){

        if(currentIndex < slides.length-1){

            currentIndex++;

        }else{

            currentIndex = 0;

        }

        updateSlider();

    }



    function prevSlide(){

        if(currentIndex > 0){

            currentIndex--;

        }else{

            currentIndex = slides.length-1;

        }

        updateSlider();

    }



    function startAutoSlide(){

        if(autoPlay){

            autoSlideInterval =
            setInterval(nextSlide,delay);

        }

    }


    function stopAutoSlide(){

        clearInterval(autoSlideInterval);

    }


    function resetAutoSlide(){

        stopAutoSlide();
        startAutoSlide();

    }



    nextBtn.addEventListener(
        "click",
        ()=>{
            nextSlide();
            resetAutoSlide();
        }
    );


    prevBtn.addEventListener(
        "click",
        ()=>{
            prevSlide();
            resetAutoSlide();
        }
    );



    slider.addEventListener(
        "mouseenter",
        stopAutoSlide
    );


    slider.addEventListener(
        "mouseleave",
        startAutoSlide
    );



 window.addEventListener("resize",()=>{

    createDots();

    updateSlider();

});

    createDots();
    updateSlider();
    startAutoSlide();


});

// ---------------- TESTIMONIALS (commit) SLIDER ----------------
(function(){
    const track = document.querySelector(".commit-content");
    const dotsContainer = document.querySelector(".commit-dots");
    const slides = document.querySelectorAll(".commit-contenner");

    if (!track || !dotsContainer || !slides.length) return;

    let currentSlide = 0;
    const delay = 4000;
    let autoSlide;



    function createDots(){

        dotsContainer.innerHTML = "";

        let totalDots;

        if(window.innerWidth <= 786){

            totalDots = slides.length;

        }else{

            totalDots = Math.ceil(slides.length / 2);

        }


        for(let i=0; i<totalDots; i++){

            let dot = document.createElement("span");

            dot.classList.add("dot2");

            if(i === 0){
                dot.classList.add("active2");
            }


            dot.addEventListener("click",()=>{

                clearInterval(autoSlide);

                goToSlide(i);

                startAuto();

            });


            dotsContainer.appendChild(dot);

        }

    }




    function goToSlide(index){

        currentSlide = index;


        let slideMove;


        if(window.innerWidth <= 786){

            slideMove = index * 101;

        }else if(window.innerWidth >= 786 && window.innerWidth <= 1024){

            slideMove = index * 102;

        }else{
            slideMove = index * 103;
        }


        track.style.transform =
        `translateX(-${slideMove}%)`;



        document.querySelectorAll(".dot2")
        .forEach(dot=>dot.classList.remove("active2"));


        const activeDot = document.querySelectorAll(".dot2")[index];
        if (activeDot) activeDot.classList.add("active2");

    }




    function startAuto(){

        autoSlide = setInterval(()=>{


            let total;


            if(window.innerWidth <= 786){

                total = slides.length;

            }else{

                total = Math.ceil(slides.length / 2);

            }


            currentSlide = (currentSlide + 1) % total;


            goToSlide(currentSlide);


        },delay);

    }




    window.addEventListener("resize",()=>{

        clearInterval(autoSlide);

        createDots();

        currentSlide = 0;

        goToSlide(0);

        startAuto();

    });



    createDots();
    goToSlide(0);
    startAuto();
})();

// ---------------- VIDEO TESTIMONIALS ----------------
(function(){
    const videos = [
      { id: "HDsCri1-oHE", title: "Shoulder Pain" },
      { id: "dXAhB-GR5Qw", title: "Shoulder Pain" },
      { id: "exOOeyYZyYs", title: "Neck and Back Pain" }
    ];

    const mainThumb = document.getElementById("mainThumbnail");
    const popup = document.querySelector(".video-popup");
    const iframe = popup ? popup.querySelector("iframe") : null;
    const nextBtn = document.querySelector(".next-video");
    const prevBtn = document.querySelector(".prev-video");
    const nextPopupBtn = document.querySelector(".next-video-popup");
    const prevPopupBtn = document.querySelector(".prev-video-popup");
    const playMainBtn = document.getElementById("playMain");
    const closeBtn = document.querySelector(".video-popup .close-btn");
    const videoCards = document.querySelectorAll(".video-card");

    if (!mainThumb || !popup || !iframe) return;

    let currentIndex = 0;
    let autoSlideInterval = null;
    const AUTO_SLIDE_TIME = 4000;

    function startAutoSlide() {
        stopAutoSlide();
        autoSlideInterval = setInterval(nextVideo, AUTO_SLIDE_TIME);
    }

    function stopAutoSlide() {
        if (autoSlideInterval) {
            clearInterval(autoSlideInterval);
            autoSlideInterval = null;
        }
    }

    function updateMainVideo() {
        mainThumb.src = `https://img.youtube.com/vi/${videos[currentIndex].id}/hqdefault.jpg`;
    }

    function openPopup() {
        stopAutoSlide();
        popup.style.display = "flex";
        iframe.src = `https://www.youtube.com/embed/${videos[currentIndex].id}?autoplay=1`;
    }

    function closePopup() {
        popup.style.display = "none";
        iframe.src = "";
        startAutoSlide();
    }

    function nextVideo() {
        currentIndex = (currentIndex + 1) % videos.length;
        updateMainVideo();
        if (popup.style.display === "flex") {
            iframe.src = `https://www.youtube.com/embed/${videos[currentIndex].id}?autoplay=1`;
        }
    }

    function prevVideo() {
        currentIndex = (currentIndex - 1 + videos.length) % videos.length;
        updateMainVideo();
        if (popup.style.display === "flex") {
            iframe.src = `https://www.youtube.com/embed/${videos[currentIndex].id}?autoplay=1`;
        }
    }

    if (nextBtn) nextBtn.addEventListener("click", nextVideo);
    if (prevBtn) prevBtn.addEventListener("click", prevVideo);
    if (nextPopupBtn) nextPopupBtn.addEventListener("click", nextVideo);
    if (prevPopupBtn) prevPopupBtn.addEventListener("click", prevVideo);
    if (playMainBtn) playMainBtn.addEventListener("click", openPopup);
    if (closeBtn) closeBtn.addEventListener("click", closePopup);

    videoCards.forEach((card, index) => {
        card.addEventListener("click", () => {
            currentIndex = index;
            updateMainVideo();
            openPopup();
        });
    });

    updateMainVideo();
    startAutoSlide();
})();

// --------------------------------------------------------
                    // backend form
// ----------------------------------------------------------

document.addEventListener("DOMContentLoaded", () => {

    const serviceForm = document.getElementById("serviceForm");

    if (!serviceForm) return;

    const statusBox = document.getElementById("formStatus");
    const submitBtn = serviceForm.querySelector("button");

    serviceForm.addEventListener("submit", async (e) => {

        e.preventDefault();

        const formData = new FormData(serviceForm);

        const data = {
            name: formData.get("name"),
            email: formData.get("email"),
            phone: formData.get("phone"),
            issues: formData.get("issues")
        };

        submitBtn.disabled = true;
        submitBtn.textContent = "Sending...";

        try {

            const response = await fetch("/service-request", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(data)
            });

            const result = await response.json();

            if (response.ok) {

                statusBox.className = "form-status success";
                statusBox.textContent = "✅ Request sent successfully!";

                serviceForm.reset();

            } else {

                statusBox.className = "form-status error";
                statusBox.textContent = result.message;

            }

        } catch (error) {

            statusBox.className = "form-status error";
            statusBox.textContent = "❌ Server error. Please try again.";

        }

        submitBtn.disabled = false;
        submitBtn.textContent = "Submit";

    });

});

// ---------------- CONDITIONS DROPDOWN (navbar) ----------------
// This is the ONLY place the Conditions dropdown open/close is
// wired up. Do not repeat this logic in premium-conditions.js —
// a duplicate handler on the same click toggles the "open" class
// on and then immediately back off, making the dropdown look
// completely unresponsive on pages that load both script files.
document.addEventListener("DOMContentLoaded", () => {
    const dropdown = document.querySelector(".nav-dropdown");
    const toggle = document.querySelector(".nav-dropdown-toggle");

    if (dropdown && toggle) {
        toggle.addEventListener("click", (e) => {
            e.preventDefault();
            dropdown.classList.toggle("open");
        });

        // close when clicking anywhere outside the dropdown
        document.addEventListener("click", (e) => {
            if (!dropdown.contains(e.target)) {
                dropdown.classList.remove("open");
            }
        });

        // mark the current page's link as active, if it's one of the conditions
        const currentFile = window.location.pathname.split("/").pop();
        document.querySelectorAll(".nav-dropdown-menu a").forEach(link => {
            if (link.getAttribute("href") === currentFile) {
                link.classList.add("current");
            }
        });
    }
});