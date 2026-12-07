/* Contact form: sends through Web3Forms (https://web3forms.com), no server needed. */
(function () {
  var f = document.getElementById('contactForm');
  if (!f) { return; }
  var st = f.querySelector('.cf-status'), btn = f.querySelector('.cf-send');
  function say(msg, cls) { st.textContent = msg; st.className = 'cf-status ' + (cls || ''); }
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    say('');
    var bad = false;
    f.querySelectorAll('input[required], select[required], textarea[required]').forEach(function (el) {
      var ok = el.type === 'checkbox' ? el.checked : el.checkValidity() && el.value.trim() !== '';
      el.classList.toggle('cf-bad', !ok);
      if (!ok) { bad = true; }
    });
    if (bad) { say('Please fill in every field (message: at least 10 characters) and tick the box.', 'err'); return; }
    var key = f.getAttribute('data-access-key');
    if (!key || key.indexOf('YOUR_') === 0) { say('The form is not active yet. Please message us on Etsy.', 'err'); return; }
    var d = new FormData(f);
    var body = {
      access_key: key,
      subject: 'Envirtus website: ' + d.get('topic'),
      from_name: 'Envirtus website',
      name: d.get('name'),
      email: d.get('email'),
      topic: d.get('topic'),
      message: d.get('message'),
      botcheck: f.querySelector('.cf-hp').checked ? 'true' : ''
    };
    btn.disabled = true; say('Sending...');
    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(body)
    }).then(function (r) { return r.json(); }).then(function (j) {
      if (j && j.success) { f.reset(); say('Thank you! Your message has been sent. We will reply by email.', 'ok'); }
      else { say('Sorry, the message could not be sent. Please message us on Etsy.', 'err'); }
    }).catch(function () {
      say('Sorry, the message could not be sent. Please check your connection or message us on Etsy.', 'err');
    }).then(function () { btn.disabled = false; });
  });
})();
