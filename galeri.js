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

const themeButton = document.querySelector('#theme');
const english = document.documentElement.lang === 'en';
let dark = window.matchMedia('(prefers-color-scheme: dark)').matches;
try {
  const saved = localStorage.getItem('cahyaning-theme');
  if (saved) dark = saved === 'dark';
} catch {}
function paintTheme() {
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  themeButton.setAttribute('aria-pressed', String(dark));
  themeButton.setAttribute('aria-label', english ? 'Dark mode' : 'Mode gelap');
  themeButton.textContent = dark ? (english ? '☀ Light' : '☀ Terang') : (english ? '☾ Dark' : '☾ Gelap');
}
paintTheme();
themeButton.addEventListener('click', () => {
  dark = !dark;
  paintTheme();
  try {localStorage.setItem('cahyaning-theme', dark ? 'dark' : 'light');} catch {}
});

function mountVisual(kind) {
  const panel = document.createElement('div');
  panel.className = 'visual visual-' + kind;
  panel.setAttribute('aria-hidden','true');
  document.querySelector('#demo-content').prepend(panel);
  if (kind === 'temperature') {
    panel.innerHTML = '<i class="tube"><b></b></i><span class="reading">°C ⇄ °F</span>';
    document.querySelector('#temperature-form').addEventListener('submit', () => {
      const n = document.querySelector('#temperature-value').valueAsNumber;
      const c = document.querySelector('#temperature-direction').value === 'c-to-f' ? n : (n-32)*5/9;
      panel.style.setProperty('--fill', Math.min(100,Math.max(3,(c+20)*1.25))+'%');
      panel.querySelector('.reading').textContent = document.querySelector('#temperature-result').textContent;
    });
  } else if (kind === 'dice') {
    panel.innerHTML = '<div class="die"></div>';
    const die = panel.firstChild;
    const patterns = [[4],[0,8],[0,4,8],[0,2,6,8],[0,2,4,6,8],[0,2,3,5,6,8]];
    function draw() {
      const value = '⚀⚁⚂⚃⚄⚅'.indexOf(document.querySelector('#dice-face').textContent);
      die.replaceChildren();
      for(let i=0;i<9;i++){
        const dot=document.createElement('i');
        if(patterns[value].includes(i)) dot.className='pip';
        die.append(dot);
      }
      if(!matchMedia('(prefers-reduced-motion: reduce)').matches) die.animate([{transform:'rotate(-18deg) scale(.85)'},{transform:'rotate(8deg)'},{transform:'rotate(0)'}],{duration:330});
    }
    draw();
    for(const id of ['dice-roll','dice-reset']) document.getElementById(id).addEventListener('click',draw);
  } else {
    panel.innerHTML='<div class="trail"></div>';
    const trail=panel.firstChild;
    for(let i=0;i<6;i++){const foot=document.createElement('span');foot.textContent='👣';trail.append(foot);}
    function walk(){
      const n=Number(document.querySelector('#counter-value').textContent);
      const count=n===0?0:1+(n-1)%6;
      [...trail.children].forEach((foot,i)=>foot.classList.toggle('lit',i<count));
    }
    for(const id of ['counter-plus','counter-minus','counter-reset']) document.getElementById(id).addEventListener('click',walk);
  }
}
