document.addEventListener('DOMContentLoaded', () => {
  const html = document.querySelector('html');

  function burgerMenu() {
    const burger = document.querySelector('.burger');
    const mobileMenu = document.querySelector('.mobile-menu');
    const links = document.querySelectorAll('.burger-nav-panel li');
    burger.addEventListener('click', () => {
      burger.classList.toggle('active');
      mobileMenu.classList.toggle('active');

      if (mobileMenu.classList.contains('active')) {
        html.style.overflow = 'hidden';
      } else {
        html.style.overflow = '';
      }
    });

    links.forEach((link) => {
      link.addEventListener('click', () => {
        burger.classList.remove('active');
        mobileMenu.classList.remove('active');
        html.style.overflow = '';
      });
    });

    function aboveTabletSize() {
      if (window.innerWidth > 768) {
        burger.classList.remove('active');
        mobileMenu.classList.remove('active');
        html.style.overflow = '';
      }
    }

    window.addEventListener('resize', aboveTabletSize);
  }
  // -----------------modal

  function modal() {
    const modalBtns = document.querySelectorAll('.book-btn');
    const overlay = document.getElementById('overlay');
    const modal = document.getElementById('modal');
    const exitBtn = document.querySelector('.exit');

    function openModal() {
      if (!overlay) return;
      overlay.classList.add('active');
      overlay.setAttribute('aria-hidden', 'false');
      document.body.classList.add('modal-open');
    }

    function closeModal() {
      if (!overlay) return;
      overlay.classList.remove('active');
      overlay.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('modal-open');
    }

    modalBtns.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        openModal();
        html.style.overflow = 'hidden';
      });
    });

    exitBtn.addEventListener('click', () => {
      closeModal();
      html.style.overflow = '';
    });
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        closeModal();
        html.style.overflow = '';
      }
    });
  }

  // -------------- accordion
  function accordionState() {
    const detailsList = document.querySelectorAll('details');

    const openId = localStorage.getItem('openAccordion');
    if (openId) {
      const openDetails = document.getElementById(openId);
      if (openDetails) openDetails.setAttribute('open', 'true');
    }
    detailsList.forEach((details) => {
      details.addEventListener('toggle', () => {
        if (details.open) {
          detailsList.forEach((other) => {
            if (other !== details) other.removeAttribute('open');
          });

          localStorage.setItem('openAccordion', details.id);
        } else {
          const anyOpen = Array.from(detailsList).some((d) => d.open);
          if (!anyOpen) localStorage.removeItem('openAccordion');
        }
      });
    });
  }

  // ----------------- slider

  function initSlider() {
    const slider = document.querySelector('.portfolio__slider');
    const container = document.querySelector('.slider__container');
    const leftHoverArea = document.querySelector('.slider__hover-left');
    const rightHoverArea = document.querySelector('.slider__hover-right');

    let currentTranslate = 0;
    let isHovering = false;
    let hoverDirection = 0;
    let animationID = 0;

    function setSliderPosition() {
      const containerWidth = container.scrollWidth;
      const sliderWidth = slider.offsetWidth;

      const maxTranslate = sliderWidth - containerWidth;
      const minTranslate = -maxTranslate;

      if (currentTranslate > minTranslate) {
        currentTranslate = minTranslate;
      } else if (currentTranslate < maxTranslate) {
        currentTranslate = maxTranslate;
      }

      container.style.transform = `translateX(${currentTranslate}px)`;
    }

    function startHoverAnimation() {
      if (!isHovering) return;

      const scrollSpeed = 2;
      currentTranslate += hoverDirection * scrollSpeed;
      setSliderPosition();

      animationID = requestAnimationFrame(startHoverAnimation);
    }

    function handleMouseEnter(direction) {
      isHovering = true;
      hoverDirection = direction;
      startHoverAnimation();
    }

    function handleMouseLeave() {
      isHovering = false;
      hoverDirection = 0;
      cancelAnimationFrame(animationID);
    }

    let startX = 0;
    let startTranslate = 0;

    function handleTouchStart(e) {
      startX = e.touches[0].clientX;
      startTranslate = currentTranslate;
    }

    function handleTouchMove(e) {
      const currentX = e.touches[0].clientX;
      const diff = startX - currentX;
      currentTranslate = startTranslate - diff;
      setSliderPosition();
    }

    function addEventListeners() {
      if (window.matchMedia('(hover: hover)').matches) {
        leftHoverArea.addEventListener('mouseenter', () => handleMouseEnter(1));
        rightHoverArea.addEventListener('mouseenter', () => handleMouseEnter(-1));
        leftHoverArea.addEventListener('mouseleave', handleMouseLeave);
        rightHoverArea.addEventListener('mouseleave', handleMouseLeave);
      }

      slider.addEventListener('touchstart', handleTouchStart, {
        passive: true,
      });
      slider.addEventListener('touchmove', handleTouchMove, { passive: true });
    }

    setSliderPosition();
    addEventListeners();

    window.addEventListener('resize', setSliderPosition);
  }

  burgerMenu();
  modal();
  initSlider();
  accordionState();
});
