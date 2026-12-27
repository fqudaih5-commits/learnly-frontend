document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.querySelector('.menu-toggle');
  const mainNav = document.querySelector('.main-nav');

  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'إغلاق القائمة' : 'فتح القائمة');
      menuToggle.classList.toggle('is-open', isOpen);
    });

    mainNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'فتح القائمة');
        menuToggle.classList.remove('is-open');
      });
    });
  }

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealItems.length) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  const filterButtons = document.querySelectorAll('.filter-button');
  const courseItems = document.querySelectorAll('.course-item');
  const searchInput = document.querySelector('#course-search');
  const emptyState = document.querySelector('#empty-state');
  let activeFilter = 'all';

  const updateCourses = () => {
    const query = searchInput ? searchInput.value.trim().toLowerCase() : '';
    let visibleCount = 0;
    courseItems.forEach((course) => {
      const matchesFilter = activeFilter === 'all' || course.dataset.category === activeFilter;
      const matchesSearch = !query || course.dataset.title.toLowerCase().includes(query);
      const shouldShow = matchesFilter && matchesSearch;
      course.hidden = !shouldShow;
      if (shouldShow) visibleCount += 1;
    });
    if (emptyState) emptyState.hidden = visibleCount !== 0;
  };

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      filterButtons.forEach((item) => item.classList.remove('active'));
      button.classList.add('active');
      activeFilter = button.dataset.filter;
      updateCourses();
    });
  });
  if (searchInput) searchInput.addEventListener('input', updateCourses);

  const details = document.querySelectorAll('.syllabus-list details, .faq-grid details');
  details.forEach((detail) => {
    detail.addEventListener('toggle', () => {
      const marker = detail.querySelector('summary b, summary span:last-child');
      if (marker && detail.closest('.syllabus-list')) marker.textContent = detail.open ? '−' : '+';
    });
  });

  const form = document.querySelector('#enroll-form');
  const formMessage = document.querySelector('#form-message');
  if (form && formMessage) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const requiredFields = [...form.querySelectorAll('[required]')];
      let isValid = true;
      requiredFields.forEach((field) => {
        const value = field.value.trim();
        const fieldValid = value !== '' && (field.type !== 'email' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value));
        field.classList.toggle('invalid', !fieldValid);
        if (!fieldValid) isValid = false;
      });

      if (!isValid) {
        formMessage.className = 'form-message error';
        formMessage.textContent = 'تحقق من الحقول المطلوبة وأدخل بريدًا إلكترونيًا صحيحًا.';
        const firstInvalid = form.querySelector('.invalid');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      formMessage.className = 'form-message success';
      formMessage.textContent = 'تم التسجيل بنجاح! ستصلك رسالة البداية خلال دقائق.';
      form.reset();
      form.querySelectorAll('.invalid').forEach((field) => field.classList.remove('invalid'));
    });

    form.querySelectorAll('input, select').forEach((field) => {
      field.addEventListener('input', () => field.classList.remove('invalid'));
      field.addEventListener('change', () => field.classList.remove('invalid'));
    });
  }
});
