/* Tien ich dung chung - Tuong thich ES3/ES5 va Dreamweaver 8 */
(function () {
  function trim(s) {
    return (s || '').replace(/^\s+|\s+$/g, '');
  }

  function norm(s) {
    return (s || '').toLowerCase()
      .replace(/[àáạảãâầấậẩẫăằắặẳẵ]/g, 'a')
      .replace(/[èéẹẻẽêềếệểễ]/g, 'e')
      .replace(/[ìíịỉĩ]/g, 'i')
      .replace(/[òóọỏõôồốộổỗơờớợởỡ]/g, 'o')
      .replace(/[ùúụủũưừứựửữ]/g, 'u')
      .replace(/[ỳýỵỷỹ]/g, 'y')
      .replace(/đ/g, 'd');
  }

  function byClass(name) {
    var all = document.getElementsByTagName('*');
    var out = [];
    var rx = new RegExp('(^|\\s)' + name + '(\\s|$)');
    for (var i = 0; i < all.length; i++) {
      if (rx.test(all[i].className || '')) {
        out.push(all[i]);
      }
    }
    return out;
  }

  function on(el, event, fn) {
    if (!el) return;
    if (el.addEventListener) {
      el.addEventListener(event, fn, false);
    } else if (el.attachEvent) {
      el.attachEvent('on' + event, fn);
    } else {
      el['on' + event] = fn;
    }
  }

  function query(name) {
    var match = location.search.match(new RegExp('[?&]' + name + '=([^&]*)'));
    if (!match) return '';
    try {
      return decodeURIComponent(match[1].replace(/\+/g, ' '));
    } catch (e) {
      return match[1];
    }
  }

  window.siteNorm = norm;
  window.siteTrim = trim;
  window.siteByClass = byClass;
  window.siteOn = on;
  window.siteQuery = query;

  /* Giữ lại giá trị tìm kiếm trên thanh đầu trang */
  var topInput = document.getElementById('qtop');
  if (topInput && query('q')) {
    topInput.value = query('q');
  }

  /* Nút bật/tắt menu trên điện thoại */
  var navBtn = document.getElementById('nav-toggle');
  var navMenu = document.getElementById('main-nav');
  if (navBtn && navMenu) {
    on(navBtn, 'click', function () {
      if ((' ' + navMenu.className + ' ').indexOf(' open ') >= 0) {
        navMenu.className = navMenu.className.replace(/\s*open\b/g, '');
      } else {
        navMenu.className += ' open';
      }
    });
  }

  /* Nút hiện/ẩn đáp án tự kiểm tra trong từng bài học */
  var toggles = byClass('toggle-answer');
  for (var i = 0; i < toggles.length; i++) {
    (function (btn) {
      on(btn, 'click', function () {
        var targetId = btn.getAttribute('data-target');
        var panel = document.getElementById(targetId);
        if (!panel) return;
        if (panel.style.display === 'block') {
          panel.style.display = 'none';
          btn.innerHTML = 'Xem đáp án gợi ý';
        } else {
          panel.style.display = 'block';
          btn.innerHTML = 'Ẩn đáp án';
        }
      });
    })(toggles[i]);
  }
})();
