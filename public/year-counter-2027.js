(() => {
  const box = document.createElement('aside');
  box.id = 'ego-year-counter';
  box.setAttribute('aria-label', 'Calendario 2027');
  box.innerHTML = '<div class="year">2027</div><strong>000</strong><small> / 365 días</small><div class="track" role="progressbar" aria-label="Día del año" aria-valuemin="0" aria-valuemax="365"><div class="fill"></div></div>';
  const formatter = new Intl.DateTimeFormat('en-GB', {timeZone:'Europe/Madrid',year:'numeric',month:'numeric',day:'numeric'});
  function refresh() {
    const parts = formatter.formatToParts(new Date());
    const get = type => Number(parts.find(p => p.type === type).value);
    const year = get('year');
    box.hidden = year > 2027;
    const day = year < 2027 ? 0 : year > 2027 ? 365 : 1 + (Date.UTC(year,get('month')-1,get('day'))-Date.UTC(2027,0,1))/86400000;
    box.querySelector('strong').textContent = String(day).padStart(3,'0');
    box.querySelector('.fill').style.width = day/365*100+'%';
    box.querySelector('.track').setAttribute('aria-valuenow',String(day));
  }
  refresh();
  document.body.append(box);
  setInterval(refresh, 1000);
  window.addEventListener('focus',refresh);
})();