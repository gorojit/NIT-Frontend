// Notice Board Tab Switching
function showParagraph(paragraphId) {
    const paragraphs = document.querySelectorAll('.paragraph');
    paragraphs.forEach(p => p.classList.remove('active'));
    
    const selectors = document.querySelectorAll('.mySelector');
    selectors.forEach(s => s.classList.remove('active'));
    
    const selectedParagraph = document.getElementById(paragraphId);
    if (selectedParagraph) {
        selectedParagraph.classList.add('active');
    }
    
    const clickedSelector = event.target.closest('.mySelector');
    if (clickedSelector) {
        clickedSelector.classList.add('active');
    }
}

document.addEventListener('DOMContentLoaded', function() {
    const firstSelector = document.getElementById('text1');
    const firstParagraph = document.getElementById('p1');
    
    if (firstSelector) {
        firstSelector.classList.add('active');
    }
    
    if (firstParagraph) {
        firstParagraph.classList.add('active');
    }
});

    // Infinite Gallery Carousel - Responsive
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');
const slider = document.querySelector('.rating-slider');
const carousel = document.querySelector('.rating-carousel');
const originalWrappers = document.querySelectorAll('.rating-wrapper');

if (slider && originalWrappers.length > 0) {
    // Clone items for infinite scroll
    const cloneBefore = [];
    const cloneAfter = [];
    
    originalWrappers.forEach(wrapper => {
        cloneBefore.push(wrapper.cloneNode(true));
        cloneAfter.push(wrapper.cloneNode(true));
    });
    
    // Add clones
    cloneBefore.forEach(clone => slider.insertBefore(clone, slider.firstChild));
    cloneAfter.forEach(clone => slider.appendChild(clone));
    
    // Get all wrappers including clones
    let allWrappers = document.querySelectorAll('.rating-wrapper');
    const totalOriginal = originalWrappers.length;
    let currentIndex = totalOriginal; // Start at the first original item
    
    // Function to get card width based on screen size
    function getCardWidth() {
        const screenWidth = window.innerWidth;
        const wrapper = document.querySelector('.rating-wrapper');
        if (!wrapper) return 300;
        
        const computedStyle = window.getComputedStyle(wrapper);
        const width = wrapper.offsetWidth;
        const margin = parseInt(computedStyle.marginLeft) + parseInt(computedStyle.marginRight);
        
        return width + margin;
    }
    
    // Function to get number of visible cards
    function getVisibleCards() {
        const screenWidth = window.innerWidth;
        if (screenWidth <= 480) return 1;
        if (screenWidth <= 768) return 1;
        if (screenWidth <= 1024) return 2;
        return 3;
    }
    
    function updateFocused() {
        allWrappers.forEach((wrapper, index) => {
            wrapper.classList.remove('focused');
        });
        
        // Focus the center card
        const middleCard = allWrappers[currentIndex];
        if (middleCard) {
            middleCard.classList.add('focused');
        }
    }
    
    function slideToIndex(index, smooth = true) {
        const cardWidth = getCardWidth();
        const carouselWidth = carousel.offsetWidth;
        const visibleCards = getVisibleCards();
        
        if (smooth) {
            slider.style.transition = 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
        } else {
            slider.style.transition = 'none';
        }
        
        // Calculate offset to keep focused card centered
        const offset = (carouselWidth / 2) - (cardWidth / 2);
        const translateX = offset - (index * cardWidth);
        
        slider.style.transform = `translateX(${translateX}px)`;
        currentIndex = index;
        updateFocused();
    }
    
    function checkInfiniteLoop() {
        // If scrolled past original items on the right, jump to start
        if (currentIndex >= totalOriginal * 2) {
            setTimeout(() => {
                slideToIndex(totalOriginal, false);
            }, 500);
        }
        // If scrolled past original items on the left, jump to end
        else if (currentIndex < totalOriginal) {
            setTimeout(() => {
                slideToIndex(totalOriginal * 2 - 1, false);
            }, 500);
        }
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            slideToIndex(currentIndex + 1);
            checkInfiniteLoop();
        });
    }
    
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            slideToIndex(currentIndex - 1);
            checkInfiniteLoop();
        });
    }
    
    // Initialize at center with middle card focused
    slideToIndex(currentIndex, false);
    
    // Handle window resize
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            // Update all wrappers reference after resize
            allWrappers = document.querySelectorAll('.rating-wrapper');
            slideToIndex(currentIndex, false);
        }, 250);
    });
    
    // Touch/Swipe support for mobile
    let touchStartX = 0;
    let touchEndX = 0;
    
    carousel.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    
    carousel.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });
    
    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // Swiped left - go to next
                slideToIndex(currentIndex + 1);
                checkInfiniteLoop();
            } else {
                // Swiped right - go to previous
                slideToIndex(currentIndex - 1);
                checkInfiniteLoop();
            }
        }
    }
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            if (prevBtn) prevBtn.click();
        } else if (e.key === 'ArrowRight') {
            if (nextBtn) nextBtn.click();
        }
    });
}




// Sticky Navigation with No Jump Fix
      window.addEventListener("scroll", function () {
        const navbar = document.getElementById("navBar");
        const stickyNav = document.getElementById("sticky-nav");
        const spacer = document.getElementById("sticky-nav-spacer");
        const topSection = document.getElementById("top-section");
        const secL = document.querySelector(".secL");

        const topSectionHeight = topSection ? topSection.offsetHeight : 0;

        if (window.pageYOffset > topSectionHeight) {
          // Calculate sticky nav height before making it fixed
          if (!spacer.classList.contains("active")) {
            const stickyNavHeight = stickyNav.offsetHeight;
            spacer.style.height = stickyNavHeight + "px";
            spacer.classList.add("active");
          }
          
          navbar.classList.add("sticky");
          stickyNav.classList.add("fixed");
          if (secL) {
            secL.classList.add("sticky");
          }
        } else {
          navbar.classList.remove("sticky");
          stickyNav.classList.remove("fixed");
          spacer.classList.remove("active");
          spacer.style.height = "0";
          if (secL) {
            secL.classList.remove("sticky");
          }
        }
      });


      // Clock
      function updateClock() {
        const clockElement = document.getElementById("clock");
        if (clockElement) {
          const now = new Date();
          const options = {
            weekday: "long",
            year: "numeric",
            month: "short",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
          };
          clockElement.textContent = now.toLocaleDateString("en-US", options);
        }
      }
      setInterval(updateClock, 1000);
      updateClock();

      // Font Size Controls
      let currentFontSize = parseInt(localStorage.getItem("fontSize")) || 100;
      applyFontSize();

      function applyFontSize() {
        document.documentElement.style.fontSize = currentFontSize + "%";
        localStorage.setItem("fontSize", currentFontSize);
      }

      document
        .getElementById("font-increase")
        .addEventListener("click", function () {
          if (currentFontSize < 150) {
            currentFontSize += 10;
            applyFontSize();
            this.classList.add("active");
            setTimeout(() => this.classList.remove("active"), 300);
          }
        });

      document
        .getElementById("font-decrease")
        .addEventListener("click", function () {
          if (currentFontSize > 80) {
            currentFontSize -= 10;
            applyFontSize();
            this.classList.add("active");
            setTimeout(() => this.classList.remove("active"), 300);
          }
        });

      document
        .getElementById("font-reset")
        .addEventListener("click", function () {
          currentFontSize = 100;
          applyFontSize();
          this.classList.add("active");
          setTimeout(() => this.classList.remove("active"), 300);
        });

      // Color Inversion
      let isInverted = localStorage.getItem("inverted") === "true";
      if (isInverted) {
        document.body.classList.add("inverted");
        document.getElementById("invert-btn").classList.add("active");
      }

      document
        .getElementById("invert-btn")
        .addEventListener("click", function () {
          isInverted = !isInverted;
          document.body.classList.toggle("inverted");
          this.classList.toggle("active");
          localStorage.setItem("inverted", isInverted);
        });

      // Screen Reader Functionality
      let ttsEnabled = false;
      let currentUtterance = null;
      const speechSynthesis = window.speechSynthesis;

      function showNotification(message, type = "info") {
        const notification = document.getElementById("sr-notification");
        const colors = {
          success: "linear-gradient(135deg, #11998e 0%, #38ef7d 100%)",
          error: "linear-gradient(135deg, #eb3349 0%, #f45c43 100%)",
          warning: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
          info: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
        };

        notification.style.background = colors[type] || colors["info"];
        notification.textContent = message;
        notification.classList.add("show");

        setTimeout(() => {
          notification.classList.remove("show");
        }, 4000);
      }

      function speak(text) {
        if (!text || text.length === 0) return;

        if (speechSynthesis.speaking) {
          speechSynthesis.cancel();
        }

        text = text.replace(/\s+/g, " ").trim();
        if (text.length > 300) {
          text = text.substring(0, 300);
        }

        currentUtterance = new SpeechSynthesisUtterance(text);
        currentUtterance.rate = 1.0;
        currentUtterance.pitch = 1.0;
        currentUtterance.volume = 1.0;
        currentUtterance.lang = "en-US";

        speechSynthesis.speak(currentUtterance);
      }

      function enableScreenReader() {
        const readableSelectors =
          "p, h1, h2, h3, h4, h5, h6, li, button, a, label, span, .dropdown-item, .nav-link";
        const elements = document.querySelectorAll(readableSelectors);

        elements.forEach((element) => {
          if (element.id === "screen-reader-btn") return;

          element.addEventListener("mouseenter", function () {
            if (!ttsEnabled) return;

            let text = "";
            if (this.getAttribute("aria-label")) {
              text = this.getAttribute("aria-label");
            } else if (this.alt) {
              text = this.alt;
            } else {
              text = this.textContent.trim();
            }

            if (text.length > 2) {
              this.classList.add("sr-reading");
              speak(text);
            }
          });

          element.addEventListener("mouseleave", function () {
            this.classList.remove("sr-reading");
          });
        });
      }

      document
        .getElementById("screen-reader-btn")
        .addEventListener("click", function () {
          ttsEnabled = !ttsEnabled;
          this.classList.toggle("active");

          if (ttsEnabled) {
            this.textContent = "🔊 Screen Reader ON";
            enableScreenReader();
            showNotification(
              "🔊 Screen Reader Enabled - Hover over text to hear it read aloud",
              "success"
            );
            speak(
              "Screen Reader enabled. Hover over any text to hear it read aloud."
            );
          } else {
            this.textContent = "Screen Reader";
            showNotification("🔇 Screen Reader Disabled", "info");
            if (speechSynthesis.speaking) {
              speechSynthesis.cancel();
            }
            document.querySelectorAll(".sr-reading").forEach((el) => {
              el.classList.remove("sr-reading");
            });
          }
        });

      // Initialize on load
      enableScreenReader();