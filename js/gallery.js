// Petal & Fern — simple client-side gallery filter
document.addEventListener('DOMContentLoaded', function () {
  var buttons = document.querySelectorAll('.filter-btn');
  var items = document.querySelectorAll('.gallery-col');
  var noResults = document.getElementById('noResults');

  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      buttons.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');

      var filter = btn.getAttribute('data-filter');
      var visibleCount = 0;

      items.forEach(function (item) {
        var match = filter === 'all' || item.getAttribute('data-cat') === filter;
        item.style.display = match ? '' : 'none';
        if (match) visibleCount++;
      });

      noResults.style.display = visibleCount === 0 ? 'block' : 'none';
    });
  });
});
