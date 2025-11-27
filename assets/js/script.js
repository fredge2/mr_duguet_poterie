/**
 * POTERIE DE GRÈS - JAVASCRIPT
 * Gestion du menu burger et interactions
 */

// ===== MENU BURGER =====
document.addEventListener('DOMContentLoaded', function() {
  const burgerBtn = document.querySelector('.burger-btn');
  const navMobile = document.querySelector('.nav-mobile');
  
  if (burgerBtn && navMobile) {
    // Toggle menu mobile
    burgerBtn.addEventListener('click', function() {
      burgerBtn.classList.toggle('active');
      navMobile.classList.toggle('active');
    });
    
    // Fermer le menu quand on clique sur un lien
    const mobileLinks = navMobile.querySelectorAll('.nav-link');
    mobileLinks.forEach(link => {
      link.addEventListener('click', function() {
        burgerBtn.classList.remove('active');
        navMobile.classList.remove('active');
      });
    });
  }
  
  // ===== ACTIVE LINK =====
  // Marquer le lien actif selon la page courante
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-link');
  
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
});

// ===== FORMULAIRE DE CONTACT =====
// Configuration EmailJS (à compléter par l'utilisateur)
const contactForm = document.getElementById('contact-form');

if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Récupérer les valeurs du formulaire
    const formData = {
      user_name: document.getElementById('user_name').value,
      user_email: document.getElementById('user_email').value,
      subject: document.getElementById('subject').value,
      message: document.getElementById('message').value
    };
    
    // TODO: Configuration EmailJS
    // Pour activer l'envoi d'emails :
    // 1. Créer un compte sur https://www.emailjs.com/
    // 2. Ajouter le SDK EmailJS dans contact.html avant script.js :
    //    <script src="https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/email.min.js"></script>
    // 3. Initialiser EmailJS avec votre Public Key
    // 4. Décommenter le code ci-dessous et remplacer les identifiants
    
    /*
    emailjs.init('YOUR_PUBLIC_KEY'); // Remplacer par votre Public Key
    
    emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', formData)
      .then(function(response) {
        alert('Message envoyé avec succès !');
        contactForm.reset();
      }, function(error) {
        alert('Erreur lors de l\'envoi du message. Veuillez réessayer.');
        console.error('EmailJS error:', error);
      });
    */
    
    // Simulation pour la démonstration (à retirer après configuration EmailJS)
    console.log('Données du formulaire:', formData);
    alert('Formulaire prêt ! Configurez EmailJS pour activer l\'envoi (voir instructions dans script.js)');
  });
}

// ===== SMOOTH SCROLL =====
// Défilement fluide pour les ancres
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href !== '#' && href !== '') {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    }
  });
});

// ===== ANIMATIONS AU SCROLL (optionnel) =====
// Observer pour animer les éléments au scroll
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

// Appliquer l'animation aux cartes (optionnel)
document.addEventListener('DOMContentLoaded', function() {
  const cards = document.querySelectorAll('.card, .gallery-item');
  cards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
  });
});
