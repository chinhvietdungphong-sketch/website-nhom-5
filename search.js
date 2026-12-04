/* Tim kiem toan website - Khong dau tieng Viet, khong can may chu */
(function () {
  var form = document.getElementById('search-form');
  var input = document.getElementById('search-query');
  var filterEl = document.getElementById('search-type');
  var out = document.getElementById('search-results');
  if (!form || !input || !out) return;

  function escHtml(s) {
    return (s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function run() {
    var q = window.siteTrim(input.value);
    var n = window.siteNorm(q);
    var cat = filterEl ? filterEl.value : 'all';
    var hits = [];
    var h = '';

    out.innerHTML = '';
    if (!q) {
      out.innerHTML = '<p class="callout">Nhập từ khóa tiếng Việt có dấu hoặc không dấu (ví dụ: <i>dinh luat ohm</i>, <i>contactor</i>, <i>an toan dien</i>, <i>may nen</i>) để tìm kiếm.</p>';
      return;
    }

    if (typeof SITE_PAGES === 'undefined') {
      out.innerHTML = '<p class="callout warning">Không tải được chỉ mục tìm kiếm (site-data.js).</p>';
      return;
    }

    for (var i = 0; i < SITE_PAGES.length; i++) {
      var p = SITE_PAGES[i];
      if (cat !== 'all' && p.category !== cat) continue;
      var hay = window.siteNorm(p.title + ' ' + p.description + ' ' + p.text);
      if (hay.indexOf(n) >= 0) {
        hits.push(p);
      }
    }

    if (!hits.length) {
      out.innerHTML = '<p class="callout warning">Không tìm thấy kết quả phù hợp với từ khóa "<b>' + escHtml(q) + '</b>". Hãy thử từ khóa ngắn hơn hoặc kiểm tra chính tả.</p>';
      return;
    }

    h = '<p><b>Tìm thấy ' + hits.length + ' trang phù hợp</b> cho từ khóa "' + escHtml(q) + '":</p>';
    for (var j = 0; j < hits.length; j++) {
      var item = hits[j];
      h += '<a class="search-result" href="' + item.file + '">' +
           '<b>' + escHtml(item.title) + '</b>' +
           '<span>' + escHtml(item.description) + '</span>' +
           '</a>';
    }
    out.innerHTML = h;
  }

  window.siteOn(form, 'submit', function (e) {
    e = e || window.event;
    if (e.preventDefault) e.preventDefault();
    run();
    return false;
  });

  if (filterEl) {
    window.siteOn(filterEl, 'change', run);
  }

  var term = window.siteQuery('q');
  if (term) {
    input.value = term;
    run();
  }
})();
