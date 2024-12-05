const currentUrl = window.location.pathname;
const links = document.querySelectorAll(".pages-links li a");

links.forEach((link) => {
  if (
    link.getAttribute("href") === currentUrl.trim() ||
    link.getAttribute("href") === currentUrl.trim() + "index.html" ||
    link.getAttribute("href") === currentUrl.trim() + ".html"
  ) {
    link.style.borderBottom = "1px solid var(--orange2)";
    link.style.borderLeft = "2px solid var(--orange2)";
    link.style.boxShadow = "-5px 5px 5px -5px var(--orange2)";
    link.style.color = "#fff";
  }
});
// scroll up
let scrollBtn = document.getElementById("scrollbuttonid");

window.addEventListener("scroll", function () {
  if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
    scrollBtn.style.display = "flex";
  } else {
    scrollBtn.style.display = "none";
  }
});

// Smooth scroll to top when button is clicked
scrollBtn.addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

// Register the GSAP ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);
gsap.registerPlugin();
// Register the ScrollTrigger plugin

document.querySelectorAll(".service-section-card").forEach((card) => {
  // On hover
  if (card) {
    card.addEventListener("mouseenter", () => {
      gsap.to(card, {
        scale: 1.1, // Slightly scale up
        y: -10, // Move up
        duration: 0.1, // Duration of animation
        ease: "power3.out", // Smooth easing
      });
    });

    // On hover out
    card.addEventListener("mouseleave", () => {
      gsap.to(card, {
        scale: 1, // Reset scale
        y: 0, // Reset position
        duration: 0.1, // Duration of animation
        ease: "power3.out", // Smooth easing
      });
    });
  }
});
document.querySelectorAll(".about-card").forEach((card) => {
  // On hover
  if (card) {
    card.addEventListener("mouseenter", () => {
      gsap.to(card, {
        scale: 1.05, // Slightly scale up
        duration: 0.1, // Duration of animation
        ease: "power3.out", // Smooth easing
      });
    });

    // On hover out
    card.addEventListener("mouseleave", () => {
      gsap.to(card, {
        scale: 1, // Reset scale
        duration: 0.1, // Duration of animation
        ease: "power3.out", // Smooth easing
      });
    });
  }
});
document.querySelectorAll(".commitment-card").forEach((card) => {
  // On hover
  if (card) {
    card.addEventListener("mouseenter", () => {
      gsap.to(card, {
        scale: 1.05, // Slightly scale up
        duration: 0.1, // Duration of animation
        ease: "power3.out", // Smooth easing
      });
    });

    // On hover out

    card.addEventListener("mouseleave", () => {
      gsap.to(card, {
        scale: 1, // Reset scale
        duration: 0.1, // Duration of animation
        ease: "power3.out", // Smooth easing
      });
    });
  }
});

// Function to handle showing and hiding the loader
function showLoader() {
  document.getElementById("loader").classList.remove("hidden");
}

function hideLoader() {
  return new Promise((resolve) => {
    document.getElementById("loader").classList.add("hidden");
    setTimeout(resolve, 200); // Add a small delay to ensure smooth transition
  });
}

// Function to start animations
function startAnimations() {
  // gsap.from(".pages-links li", 0.3, {
  //   y: -100,
  //   opacity: 1,
  //   stagger: 0.2,
  // });
  gsap.from(".estimating-homesection-content h1", 1.3, {
    delay: 0.2,
    x: -400,
    opacity: 0,
    stagger: 0.2,
    onComplete: () =>
      gsap.set(".estimating-homesection-content h1", { clearProps: "all" }), // Clear styles
  });

  gsap.from(".icons-items", 1.3, {
    delay: 0.7,
    x: -400,
    opacity: 0,
    stagger: 0.2,
    onComplete: () => gsap.set(".icons-items", { clearProps: "all" }), // Clear styles
  });

  gsap.from(".estimate-vedio", 1.3, {
    delay: 0.2,
    x: 500,
    opacity: 0,
    stagger: 0.2,
    onComplete: () => gsap.set(".estimate-vedio", { clearProps: "all" }), // Clear styles
  });
  let timeline1 = gsap.timeline({
    scrollTrigger: {
      trigger: "#about-pro-1",
      start: "top 90%", // Trigger when the container is near the viewport
      end: "top 30%", // End at 30%
      once: true, // Run the animation only once
      toggleActions: "play none none reset", // Play animation and keep its state
    },
  });

  // Animations for child elements
  timeline1
    .from("#image-stack1 img", {
      x: 400,
      opacity: 0,
      duration: 0.8, // Adjust duration for smoothness
      onComplete: () => gsap.set("#image-stack1 img", { clearProps: "all" }),
    })
    .from(
      "#about-pro-1 .about-project-content h1",
      {
        x: -300,
        opacity: 0,
        duration: 0.8, // Same duration as the image
        onComplete: () =>
          gsap.set("#about-pro-1 .about-project-content h1", {
            clearProps: "all",
          }),
      },
      "<" // Start animation at the same time as the previous one
    )
    .from(
      "#about-pro-1 .about-project-content p",
      {
        x: -300,
        opacity: 0,
        duration: 0.8, // Same duration as the image
        onComplete: () =>
          gsap.set("#about-pro-1 .about-project-content p", {
            clearProps: "all",
          }),
      },
      "<" // Start with a 0.1-second delay
    )
    .from(
      "#about-pro-1 .about-project-content h4",
      {
        x: -300,
        opacity: 0,
        duration: 0.8, // Same duration as the image
        onComplete: () =>
          gsap.set("#about-pro-1 .about-project-content h4", {
            clearProps: "all",
          }),
      },
      "<" // Start with a 0.1-second delay
    )
    .from(
      "#about-pro-1 .about-project-content ul",
      {
        x: -300,
        opacity: 0,
        duration: 0.8, // Same duration as the image
        onComplete: () =>
          gsap.set("#about-pro-1 .about-project-content ul", {
            clearProps: "all",
          }),
      },
      "+=0.01" // Start with a 0.1-second delay
    )
    .from(
      ".estimat-btn-con",
      {
        x: -300,
        opacity: 0,
        duration: 0.8, // Same duration as the image
        onComplete: () => gsap.set(".estimat-btn-con", { clearProps: "all" }),
      },
      "<" // Start with a 0.1-second delay
    );

  let timeline2 = gsap.timeline({
    scrollTrigger: {
      trigger: "#about-pro-2",
      start: "top 90%", // Trigger when the container is near the viewport
      end: "top 30%", // End at 30%
      once: true, // Run the animation only once
      toggleActions: "play none none reset", // Play animation and keep its state
    },
  });
  timeline2
    .from("#image-stack2 img", {
      x: 400,
      opacity: 0,
      duration: 0.8, // Adjust duration for smoothness
      onComplete: () => gsap.set("#image-stack2 img", { clearProps: "all" }),
    })
    .from(
      "#about-pro-2 .about-project-content",
      {
        x: -300,
        opacity: 0,
        duration: 0.8, // Same duration as the image
        onComplete: () =>
          gsap.set(".about-project-content h2", { clearProps: "all" }),
      },
      "<" // Start animation at the same time as the previous one
    );

  let timeline4 = gsap.timeline({
    scrollTrigger: {
      trigger: ".elemnator-banner",
      start: "top 90%", // Trigger when the container is near the viewport
      end: "top 30%", // End at 30%
      once: true, // Run the animation only once
      toggleActions: "play none none reset", // Play animation and keep its state
    },
  });

  // Animations for child elements
  timeline4
    .from(".elemnator-img", {
      x: 400,
      opacity: 0,
      duration: 0.8, // Adjust duration for smoothness
      onComplete: () => gsap.set(".elemnator-img", { clearProps: "all" }), // Clear styles after animation
    })
    .from(
      ".elemnator-banner-content h1",
      {
        x: -300,
        opacity: 0,
        duration: 0.8,
        onComplete: () =>
          gsap.set(".elemnator-banner-content h1", { clearProps: "all" }),
      },
      "<" // Start animation at the same time as the previous one
    )
    .from(
      ".elemnator-banner-content p",
      {
        x: -300,
        opacity: 0,
        duration: 0.8,
        onComplete: () =>
          gsap.set(".elemnator-banner-content p", { clearProps: "all" }),
      },
      "+=0.1" // Start with a 0.1-second delay
    )
    .from(
      ".elemnator-banner-content div",
      {
        x: -300,
        opacity: 0,
        duration: 0.8,
        onComplete: () =>
          gsap.set(".elemnator-banner-content div", { clearProps: "all" }),
      },
      "<" // Synchronize with previous animation
    );
  let timeline3 = gsap.timeline({
    scrollTrigger: {
      trigger: "#about-pro-3",
      start: "top 90%", // Trigger when the container is near the viewport
      end: "top 30%", // End at 30%
      once: true, // Run the animation only once
      toggleActions: "play none none reset", // Play animation and keep its state
    },
  });
  timeline3
    .from("#image-stack3 img", {
      x: -400,
      opacity: 0,
      duration: 0.8, // Adjust duration for smoothness
      onComplete: () => gsap.set("#image-stack3 img", { clearProps: "all" }),
    })
    .from(
      "#about-pro-3 .about-project-content h2",
      {
        x: 300,
        opacity: 0,
        duration: 0.8, // Same duration as the image
        onComplete: () =>
          gsap.set("#about-pro-3 .about-project-content", {
            clearProps: "all",
          }),
      },
      "<" // Start animation at the same time as the previous one
    )
    .from(
      "#about-pro-3 .about-project-content p",
      {
        x: 300,
        opacity: 0,
        duration: 0.8, // Same duration as the image
        onComplete: () =>
          gsap.set("#about-pro-3 .about-project-content p", {
            clearProps: "all",
          }),
      },
      "+=0.1" // Start animation at the same time as the previous one
    );
}

// Main flow
document.addEventListener("DOMContentLoaded", async () => {
  // Show loader
  showLoader();

  // Wait for loader to hide
  await new Promise((resolve) => setTimeout(resolve, 2500));
  await hideLoader();

  // Start animations
  startAnimations();
});

// Fade-in effect for all cards using ScrollTrigger
gsap.utils
  .toArray(".service-section-card, .about-card, .commitment-card")
  .forEach((card) => {
    gsap.fromTo(
      card,
      { opacity: 0, scale: 0.8 }, // Initial state (hidden and slightly moved down)
      {
        opacity: 1,
        y: 0,
        visibility: "visible",
        duration: 0.9,
        scale: 1,
        scrollTrigger: {
          trigger: card, // Trigger when the card enters the viewport
          start: "top 90%", // Animation starts when 90% of the card is in view
          end: "top 30%", // Animation ends when the card reaches 30% of the viewport height
          toggleActions: "play none none reset", // Play on scroll in, reset on scroll out
        },
      }
    );
  });
document.getElementById("check").addEventListener("change", function () {
  if (this.checked) {
    document.querySelector(".hamb").style.display = "none"; // Hide the checkbox when checked
    document.querySelector(".xmark").style.display = "inline-block";
  } else if (!this.checked) {
    document.querySelector(".hamb").style.display = "inline-block"; // Hide the checkbox when checked
    document.querySelector(".xmark").style.display = "none";
  }
});

let CHECKED = false;
document.addEventListener("pointerdown", (e) => {
  CHECKED = !CHECKED;
  document.documentElement.style.setProperty("--light", CHECKED ? 1 : 0);
});

document.addEventListener("DOMContentLoaded", function () {
  // Function to animate numbers
  function animateCounter(element, start, end, duration) {
    let current = start;
    const increment = Math.ceil(end / (duration / 10)); // Calculate increment value
    const timer = setInterval(() => {
      current += increment;
      if (current >= end) {
        current = end; // Ensure the counter stops at the end value
        clearInterval(timer); // Stop the interval
      }
      element.textContent = `${current} +`; // Update the number in the element
    }, 50); // Update every 10ms for smooth animation
  }

  // Observe when the container is in view
  const observer = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // Select all the <h1> elements to animate
          const counters = entry.target.querySelectorAll("h1.fcolor-lorange");
          counters.forEach((counter) => {
            const endValue = parseInt(
              counter.textContent.trim().split(" ")[0],
              10
            ); // Extract the number
            animateCounter(counter, 0, endValue, 2000); // Start animation
          });
          observer.unobserve(entry.target); // Stop observing after animation is triggered
        }
      });
    },
    { threshold: 0.5 } // Trigger when 50% of the element is visible
  );

  // Start observing the experience container
  document.addEventListener("DOMContentLoaded", () => {
    const experienceContainer = document.querySelector(".experience-container");
    if (experienceContainer) {
      observer.observe(experienceContainer);
    } else {
      console.error("No element found with the class 'experience-container'.");
    }
  });

  // pdf dowload
  const buttons = document.querySelectorAll(".project-btn");

  buttons.forEach((button) => {
    button.addEventListener("click", (e) => {
      const fileName = e.target.getAttribute("data-file");
      const filePath = `../assets/all_projects_pdf/${fileName}`;

      // Create a temporary anchor element
      const a = document.createElement("a");
      a.href = filePath;
      a.download = fileName;
      document.body.appendChild(a);

      // Trigger the download
      a.click();
      // Remove the anchor element after download
      document.body.removeChild(a);
      // Show the alert
      const alertBox = document.createElement("div");
      alertBox.classList.add("alert");
      alertBox.innerHTML = `<span
          class="closebtn"
          onclick="this.parentElement.style.display='none';"
        >
          &times;
        </span>
        <strong>Success!</strong> Sample Downloded Successfully.`;
      alertBox.style.display = "block";
      document.querySelector(".alert-box").appendChild(alertBox);
      // Hide the alert after 3 seconds
      setTimeout(() => {
        alertBox.style.display = "none";
      }, 5000);
    });
  });

  if (slider) {
    renderDotButtons();
    startAutoSlide();
    initApp();
  }
});

// testimonial starts
const slider = document.querySelector(".testimonial-slider");
const testimonials = document.querySelectorAll(".testimonial");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");
const dotsContainer = document.querySelector(".dots-container");

let currentIndex = 0;
let touchStartX = 0;
let touchEndX = 0;
let autoSlideInterval;

//* event listeners
function initApp() {
  // Check if the slider exists before adding event listeners
  if (slider) {
    slider.addEventListener("touchstart", handleTouchStart);
    slider.addEventListener("touchend", handleTouchEnd);
    slider.addEventListener("mouseover", stopAutoSlide);
    slider.addEventListener("mouseleave", startAutoSlide);
  }

  // Check if next and previous buttons exist
  if (nextBtn) {
    nextBtn.addEventListener("click", nextTestimonial);
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", prevTestimonial);
  }
}

//* auto slide
function startAutoSlide() {
  autoSlideInterval = setInterval(nextTestimonial, 2500); // 5s
}

function stopAutoSlide() {
  clearInterval(autoSlideInterval);
}

//* touch navigation

function handleTouchStart(event) {
  touchStartX = event.touches[0].clientX;
}

function handleTouchEnd(event) {
  touchEndX = event.changedTouches[0].clientX;

  handleTouchSwipe();
}

function handleTouchSwipe() {
  const swipeThreshold = 50; // swipe sensitivity

  if (touchStartX - touchEndX > swipeThreshold) {
    nextTestimonial(); // swipe left
  } else if (touchEndX - touchStartX > swipeThreshold) {
    prevTestimonial(); // swipe right
  }
}

//* dot navigation

function renderDotButtons() {
  for (let i = 0; i < testimonials.length; i++) {
    const button = document.createElement("button");
    button.classList.add("dot");
    button.classList.toggle("active", i === currentIndex);
    button.ariaLabel = `Jump to Testimonial ${i + 1}`;
    button.addEventListener("click", () => showTestimonial(i));
    dotsContainer.appendChild(button);
  }
}

//* slide functions

function showTestimonial(index) {
  currentIndex = index;

  // update slide position
  testimonials.forEach((testimonial) => {
    testimonial.style.transform = `translateX(${-index * 100}%)`;
  });

  // update active dot
  const dots = document.querySelectorAll(".dot");
  dots.forEach((dot, i) => {
    dot.classList.toggle("active", i === currentIndex);
  });
}

function nextTestimonial() {
  const nextIndex = (currentIndex + 1) % testimonials.length;
  showTestimonial(nextIndex);
}

function prevTestimonial() {
  const prevIndex =
    (currentIndex - 1 + testimonials.length) % testimonials.length;
  showTestimonial(prevIndex);
}

//* initialize

// testimonial ends

// projets
filterSelection("all");
function filterSelection(c) {
  var x, i;
  x = document.getElementsByClassName("filterDiv");
  if (c == "all") c = "";
  for (i = 0; i < x.length; i++) {
    w3RemoveClass(x[i], "show");
    if (x[i].className.indexOf(c) > -1) w3AddClass(x[i], "show");
  }
}

function w3AddClass(element, name) {
  var i, arr1, arr2;
  arr1 = element.className.split(" ");
  arr2 = name.split(" ");
  for (i = 0; i < arr2.length; i++) {
    if (arr1.indexOf(arr2[i]) == -1) {
      element.className += " " + arr2[i];
    }
  }
}

function w3RemoveClass(element, name) {
  var i, arr1, arr2;
  arr1 = element.className.split(" ");
  arr2 = name.split(" ");
  for (i = 0; i < arr2.length; i++) {
    while (arr1.indexOf(arr2[i]) > -1) {
      arr1.splice(arr1.indexOf(arr2[i]), 1);
    }
  }
  element.className = arr1.join(" ");
}

// Add active class to the current button (highlight it)
var btnContainer = document.getElementById("myBtnContainer");
var btns = btnContainer.getElementsByClassName("btn");
for (var i = 0; i < btns.length; i++) {
  btns[i].addEventListener("click", function () {
    var current = document.getElementsByClassName("active");
    current[0].className = current[0].className.replace(" active", "");
    this.className += " active";
  });
}
