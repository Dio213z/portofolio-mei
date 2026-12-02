const viewer = document.querySelector('#viewer');
viewer.setAttribute('aria-labelledby','viewer-title');
for (const link of document.querySelectorAll('.zoom')) {
  link.addEventListener('click', event => {
    if (!viewer.showModal || event.ctrlKey || event.metaKey) return;
    event.preventDefault();
    const title = link.querySelector('h3').textContent;
    const image = viewer.querySelector('img');
    image.src = link.href;
    image.alt = title;
    viewer.querySelector('h2').textContent = title;
    viewer.querySelector('a').href = link.href;
    viewer.showModal();
  });
}
const language = document.querySelector('.lang');
const destination = language.getAttribute('href');
function syncSection() { language.href = destination + location.hash; }
syncSection();
window.addEventListener('hashchange', syncSection);
