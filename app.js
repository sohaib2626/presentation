document.addEventListener('DOMContentLoaded', () => {
  const slides = document.querySelectorAll('.slide');

  const prevBtn = document.getElementById('prevSlide');
  const nextBtn = document.getElementById('nextSlide');
  const fullscreenBtn = document.getElementById('fullscreenBtn');
  const progressBar = document.getElementById('progress-bar');
  let currentSlideIndex = 0;

  function updateSlide(index) {
    if (index < 0 || index >= slides.length) return;
    if (index === currentSlideIndex && document.body.hasAttribute('data-direction')) return;
    
    // Determine transition direction
    const direction = index > currentSlideIndex ? 'forward' : 'backward';
    document.body.setAttribute('data-direction', direction);

    // Update slides
    slides.forEach((slide, i) => {
      slide.classList.remove('active', 'exit-forward', 'exit-backward');
      
      if (i === index) {
        slide.classList.add('active');
      } else if (i === currentSlideIndex) {
        // Apply exit animation class to the old slide
        slide.classList.add(`exit-${direction}`);
      }
    });

    currentSlideIndex = index;
    
    // Update buttons
    prevBtn.style.opacity = currentSlideIndex === 0 ? '0.5' : '1';
    nextBtn.style.opacity = currentSlideIndex === slides.length - 1 ? '0.5' : '1';
    prevBtn.style.pointerEvents = currentSlideIndex === 0 ? 'none' : 'auto';
    nextBtn.style.pointerEvents = currentSlideIndex === slides.length - 1 ? 'none' : 'auto';

    // Update Progress Bar
    if (progressBar) {
      progressBar.style.width = ((currentSlideIndex) / (slides.length - 1)) * 100 + '%';
    }
  }

  // Initialize tsparticles
  if (window.tsParticles) {
    tsParticles.load("tsparticles", {
      fpsLimit: 60,
      particles: {
        number: {
          value: 40,
          density: {
            enable: true,
            value_area: 800
          }
        },
        color: {
          value: ["#06b6d4", "#8b5cf6", "#ef4444"]
        },
        shape: {
          type: "circle"
        },
        opacity: {
          value: 0.5,
          random: true,
          anim: {
            enable: true,
            speed: 1,
            opacity_min: 0.1,
            sync: false
          }
        },
        size: {
          value: 3,
          random: true,
          anim: {
            enable: false,
            speed: 40,
            size_min: 0.1,
            sync: false
          }
        },
        line_linked: {
          enable: true,
          distance: 150,
          color: "#8b5cf6",
          opacity: 0.2,
          width: 1
        },
        move: {
          enable: true,
          speed: 1,
          direction: "none",
          random: false,
          straight: false,
          out_mode: "out",
          bounce: false,
        }
      },
      interactivity: {
        detect_on: "canvas",
        events: {
          onhover: {
            enable: true,
            mode: "grab"
          },
          onclick: {
            enable: true,
            mode: "push"
          },
          resize: true
        },
        modes: {
          grab: {
            distance: 180,
            line_linked: {
              opacity: 0.4
            }
          },
          push: {
            particles_nb: 4
          }
        }
      },
      retina_detect: true
    });
  }

  // Initialize Vanilla Tilt
  if (window.VanillaTilt) {
    VanillaTilt.init(document.querySelectorAll(".glass-card"), {
      max: 10,
      speed: 400,
      glare: true,
      "max-glare": 0.15,
      scale: 1.02
    });
  }



  // Buttons
  prevBtn.addEventListener('click', () => {
    updateSlide(currentSlideIndex - 1);
  });

  nextBtn.addEventListener('click', () => {
    updateSlide(currentSlideIndex + 1);
  });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === ' ') {
      e.preventDefault();
      updateSlide(currentSlideIndex + 1);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      updateSlide(currentSlideIndex - 1);
    } else if (e.key === 'f' || e.key === 'F') {
      e.preventDefault();
      toggleFullScreen();
    }
  });

  // Fullscreen toggle logic
  function toggleFullScreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(err => {
        console.log(`Error attempting to enable fullscreen: ${err.message}`);
      });
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
  }

  if (fullscreenBtn) {
    fullscreenBtn.addEventListener('click', toggleFullScreen);
  }

  document.addEventListener('fullscreenchange', () => {
    if (!fullscreenBtn) return;
    const icon = fullscreenBtn.querySelector('i');
    if (document.fullscreenElement) {
      icon.setAttribute('data-lucide', 'minimize');
    } else {
      icon.setAttribute('data-lucide', 'maximize');
    }
    if (window.lucide) {
      lucide.createIcons();
    }
  });

  // Initialize
  updateSlide(0);
});
