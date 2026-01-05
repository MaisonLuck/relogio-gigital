const elementos = {
  horas: document.getElementById("horas"),
  minutos: document.getElementById("minutos"),
  segundos: document.getElementById("segundos"),
};

function atualizarRelogio() {
  const agora = new Date();

  const valores = {
    horas: String(agora.getHours()).padStart(2, "0"),
    minutos: String(agora.getMinutes()).padStart(2, "0"),
    segundos: String(agora.getSeconds()).padStart(2, "0"),
  };

  for (let chave in elementos) {
    if (elementos[chave].textContent !== valores[chave]) {
      elementos[chave].textContent = valores[chave];

      elementos[chave].classList.remove("animate");
      void elementos[chave].offsetWidth;
      elementos[chave].classList.add("animate");
    }
  }
}

const colorPicker = document.getElementById('colorPicker');

colorPicker.addEventListener('input', (e) => {
  const novaCor = e.target.value;
  document.documentElement.style.setProperty('--color-principal', novaCor);
})

const corSalva = localStorage.getItem('relogioCor');
if (corSalva) {
  document.documentElement.style.setProperty('--color-principal', corSalva);
  colorPicker.value = corSalva;
}

colorPicker.addEventListener('change', (e) => {
  localStorage.setItem('relogioCor', e.target.value)
})

setInterval(atualizarRelogio, 1000);
atualizarRelogio();
