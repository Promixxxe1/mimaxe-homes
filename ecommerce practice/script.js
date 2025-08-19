const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
const navLinkItems = navLinks.querySelectorAll('a');

// Toggle nav and hamburger icon
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
  hamburger.classList.toggle('active');
});

// Close nav when a link is clicked
navLinkItems.forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
    hamburger.classList.remove('active');
  });
});

// Close nav when clicking outside the navbar
document.addEventListener('click', (e) => {
  const isClickInsideNavbar = e.target.closest('.navbar');
  if (!isClickInsideNavbar) {
    navLinks.classList.remove('active');
    hamburger.classList.remove('active');
  }
});

// pop-up alert when click send button
const send = document.getElementsByClassName('submit');

send.addEventListener('click', () => {
  
})
