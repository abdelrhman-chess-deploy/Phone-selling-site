$(document).ready(function() {
    // تهيئة Isotope
    var $grid = $('.xgrid').isotope({
      itemSelector: '.card',
      layoutMode: 'fitRows'
    });
    $('.filter-button-group').on('click', 'button', function() {
      var filterValue = $(this).attr('data-filter');
      $grid.isotope({ filter: filterValue });
    });
  });