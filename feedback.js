/* Bieu mau lien he & gop y: Kiem tra du lieu, tao email nhap mailto va khung sao chep */
(function () {
  function bind(formId, prefix, mode) {
    var form = document.getElementById(formId);
    if (!form) return;
    var clearBtn = document.getElementById(prefix + '-clear');
    var note = document.getElementById(mode === 'contact' ? 'contact-note' : 'mail-note');

    if (clearBtn) {
      window.siteOn(clearBtn, 'click', function () {
        form.reset();
        if (note) note.innerHTML = '';
      });
    }

    window.siteOn(form, 'submit', function (e) {
      e = e || window.event;
      if (e.preventDefault) e.preventDefault();

      var nameEl = document.getElementById(prefix + '-name');
      var emailEl = document.getElementById(prefix + '-email');
      var msgEl = document.getElementById(prefix + '-message');
      var topicEl = document.getElementById(prefix + '-topic');
      var ackEl = document.getElementById(prefix + '-ack');

      var name = nameEl ? window.siteTrim(nameEl.value) : '';
      var email = emailEl ? window.siteTrim(emailEl.value) : '';
      var msg = msgEl ? window.siteTrim(msgEl.value) : '';
      var topic = topicEl ? topicEl.value : 'Liên hệ';

      if (!name || !email || !msg) {
        note.innerHTML = '<div class="callout warning"><strong>Thiếu thông tin:</strong> Vui lòng điền đầy đủ Họ tên, Email liên hệ và Nội dung trước khi tạo email nháp.</div>';
        return false;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        note.innerHTML = '<div class="callout warning"><strong>Email chưa hợp lệ:</strong> Vui lòng kiểm tra lại định dạng địa chỉ email (ví dụ: ten@domain.com).</div>';
        return false;
      }

      if (msg.length < 10) {
        note.innerHTML = '<div class="callout warning"><strong>Nội dung quá ngắn:</strong> Vui lòng nhập tối thiểu 10 ký tự để nhóm thực hiện hiểu rõ yêu cầu.</div>';
        return false;
      }

      if (ackEl && !ackEl.checked) {
        note.innerHTML = '<div class="callout warning"><strong>Chưa xác nhận:</strong> Vui lòng đánh dấu ô xác nhận rằng bạn hiểu đây là website tĩnh chỉ tạo email nháp.</div>';
        return false;
      }

      var subject = (mode === 'contact' ? '[Liên hệ đồ án Điện học] ' : '[Góp ý nội dung Điện học] ') + topic;
      var body = 'Họ tên người gửi: ' + name + '\n' +
                 'Email người gửi: ' + email + '\n' +
                 'Chủ đề: ' + topic + '\n' +
                 '----------------------------------------\n' +
                 msg + '\n' +
                 '----------------------------------------\n' +
                 '(Bản nháp tạo từ website đồ án ngành Điện — chưa tự động gửi)';

      var href = 'mailto:chinhvietdungphong@gmail.com?subject=' +
                 encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);

      var escBody = body.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      note.innerHTML =
        '<div class="callout">' +
        '<strong>Đã tạo bản nháp email (chưa gửi tự động):</strong> Vì đây là website tĩnh không có máy chủ, hệ thống không thể tự gửi hay lưu dữ liệu. ' +
        'Nhấn nút bên dưới để mở ứng dụng email trên máy của bạn, hoặc sao chép nội dung nháp để tự gửi tới ' +
        '<a href="mailto:chinhvietdungphong@gmail.com">chinhvietdungphong@gmail.com</a> (email nhóm thực hiện đồ án).' +
        '<p style="margin-top:10px;"><a class="button" href="' + href + '">MỞ ỨNG DỤNG EMAIL VỚI BẢN NHÁP NÀY</a></p>' +
        '<div class="draft-preview">Người nhận: chinhvietdungphong@gmail.com\nTiêu đề: ' + subject.replace(/</g, '&lt;') + '\n\n' + escBody + '</div>' +
        '</div>';

      return false;
    });
  }

  bind('feedback-form', 'fb', 'feedback');
  bind('contact-form', 'ct', 'contact');
})();
