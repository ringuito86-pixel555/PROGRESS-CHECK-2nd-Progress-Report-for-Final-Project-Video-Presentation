// Smooth scrolling for nav links
const navLinks = document.querySelectorAll('.nav-links a');
const sections = Array.from(navLinks).map(link => document.querySelector(link.getAttribute('href')));

function setActiveLink(activeLink) {
  navLinks.forEach(link => link.classList.toggle('active', link === activeLink));
}

navLinks.forEach(link => {
  link.addEventListener('click', event => {
    event.preventDefault();
    const targetId = link.getAttribute('href');
    const section = document.querySelector(targetId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveLink(link);
    }
  });
});

function updateActiveNav() {
  const scrollPosition = window.scrollY + window.innerHeight / 3;
  let currentSection = sections[0];

  sections.forEach(section => {
    if (section.offsetTop <= scrollPosition) {
      currentSection = section;
    }
  });

  const currentLink = navLinks.find(link => link.getAttribute('href') === `#${currentSection.id}`);
  if (currentLink) {
    setActiveLink(currentLink);
  }
}

window.addEventListener('scroll', updateActiveNav);
updateActiveNav();

// Hero slider text content
const heroSlides = [
  {
    title: 'Hello Developers',
    description: 'Hi, I’m Renon — a passionate web designer and developer focused on building clean, responsive websites that make a strong first impression.'
  },
  {
    title: 'Create Beautiful Layouts',
    description: 'I enjoy turning ideas into polished interfaces with strong UX, accessible design, and clean code.'
  },
  {
    title: 'Build for the Web',
    description: 'My goal is to build websites that look great on every screen and work smoothly on every device.'
  }
];

let heroIndex = 0;
const heroTitle = document.querySelector('.hero-text h2');
const heroDescription = document.querySelector('.hero-text p');
const prevButton = document.querySelector('.arrow-btn.prev');
const nextButton = document.querySelector('.arrow-btn.next');

function updateHeroSlide(index) {
  const slide = heroSlides[index];
  if (slide) {
    heroTitle.textContent = slide.title;
    heroDescription.textContent = slide.description;
  }
}

prevButton.addEventListener('click', () => {
  heroIndex = (heroIndex - 1 + heroSlides.length) % heroSlides.length;
  updateHeroSlide(heroIndex);
});

nextButton.addEventListener('click', () => {
  heroIndex = (heroIndex + 1) % heroSlides.length;
  updateHeroSlide(heroIndex);
});

// Read more toggle
const readMoreButton = document.querySelector('.btn-read-more');
const aboutTextSection = document.querySelector('.about-text');
let readMoreExpanded = false;

function toggleReadMore() {
  const extraParagraphId = 'about-extra-text';
  let extraParagraph = document.getElementById(extraParagraphId);

  if (!readMoreExpanded) {
    extraParagraph = document.createElement('p');
    extraParagraph.id = extraParagraphId;
    extraParagraph.textContent = 'I enjoy learning new tools and techniques to improve every project. I focus on responsive design, usability, and fast-loading pages that leave a strong impression.';
    aboutTextSection.appendChild(extraParagraph);
    readMoreButton.textContent = 'SHOW LESS';
  } else {
    extraParagraph?.remove();
    readMoreButton.textContent = 'READ MORE';
  }

  readMoreExpanded = !readMoreExpanded;
}

readMoreButton.addEventListener('click', toggleReadMore);

// Contact form behavior
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

contactForm.addEventListener('submit', event => {
  event.preventDefault();
  const email = contactForm.querySelector('input[name="email"]').value.trim();
  const message = contactForm.querySelector('textarea[name="message"]').value.trim();

  if (!email || !message) {
    formStatus.textContent = 'Please fill in your email and message before sending.';
    formStatus.classList.remove('success');
    return;
  }

  contactForm.reset();
  formStatus.textContent = 'Thanks! Your message has been sent successfully.';
  formStatus.classList.add('success');

  setTimeout(() => {
    formStatus.textContent = '';
    formStatus.classList.remove('success');
  }, 5000);
});
