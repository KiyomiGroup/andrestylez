/* Light / dark switch — shared by the home page and /listen/.
   The saved choice is applied by a tiny inline script in each <head> (no flash);
   this file wires up the switch button(s). */
(function () {
  var KEY = 'gbade-theme';
  var root = document.documentElement;
  var switches = document.querySelectorAll('.theme-switch');
  if (!switches.length) return;

  function setMeta(dark) {
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', dark ? '#000000' : '#6C2BD9');
  }

  function apply(dark) {
    root.classList.toggle('dark', dark);
    root.classList.toggle('light', !dark);
    setMeta(dark);
    switches.forEach(function (s) { s.setAttribute('aria-checked', dark ? 'true' : 'false'); });
  }

  apply(root.classList.contains('dark'));

  switches.forEach(function (s) {
    s.addEventListener('click', function () {
      var dark = !root.classList.contains('dark');
      apply(dark);
      try { localStorage.setItem(KEY, dark ? 'dark' : 'light'); } catch (e) {}
    });
  });
})();
