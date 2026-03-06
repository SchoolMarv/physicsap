/* ===================================
   PhysicsVerse - Main JavaScript
   Handles sidebar toggle, bubble
   effects, and UI interactions
   =================================== */

document.addEventListener('DOMContentLoaded', function () {
  initMobileSidebar();
  initBubbleEffect();
});

/* ===== Mobile Sidebar Toggle ===== */
function initMobileSidebar() {
  var toggle = document.querySelector('.mobile-toggle');
  var sidebar = document.querySelector('.sidebar');
  var overlay = document.querySelector('.sidebar-overlay');

  if (toggle && sidebar) {
    toggle.addEventListener('click', function () {
      sidebar.classList.toggle('open');
      if (overlay) overlay.classList.toggle('active');
    });
  }

  if (overlay) {
    overlay.addEventListener('click', function () {
      sidebar.classList.remove('open');
      if (overlay) overlay.classList.remove('active');
    });
  }
}

/* ===== Bubble Effect on Material Buttons ===== */
function initBubbleEffect() {
  var buttons = document.querySelectorAll('.material-btn');

  buttons.forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      /* Prevent default if it's a link-like behavior */
      e.preventDefault();

      /* Create bubbles at the click position */
      createBubbles(btn, e);

      /* Navigate after a short delay so the user sees the effect */
      var href = btn.getAttribute('data-href');
      if (href) {
        setTimeout(function () {
          window.location.href = href;
        }, 450);
      }
    });
  });
}

/**
 * Creates bubble particles inside a button container
 * at the position where the user clicked.
 */
function createBubbles(container, event) {
  var rect = container.getBoundingClientRect();
  var x = event.clientX - rect.left;
  var y = event.clientY - rect.top;

  for (var i = 0; i < 14; i++) {
    var bubble = document.createElement('span');
    bubble.classList.add('bubble');

    var size = Math.random() * 18 + 5;
    bubble.style.width = size + 'px';
    bubble.style.height = size + 'px';
    bubble.style.left = (x + (Math.random() - 0.5) * 80) + 'px';
    bubble.style.top = (y + (Math.random() - 0.5) * 30) + 'px';
    bubble.style.animationDuration = (Math.random() * 0.6 + 0.5) + 's';

    container.appendChild(bubble);

    /* Remove bubble element after animation ends */
    (function (b) {
      setTimeout(function () {
        b.remove();
      }, 1300);
    })(bubble);
  }
}
