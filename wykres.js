/* SIM Energy: warstwa wskazywania wykresu na stronie tymczasowej. */
// Warstwa wskazywania: pionowa linia i dymek z ceną i zużyciem dla wskazanej godziny (mysz, dotyk, klawiatura).
(function () {
  var cena = [420,400,390,385,390,420,480,540,500,420,330,260,220,230,280,360,470,600,700,720,640,560,500,450];
  var zuzycie = [30,29,28,28,30,40,78,92,96,98,99,97,93,95,88,92,94,93,92,90,86,70,42,33];
  var plotno = document.querySelector('.plotno');
  var celownik = plotno.querySelector('.celownik');
  var dymek = plotno.querySelector('.dymek');
  var poleGodzina = dymek.querySelector('.godzina');
  var poleCena = dymek.querySelector('[data-pole="cena"]');
  var poleZuzycie = dymek.querySelector('[data-pole="zuzycie"]');
  var godzina = 12;

  function pokaz(h) {
    godzina = Math.max(0, Math.min(23, h));
    var szer = plotno.clientWidth;
    var x = (godzina + 0.5) / 24 * szer;
    celownik.style.left = x + 'px';
    poleGodzina.textContent = godzina + ':00–' + (godzina + 1) + ':00';
    poleCena.textContent = cena[godzina] + ' zł/MWh';
    poleZuzycie.textContent = zuzycie[godzina] + '% mocy szczytowej';
    var w = dymek.offsetWidth;
    var lewo = x + 12;
    if (lewo + w > szer) lewo = x - 12 - w;
    dymek.style.left = Math.max(0, lewo) + 'px';
    plotno.classList.add('aktywne');
  }
  function ukryj() { plotno.classList.remove('aktywne'); }

  plotno.addEventListener('pointermove', function (e) {
    var r = plotno.getBoundingClientRect();
    pokaz(Math.floor((e.clientX - r.left) / r.width * 24));
  });
  plotno.addEventListener('pointerleave', ukryj);
  plotno.addEventListener('focus', function () { pokaz(godzina); });
  plotno.addEventListener('blur', ukryj);
  plotno.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') { pokaz(godzina - 1); e.preventDefault(); }
    else if (e.key === 'ArrowRight') { pokaz(godzina + 1); e.preventDefault(); }
    else if (e.key === 'Escape') { ukryj(); }
  });
})();
