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
            weekday: "short",
            year: "numeric",
            month: "short",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
           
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