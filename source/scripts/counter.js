// Устанавливаем дату окончания акции (например, через 24 часа)
// const deadline = new Date(Date.now() + 24 * 60 * 60 * 1000);
const deadline = new Date(Date.now() + 1 * 15 * 60 * 1000);

function updateTimer() {
  const now = new Date();
  const diff = deadline - now;

  // if (diff <= 0) {
  //   document.querySelector('.counter__list').textContent = 'АКЦИЯ ЗАВЕРШЕНА';
  //   return;
  // }

  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  document.getElementById('hours').textContent = String(hours).padStart(2, '0');
  document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
  document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}

updateTimer();
setInterval(updateTimer, 1000);
