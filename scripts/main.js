// Add your javascript here
// Don't forget to add it into respective layouts where this js file is needed

$(document).ready(function() {
  AOS.init( {
    disable: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    // uncomment below for on-scroll animations to played only once
    // once: true  
  }); // initialize animate on scroll library
});

// Smooth scroll for links with hashes
$('a.smooth-scroll')
.click(function(event) {
  // On-page links
  if (
    location.pathname.replace(/^\//, '') == this.pathname.replace(/^\//, '') 
    && 
    location.hostname == this.hostname
  ) {
    // Figure out element to scroll to
    var target = $(this.hash);
    target = target.length ? target : $('[name=' + this.hash.slice(1) + ']');
    // Does a scroll target exist?
    if (target.length) {
      // Only prevent default if animation is actually gonna happen
      event.preventDefault();
      $('html, body').stop().animate({
        scrollTop: Math.max(0, target.offset().top - $('.navbar').outerHeight())
      }, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 1000, function() {
        var $target = $(target);
        $target.attr('tabindex', '-1');
        $target[0].focus({ preventScroll: true });
      });
    }
  }
});
