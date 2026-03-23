// navigation.js - Para sa lahat ng HTML files

// Mobile menu toggle
document.addEventListener('DOMContentLoaded', function() {
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.querySelector('.nav-menu');


  if (navToggle && navMenu) {
    navToggle.addEventListener('click', function() {
      navMenu.classList.toggle('show');
    });
  }

 
  const navLinks = document.querySelectorAll('.nav-menu li a');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navMenu) {
        navMenu.classList.remove('show');
      }
    });
  });


  const currentPage = window.location.pathname.split('/').pop();
  
  navLinks.forEach(link => {
    const linkPage = link.getAttribute('href').split('/').pop();
    

    link.classList.remove('active');
    
   
    if (linkPage === currentPage) {
      link.classList.add('active');
    }
    
    if (currentPage === '' || currentPage === 'index.html' || currentPage === '/') {
      if (linkPage === 'index.html' || link.getAttribute('href') === '../views/index.html') {
        link.classList.add('active');
      }
    }
    if (linkPage === currentPage.split('#')[0]) {
      link.classList.add('active');
    }
  });
});