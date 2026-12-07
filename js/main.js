/**
 * main.js — Portfolio: Abubeker Zerihun
 * Handles: AOS init, mobile nav, ScrollSpy, skill bar animation,
 *          portfolio filtering, smooth scroll, back-to-top.
 */

(function () {
  'use strict';

  /* =============================================
     AOS — Animate On Scroll
  ============================================= */
  AOS.init({
    duration: 700,
    easing: 'ease-in-out',
    once: true,
    offset: 60,
  });

  /* =============================================
     Mobile Navigation
  ============================================= */
  const sidebar  = document.getElementById('sidebar');
  const overlay  = document.getElementById('nav-overlay');
  const toggle   = document.getElementById('nav-toggle');

  function openNav() {
    sidebar.classList.add('open');
    overlay.classList.add('visible');
    toggle.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeNav() {
    sidebar.classList.remove('open');
    overlay.classList.remove('visible');
    toggle.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (toggle) toggle.addEventListener('click', function () {
    sidebar.classList.contains('open') ? closeNav() : openNav();
  });

  if (overlay) overlay.addEventListener('click', closeNav);

  // Close nav when a nav link is clicked (mobile)
  document.querySelectorAll('.nav-menu a').forEach(function (link) {
    link.addEventListener('click', function () {
      if (window.innerWidth <= 768) closeNav();
    });
  });

  /* =============================================
     Smooth scroll for all anchor links
  ============================================= */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      var offset = window.innerWidth <= 768 ? 56 : 0;
      var top = target.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  });

  /* =============================================
     ScrollSpy — highlight active nav link
  ============================================= */
  var sections = document.querySelectorAll('section[id]');
  var navLinks = document.querySelectorAll('.nav-menu a');

  function activateNavLink() {
    var scrollPos = window.pageYOffset + (window.innerWidth <= 768 ? 70 : 80);
    var current = '';

    sections.forEach(function (sec) {
      if (sec.offsetTop <= scrollPos) {
        current = sec.getAttribute('id');
      }
    });

    navLinks.forEach(function (link) {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', activateNavLink, { passive: true });
  activateNavLink();

  /* =============================================
     Skill bars — animate when in viewport
  ============================================= */
  var skillsAnimated = false;

  function animateSkillBars() {
    if (skillsAnimated) return;
    var skillsSection = document.getElementById('skills');
    if (!skillsSection) return;

    var rect = skillsSection.getBoundingClientRect();
    if (rect.top < window.innerHeight - 80) {
      skillsAnimated = true;
      document.querySelectorAll('.skill-bar-fill').forEach(function (bar) {
        var pct = bar.getAttribute('data-pct');
        bar.style.width = pct + '%';
      });
    }
  }

  window.addEventListener('scroll', animateSkillBars, { passive: true });
  animateSkillBars();

  /* =============================================
     Portfolio filtering
  ============================================= */
  var filterBtns = document.querySelectorAll('.filter-btn');
  var portfolioItems = document.querySelectorAll('.portfolio-item');

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      // Update active button
      filterBtns.forEach(function (b) { b.classList.remove('active'); });
      this.classList.add('active');

      var filter = this.getAttribute('data-filter');

      portfolioItems.forEach(function (item) {
        if (filter === 'all' || item.getAttribute('data-category') === filter) {
          item.style.display = '';
          item.style.animation = 'fadeIn 0.4s ease forwards';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });

  /* =============================================
     Back to top button
  ============================================= */
  var backToTop = document.getElementById('back-to-top');

  window.addEventListener('scroll', function () {
    if (window.pageYOffset > 300) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  }, { passive: true });

  if (backToTop) {
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* =============================================
     Contact form — basic mailto fallback
  ============================================= */
  var contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var name    = document.getElementById('cf-name').value.trim();
      var email   = document.getElementById('cf-email').value.trim();
      var subject = document.getElementById('cf-subject').value.trim();
      var message = document.getElementById('cf-message').value.trim();
      var mailto  = 'mailto:AbubekerZerihun44@gmail.com'
                  + '?subject=' + encodeURIComponent(subject || 'Portfolio Contact from ' + name)
                  + '&body='    + encodeURIComponent('Name: ' + name + '\nEmail: ' + email + '\n\n' + message);
      window.location.href = mailto;
    });
  }

})();
