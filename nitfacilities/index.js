// window.addEventListener('scroll', function () {
//     const navbar = document.getElementById('navBar');
//     if (window.scrollY > 0) {
//       navbar.classList.add('sticky');
//     } else {
//       navbar.classList.remove('sticky');
//     }
//   });
// const topSection = document.getElementById('top-section');
// const vid = document.getElementById('vid');
// const vidContainer = document.querySelector('.vid');
// vid.style.top = topSection.offsetHeight + "px";

// const observer = new ResizeObserver(() => {
//   vidContainer.style.top = topSection.offsetHeight + "px";
// });
// observer.observe(topSection);

function updateClock() {
      const now = new Date();
      const options = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      };
      document.getElementById('clock').textContent = now.toLocaleString('en-IN', options);
}
setInterval(updateClock,1000); // Update every second
updateClock(); // Initial call