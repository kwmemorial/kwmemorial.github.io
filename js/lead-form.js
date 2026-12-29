/* KW Memorial Careers – "Send us a quick note" form. Posts to a Google Apps Script web app. */
(function () {
  var ENDPOINT = 'https://script.google.com/macros/s/AKfycbzjq2-St_QRgv8QVgs2t_SdBHmGegpX088lXJRhJxlP8xtxaHHOW67LVXYDHXoS7tmmzg/exec';
  var css = '' +
    '.lf{margin-top:28px;padding-top:22px;border-top:1px solid currentColor;border-top-color:rgba(127,127,127,.35);text-align:left;max-width:560px}' +
    '.lf h3{font-family:var(--display,serif);font-size:1.6rem;line-height:1.15;margin:0 0 6px}' +
    '.lf p.lf-sub{font-size:.95rem;opacity:.85;margin:0 0 16px}' +
    '.lf form{display:grid;gap:10px}' +
    '.lf label{display:block;font-size:.8rem;letter-spacing:.06em;text-transform:uppercase;opacity:.8;margin-bottom:4px}' +
    '.lf input,.lf select,.lf textarea{width:100%;box-sizing:border-box;font:inherit;font-size:1rem;padding:11px 12px;border:1px solid rgba(127,127,127,.55);border-radius:2px;background:transparent;color:inherit}' +
    '.dark .lf input,.dark .lf select,.dark .lf textarea{border-color:rgba(255,255,255,.5)}' +
    '.dark .lf select option{color:#111}' +
    '.lf textarea{min-height:84px;resize:vertical}' +
    '.lf .lf-row{display:grid;grid-template-columns:1fr 1fr;gap:10px}' +
    '@media(max-width:560px){.lf .lf-row{grid-template-columns:1fr}}' +
    '.lf .lf-hp{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}' +
    '.lf button{justify-self:start;margin-top:4px;cursor:pointer}' +
    '.lf .lf-msg{font-size:1rem;margin-top:6px}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var n = 0;
  document.querySelectorAll('[data-lead-form]').forEach(function (box) {
    n++;
    var track = box.getAttribute('data-lead-form') || 'new-agent';
    var id = 'lf' + n;
    var choose = track === 'choose';
    box.className = 'lf'; box.id = box.id || 'note';
    box.innerHTML =
      '<h3>Don\u2019t see a time that works?</h3>' +
      '<p class="lf-sub">Send us a quick note. Someone on our leadership team will reach out. Every conversation is confidential.</p>' +
      '<form novalidate>' +
      (choose ? '<div><label for="' + id + 't">What are you interested in?</label><select id="' + id + 't" name="track" required>' +
        '<option value="">Choose one</option><option value="new-agent">Starting my real estate career / General</option>' +
        '<option value="luxury">Luxury Division</option><option value="international">International Division</option></select></div>' : '') +
      '<div class="lf-row"><div><label for="' + id + 'n">Name</label><input id="' + id + 'n" name="name" autocomplete="name" required></div>' +
      '<div><label for="' + id + 'e">Email</label><input id="' + id + 'e" name="email" type="email" autocomplete="email" required></div></div>' +
      '<div><label for="' + id + 'p">Phone (optional)</label><input id="' + id + 'p" name="phone" type="tel" autocomplete="tel"></div>' +
      '<div><label for="' + id + 'm">Best time to reach you, or a quick note (optional)</label><textarea id="' + id + 'm" name="note"></textarea></div>' +
      '<div class="lf-hp" aria-hidden="true"><label for="' + id + 'w">Website</label><input id="' + id + 'w" name="website" tabindex="-1" autocomplete="off"></div>' +
      '<button class="btn" type="submit">Send my note</button>' +
      '<p class="lf-msg" role="status" aria-live="polite"></p></form>';
    var form = box.querySelector('form'), msg = box.querySelector('.lf-msg'), btn = box.querySelector('button');
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var f = form.elements, t = choose ? f.track.value : track;
      if (choose && !t) { msg.textContent = 'Please choose what you\u2019re interested in.'; f.track.focus(); return; }
      if (!f.name.value.trim()) { msg.textContent = 'Please add your name.'; f.name.focus(); return; }
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email.value.trim())) { msg.textContent = 'Please add a valid email.'; f.email.focus(); return; }
      btn.disabled = true; msg.textContent = 'Sending\u2026';
      var body = JSON.stringify({ track: t, name: f.name.value, email: f.email.value, phone: f.phone.value,
        note: f.note.value, website: f.website.value, page_url: window.location.href });
      fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: body })
        .then(function (r) { return r.json(); })
        .then(function (d) {
          if (!d || !d.ok) throw new Error('not ok');
          form.innerHTML = '<p class="lf-msg" role="status">Thank you. Your note is on its way, and someone from our leadership team will reach out soon.</p>';
          if (window.gtag) gtag('event', 'generate_lead', { method: 'chat_form', lead_track: t, page_path: window.location.pathname });
        })
        .catch(function () {
          btn.disabled = false;
          msg.innerHTML = 'Something went wrong. Please call us at <a href="tel:+17134619393" style="color:inherit">713.461.9393</a>.';
        });
    });
  });
})();
