// js/main.js
document.addEventListener('DOMContentLoaded', function() {
    
    // NOTE: Mobile menu handlers are implemented once at the end of the file
    // to avoid duplicate listeners that could toggle the menu open then closed
    // immediately on a single click.
    
    // Animation au scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);
    
    // Observer les éléments à animer
    const animatedElements = document.querySelectorAll('.service-card, .testimonial, .menu-item, .event-card');
    animatedElements.forEach(el => {
        observer.observe(el);
    });
    
    // Système d'onglets pour la page menu
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabContents = document.querySelectorAll('.tab-content');
    
    if (tabButtons.length > 0) {
        tabButtons.forEach(button => {
            button.addEventListener('click', function() {
                const tabId = this.getAttribute('data-tab');
                
                // Mettre à jour les boutons
                tabButtons.forEach(btn => {
                    btn.classList.remove('tab-active');
                    btn.classList.add('bg-gray-100', 'text-gray-800');
                });
                
                this.classList.remove('bg-gray-100', 'text-gray-800');
                this.classList.add('tab-active');
                
                // Mettre à jour le contenu
                tabContents.forEach(content => {
                    content.classList.add('hidden');
                });
                
                document.getElementById(tabId).classList.remove('hidden');
            });
        });
    }
    
    // Système de réservation (formulaire)
    const reservationForm = document.getElementById('reservation-form');
    
    if (reservationForm) {
        reservationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Récupérer les données du formulaire
            const formData = new FormData(this);
            const data = Object.fromEntries(formData);
            
            // Simuler l'envoi (en production, envoyer à un serveur)
            console.log('Réservation soumise:', data);
            
            // Afficher un message de confirmation
            const successMessage = document.createElement('div');
            successMessage.className = 'bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mt-4';
            successMessage.innerHTML = `
                <strong>Réservation envoyée !</strong>
                <p class="text-sm mt-1">Nous vous confirmons votre réservation pour ${data.date} à ${data.time}. Vous recevrez un email de confirmation sous peu.</p>
            `;
            
            // Ajouter le message après le formulaire
            reservationForm.parentNode.insertBefore(successMessage, reservationForm.nextSibling);
            
            // Réinitialiser le formulaire
            reservationForm.reset();
            
            // Supprimer le message après 5 secondes
            setTimeout(() => {
                successMessage.remove();
            }, 5000);
        });
    }
    
    // Compteur de visiteurs (simulation)
    const visitorCount = document.getElementById('visitor-count');
    if (visitorCount) {
        // Générer un nombre aléatoire entre 1200 et 1500 pour simuler les visiteurs
        const count = Math.floor(Math.random() * 300) + 1200;
        visitorCount.textContent = count.toLocaleString();
    }
    
    // Date du jour dans le formulaire de réservation
    const dateInput = document.getElementById('reservation-date');
    if (dateInput) {
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        
        // Formater la date pour l'input (YYYY-MM-DD)
        const formattedDate = tomorrow.toISOString().split('T')[0];
        dateInput.min = formattedDate;
        
        // Définir une date par défaut (demain)
        dateInput.value = formattedDate;
    }
    
    // Changement de thème (clair/sombre) - optionnel
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', function() {
            document.documentElement.classList.toggle('dark');
            
            // Sauvegarder la préférence
            if (document.documentElement.classList.contains('dark')) {
                localStorage.setItem('theme', 'dark');
            } else {
                localStorage.setItem('theme', 'light');
            }
        });
        
        // Vérifier la préférence sauvegardée
        if (localStorage.getItem('theme') === 'dark') {
            document.documentElement.classList.add('dark');
        }
    }
    
    // Carousel pour les images (optionnel - à implémenter si nécessaire)
    const carousels = document.querySelectorAll('.carousel');
    carousels.forEach(carousel => {
        let currentIndex = 0;
        const items = carousel.querySelectorAll('.carousel-item');
        const prevButton = carousel.querySelector('.carousel-prev');
        const nextButton = carousel.querySelector('.carousel-next');
        
        if (prevButton && nextButton) {
            prevButton.addEventListener('click', () => {
                items[currentIndex].classList.add('hidden');
                currentIndex = (currentIndex - 1 + items.length) % items.length;
                items[currentIndex].classList.remove('hidden');
            });
            
            nextButton.addEventListener('click', () => {
                items[currentIndex].classList.add('hidden');
                currentIndex = (currentIndex + 1) % items.length;
                items[currentIndex].classList.remove('hidden');
            });
        }
    });
});
// Gestion des formulaires supplémentaires
const eventForm = document.getElementById('event-form');
if (eventForm) {
    eventForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(this);
        const data = Object.fromEntries(formData);
        
        console.log('Demande d\'événement soumise:', data);
        
        // Afficher un message de confirmation
        const successMessage = document.createElement('div');
        successMessage.className = 'bg-green-800 border border-green-600 text-white px-4 py-3 rounded mt-6';
        successMessage.innerHTML = `
            <strong>Demande envoyée !</strong>
            <p class="text-sm mt-1">Notre équipe événementielle vous contactera dans les 24 heures pour discuter de votre projet.</p>
        `;
        
        eventForm.parentNode.insertBefore(successMessage, eventForm.nextSibling);
        eventForm.reset();
        
        setTimeout(() => {
            successMessage.remove();
        }, 5000);
    });
}

// Gestion des dates dans les formulaires
const dateInputs = document.querySelectorAll('input[type="date"]');
dateInputs.forEach(input => {
    if (input.id.includes('date') && !input.value) {
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        
        const formattedDate = tomorrow.toISOString().split('T')[0];
        input.min = formattedDate;
        
        if (!input.value && input.id !== 'event-date') {
            input.value = formattedDate;
        }
    }
});

// Gestion des boutons de formule traiteur
const formulaButtons = document.querySelectorAll('.bg-gray-200, .bg-white');
formulaButtons.forEach(button => {
    button.addEventListener('click', function() {
        if (this.textContent.includes('Sélectionner')) {
            const formulaName = this.closest('.bg-gray-50, .bg-gradient-to-r').querySelector('h3').textContent;
            alert(`Vous avez sélectionné la ${formulaName}. Notre équipe vous contactera pour finaliser les détails.`);
            
            const cateringForm = document.getElementById('catering-form');
            if (cateringForm) {
                cateringForm.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});

// Gestion du formulaire traiteur
const cateringForm = document.getElementById('catering-request-form');
if (cateringForm) {
    cateringForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(this);
        const data = Object.fromEntries(formData);
        
        console.log('Demande de devis traiteur soumise:', data);
        
        const successMessage = document.createElement('div');
        successMessage.className = 'bg-green-800 border border-green-600 text-white px-4 py-3 rounded mt-6';
        successMessage.innerHTML = `
            <strong>Demande envoyée !</strong>
            <p class="text-sm mt-1">Notre équipe traiteur vous contactera dans les 24 heures avec un devis personnalisé.</p>
        `;
        
        cateringForm.parentNode.insertBefore(successMessage, cateringForm.nextSibling);
        cateringForm.reset();
        
        setTimeout(() => {
            successMessage.remove();
        }, 5000);
    });
}

// Galerie de nourriture - Filtrage
const galleryFilters = document.querySelectorAll('.gallery-filter');
const galleryItems = document.querySelectorAll('.gallery-item');

if (galleryFilters.length > 0) {
    galleryFilters.forEach(filter => {
        filter.addEventListener('click', function() {
            // Mettre à jour les boutons actifs
            galleryFilters.forEach(btn => {
                btn.classList.remove('active', 'bg-amber-700', 'text-white');
                btn.classList.add('bg-gray-100', 'text-gray-800');
            });
            
            this.classList.remove('bg-gray-100', 'text-gray-800');
            this.classList.add('active', 'bg-amber-700', 'text-white');
            
            // Filtrer les éléments
            const filterValue = this.getAttribute('data-filter');
            
            galleryItems.forEach(item => {
                const category = item.getAttribute('data-category');
                
                if (filterValue === 'all' || filterValue === category) {
                    item.classList.remove('hidden');
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'translateY(0)';
                    }, 10);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        item.classList.add('hidden');
                    }, 300);
                }
            });
        });
    });
}

// Lightbox pour la galerie
const lightbox = document.createElement('div');
lightbox.className = 'lightbox';
lightbox.innerHTML = `
    <button class="lightbox-close">&times;</button>
    <div class="lightbox-content">
        <img class="lightbox-img" src="" alt="">
        <div class="lightbox-caption"></div>
    </div>
    <div class="lightbox-nav">
        <button class="lightbox-prev"><i class="fas fa-chevron-left"></i></button>
        <button class="lightbox-next"><i class="fas fa-chevron-right"></i></button>
    </div>
`;

document.body.appendChild(lightbox);

let currentGalleryIndex = 0;
const galleryImages = Array.from(galleryItems).map(item => ({
    src: item.querySelector('img').src,
    title: item.querySelector('h3')?.textContent || '',
    description: item.querySelector('p')?.textContent || '',
    price: item.querySelector('.text-sm:last-child')?.textContent || ''
}));

// Ouvrir la lightbox au clic sur une image
galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => {
        currentGalleryIndex = index;
        updateLightbox();
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
});

// Fermer la lightbox
lightbox.querySelector('.lightbox-close').addEventListener('click', () => {
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto';
});

// Navigation dans la lightbox
lightbox.querySelector('.lightbox-prev').addEventListener('click', () => {
    currentGalleryIndex = (currentGalleryIndex - 1 + galleryImages.length) % galleryImages.length;
    updateLightbox();
});

lightbox.querySelector('.lightbox-next').addEventListener('click', () => {
    currentGalleryIndex = (currentGalleryIndex + 1) % galleryImages.length;
    updateLightbox();
});

// Fermer la lightbox avec la touche Échap
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
    
    // Navigation au clavier
    if (lightbox.classList.contains('active')) {
        if (e.key === 'ArrowLeft') {
            currentGalleryIndex = (currentGalleryIndex - 1 + galleryImages.length) % galleryImages.length;
            updateLightbox();
        }
        if (e.key === 'ArrowRight') {
            currentGalleryIndex = (currentGalleryIndex + 1) % galleryImages.length;
            updateLightbox();
        }
    }
});

// Mettre à jour le contenu de la lightbox
function updateLightbox() {
    const currentImage = galleryImages[currentGalleryIndex];
    const lightboxImg = lightbox.querySelector('.lightbox-img');
    const lightboxCaption = lightbox.querySelector('.lightbox-caption');
    
    lightboxImg.src = currentImage.src;
    lightboxImg.alt = currentImage.title;
    
    lightboxCaption.innerHTML = `
        <h3 class="text-xl font-bold mb-2">${currentImage.title}</h3>
        <p class="mb-2">${currentImage.description}</p>
        <p class="text-amber-300 font-medium">${currentImage.price}</p>
    `;
    
    // Animation de fondu
    lightboxImg.style.opacity = '0';
    setTimeout(() => {
        lightboxImg.style.opacity = '1';
    }, 300);
}

// Animation au scroll pour la galerie
const galleryObserver = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

// Observer les éléments de la galerie
galleryItems.forEach(item => {
    galleryObserver.observe(item);
});

// Menu mobile avec animation
const mobileMenuButton = document.getElementById('mobile-menu-button');
const mobileMenu = document.getElementById('mobile-menu');

if (mobileMenuButton) {
    mobileMenuButton.addEventListener('click', function() {
        mobileMenu.classList.toggle('hidden');
        this.classList.toggle('active');
        
        // Animation du burger
        const icon = this.querySelector('i');
        if (mobileMenu.classList.contains('hidden')) {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        } else {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        }
    });
}

// Fermer le menu mobile en cliquant sur un lien
const mobileLinks = document.querySelectorAll('#mobile-menu a');
mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        mobileMenuButton.classList.remove('active');
        const icon = mobileMenuButton.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    });
});

// Fermer le menu mobile en cliquant à l'extérieur
document.addEventListener('click', function(event) {
    if (mobileMenuButton && mobileMenu) {
        const isClickInsideMenu = mobileMenu.contains(event.target);
        const isClickOnButton = mobileMenuButton.contains(event.target);
        
        if (!isClickInsideMenu && !isClickOnButton && !mobileMenu.classList.contains('hidden')) {
            mobileMenu.classList.add('hidden');
            mobileMenuButton.classList.remove('active');
            const icon = mobileMenuButton.querySelector('i');
            if (icon) {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        }
    }
});