// Presale countdown — target: May 5, 2026 12:00 PM ET
(function() {
  const TARGET = new Date('2026-05-05T16:00:00Z'); // 12:00 PM ET = 16:00 UTC

  function pad(n) { return String(n).padStart(2, '0'); }

  function tick() {
    const now = Date.now();
    const diff = TARGET.getTime() - now;

    if (diff <= 0) {
      document.getElementById('cd-days').textContent = '00';
      document.getElementById('cd-hours').textContent = '00';
      document.getElementById('cd-mins').textContent = '00';
      document.getElementById('cd-secs').textContent = '00';
      var label = document.querySelector('.countdown-label');
      if (label) label.textContent = 'Presale Is Live';
      return;
    }

    var secs = Math.floor(diff / 1000);
    var days = Math.floor(secs / 86400); secs -= days * 86400;
    var hours = Math.floor(secs / 3600); secs -= hours * 3600;
    var mins = Math.floor(secs / 60); secs -= mins * 60;

    document.getElementById('cd-days').textContent = pad(days);
    document.getElementById('cd-hours').textContent = pad(hours);
    document.getElementById('cd-mins').textContent = pad(mins);
    document.getElementById('cd-secs').textContent = pad(secs);
  }

  tick();
  setInterval(tick, 1000);
})();
