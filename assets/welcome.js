const welcome = document.querySelector('.welcome video');
const toggle = document.querySelector('.welcome-toggle');
function updatePlaybackControl() {
  toggle.setAttribute('aria-label', welcome.paused ? 'Включить видео' : 'Приостановить видео');
  toggle.querySelector('use').setAttribute('href', welcome.paused ? '#i-play' : '#i-pause');
}
toggle.addEventListener('click', () => {
  if (welcome.paused) {
    delete welcome.dataset.hold;
    welcome.play().catch(updatePlaybackControl);
  } else {
    welcome.dataset.hold = '1';
    welcome.pause();
  }
});
welcome.addEventListener('play', updatePlaybackControl);
welcome.addEventListener('pause', updatePlaybackControl);
updatePlaybackControl();
