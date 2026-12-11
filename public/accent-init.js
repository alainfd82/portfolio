/* Aplica el acento guardado antes del primer pintado (equivalente al patrón de next-themes). */
try {
  var stored = localStorage.getItem("alain-accent-theme");
  if (stored) {
    var valid = ["cyan", "violet", "emerald", "pink", "amber"];
    if (valid.indexOf(stored) !== -1) {
      document.documentElement.dataset.accent = stored;
    }
  }
} catch {}
