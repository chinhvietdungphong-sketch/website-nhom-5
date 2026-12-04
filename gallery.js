/* Thu vien anh: Bo loc nhom, tim kiem nhanh va Lightbox mo anh lon */
(function () {
  var buttons = window.siteByClass('filter');
  var cards = window.siteByClass('gallery-card');
  var searchBox = document.getElementById('gallery-search');
  var countEl = document.getElementById('gallery-count');
  var currentFilter = 'all';

  /* Tao hop Lightbox */
  var backdrop = document.getElementById('lightbox-backdrop');
  var lbImg = document.getElementById('lb-img');
  var lbCaption = document.getElementById('lb-caption');
  var lbMeta = document.getElementById('lb-meta');
  var lbClose = document.getElementById('lb-close');
  var lbPrev = document.getElementById('lb-prev');
  var lbNext = document.getElementById('lb-next');
  var visibleCards = [];
  var currentIndex = -1;

  function applyFilter() {
    var q = searchBox ? window.siteNorm(window.siteTrim(searchBox.value)) : '';
    var shown = 0;
    visibleCards = [];
    for (var k = 0; k < cards.length; k++) {
      var card = cards[k];
      var matchCat = (currentFilter === 'all' || (' ' + card.className + ' ').indexOf(' ' + currentFilter + ' ') >= 0);
      var txt = window.siteNorm(card.innerText || card.textContent || '');
      var matchText = (!q || txt.indexOf(q) >= 0);
      if (matchCat && matchText) {
        card.style.display = '';
        visibleCards.push(card);
        shown++;
      } else {
        card.style.display = 'none';
      }
    }
    if (countEl) {
      countEl.innerHTML = 'Đang hiển thị <b>' + shown + '</b> / ' + cards.length + ' ảnh.';
    }
  }

  for (var i = 0; i < buttons.length; i++) {
    (function (btn) {
      window.siteOn(btn, 'click', function () {
        currentFilter = btn.getAttribute('data-filter') || 'all';
        for (var j = 0; j < buttons.length; j++) {
          buttons[j].className = buttons[j].className.replace(/\s*active\b/g, '');
        }
        btn.className += ' active';
        applyFilter();
      });
    })(buttons[i]);
  }

  if (searchBox) {
    window.siteOn(searchBox, 'keyup', applyFilter);
  }

  function openLightbox(idx) {
    if (!backdrop || !visibleCards.length) return;
    if (idx < 0) idx = visibleCards.length - 1;
    if (idx >= visibleCards.length) idx = 0;
    currentIndex = idx;
    var card = visibleCards[idx];
    var img = card.getElementsByTagName('img')[0];
    var meta = card.getElementsByTagName('span')[0];
    var cap = card.getElementsByTagName('p')[0];
    if (img) {
      lbImg.src = img.src;
      lbImg.alt = img.alt;
    }
    lbMeta.innerHTML = meta ? meta.innerHTML : '';
    lbCaption.innerHTML = cap ? cap.innerHTML : '';
    backdrop.style.display = 'block';
  }

  function closeLightbox() {
    if (backdrop) backdrop.style.display = 'none';
  }

  for (var m = 0; m < cards.length; m++) {
    (function (card) {
      var link = card.getElementsByTagName('a')[0];
      if (link) {
        window.siteOn(link, 'click', function (e) {
          e = e || window.event;
          if (e.preventDefault) e.preventDefault();
          for (var idx = 0; idx < visibleCards.length; idx++) {
            if (visibleCards[idx] === card) {
              openLightbox(idx);
              break;
            }
          }
          return false;
        });
      }
    })(cards[m]);
  }

  if (lbClose) window.siteOn(lbClose, 'click', closeLightbox);
  if (lbPrev) window.siteOn(lbPrev, 'click', function () { openLightbox(currentIndex - 1); });
  if (lbNext) window.siteOn(lbNext, 'click', function () { openLightbox(currentIndex + 1); });
  if (backdrop) {
    window.siteOn(backdrop, 'click', function (e) {
      e = e || window.event;
      var target = e.target || e.srcElement;
      if (target === backdrop) closeLightbox();
    });
  }
  window.siteOn(document, 'keydown', function (e) {
    e = e || window.event;
    if (backdrop && backdrop.style.display === 'block') {
      if (e.keyCode === 27) closeLightbox();
      if (e.keyCode === 37) openLightbox(currentIndex - 1);
      if (e.keyCode === 39) openLightbox(currentIndex + 1);
    }
  });

  applyFilter();
})();
