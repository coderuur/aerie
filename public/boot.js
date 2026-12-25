try {
  var d = document.documentElement;
  var t = localStorage.getItem('aerie:theme');
  var s = localStorage.getItem('aerie:size');
  if (t === 'light' || t === 'dark') d.dataset.theme = t;
  if (s === 's' || s === 'l') d.dataset.size = s;
  d.dataset.scheme =
    d.dataset.theme ||
    (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    d.classList.add('rv-on');
  }
} catch (e) {}
