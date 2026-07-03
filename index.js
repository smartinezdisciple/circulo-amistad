var boton = document.getElementById('boton');
var display = document.getElementById('display');
var startTime = null;

boton.addEventListener('click', function () {
  if (startTime !== null) {
    var elapsed = (performance.now() - startTime) / 1000;
    startTime = null;

    if (elapsed >= 60) {
      var min = Math.floor(elapsed / 60);
      var sec = Math.floor(elapsed % 60);
      display.textContent = min + ':' + String(sec).padStart(2, '0') + ' min';
    } else {
      display.textContent = elapsed.toFixed(2) + ' s';
    }
  } else {
    display.textContent = 'Contador iniciado';
    startTime = performance.now();
  }
});
