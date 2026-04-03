/* ══════════════════════════════════════════
   Nandini Portfolio — script.js
   ══════════════════════════════════════════ */

$(document).ready(function () {

  // ── Tooltips ──
  document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach(function(el) {
    new bootstrap.Tooltip(el);
  });

  // ── Popovers ──
  document.querySelectorAll('[data-bs-toggle="popover"]').forEach(function(el) {
    new bootstrap.Popover(el, { trigger: 'click' });
  });

  // ── Toggle Content ──
  $('#toggleBtn').click(function () {
    $('#toggleContent').fadeToggle(400);
    $(this).find('i').toggleClass('bi-eye bi-eye-slash');
  });

  // ── Color Changer ──
  var colors = [
    'rgba(249,115,22,.08)',
    'rgba(20,184,166,.08)',
    'rgba(167,139,250,.08)',
    'rgba(251,191,36,.08)'
  ];
  var ci = 0;
  $('#colorBtn').click(function () {
    ci = (ci + 1) % colors.length;
    $('#animBox').css('background', colors[ci]);
  });

  // ── Shake / Animate ──
  $('#shakeBtn').click(function () {
    $('#animBox')
      .animate({ marginLeft: '15px' }, 100)
      .animate({ marginLeft: '-15px' }, 100)
      .animate({ marginLeft: '10px' }, 80)
      .animate({ marginLeft: '-10px' }, 80)
      .animate({ marginLeft: '0' }, 80);
    $('#animText').text('⚡ Animated with jQuery!');
    setTimeout(function () { $('#animText').text('Hover or Click Me!'); }, 2000);
  });

  // ── Hover Zone ──
  $('#hoverZone').hover(
    function () {
      $(this).css({ background: 'rgba(249,115,22,.1)', borderColor: 'rgba(249,115,22,.4)', color: 'var(--accent)' });
      $(this).html('<i class="bi bi-cursor-fill me-2"></i>You hovered me! jQuery works! 🎉');
    },
    function () {
      $(this).css({ background: 'transparent', borderColor: 'var(--border)', color: 'var(--muted)' });
      $(this).html('<i class="bi bi-cursor me-2"></i>Hover over me!');
    }
  );

  // ── Contact Form Validation ──
  $('#submitBtn').click(function () {
    var name  = $('#contactName').val().trim();
    var email = $('#contactEmail').val().trim();
    var msg   = $('#contactMsg').val().trim();
    var agree = $('#agreeCheck').is(':checked');

    $('#contactName, #contactEmail, #contactMsg').removeClass('is-valid is-invalid');

    var valid = true;
    if (!name)  { $('#contactName').addClass('is-invalid');  valid = false; }
    else        { $('#contactName').addClass('is-valid'); }
    if (!email || !email.includes('@')) { $('#contactEmail').addClass('is-invalid'); valid = false; }
    else        { $('#contactEmail').addClass('is-valid'); }
    if (!msg)   { $('#contactMsg').addClass('is-invalid');   valid = false; }
    else        { $('#contactMsg').addClass('is-valid'); }

    if (valid && agree) {
      new bootstrap.Modal(document.getElementById('successModal')).show();
    } else if (!agree) {
      alert('Please agree to be contacted before submitting.');
    }
  });

  // ── Navbar Shrink on Scroll ──
  $(window).scroll(function () {
    if ($(this).scrollTop() > 50) {
      $('.navbar').css('padding', '.6rem 0');
    } else {
      $('.navbar').css('padding', '1rem 0');
    }
  });

  // ── Active Nav Link on Scroll ──
  $(window).scroll(function () {
    $('section').each(function () {
      var top    = $(this).offset().top - 100;
      var bottom = top + $(this).outerHeight();
      if ($(window).scrollTop() >= top && $(window).scrollTop() < bottom) {
        $('.nav-link').removeClass('active');
        var id = $(this).attr('id');
        $('.nav-link[href="#' + id + '"]').addClass('active');
      }
    });
  });

});
