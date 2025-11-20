window.addEventListener('load', ()=> {
  const p = document.getElementById('preloader');
  p.style.opacity = 0;
  setTimeout(()=> p.remove(), 450);
});
document.querySelectorAll('.filter').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    document.querySelectorAll('.filter').forEach(b=>b.style.opacity=.6);
    btn.style.opacity = 1;
    const cat = btn.dataset.cat;
    document.querySelectorAll('.menu-item').forEach(it=>{
      it.style.transform = 'scale(.98)';
      it.style.opacity = 0;
      setTimeout(()=> {
        if(cat === 'all' || it.dataset.cat === cat){ it.style.display='block'; it.style.opacity = 1; it.style.transform='none'; }
        else it.style.display='none';
      }, 160);
    });
  });
});
document.getElementById('resForm').addEventListener('submit', (e)=>{
  e.preventDefault();
  const form = e.target;
  const data = Object.fromEntries(new FormData(form));
  // Basic validation
  if(!data.name || !data.date || !data.time){ alert('Please complete required fields'); return; }
  // Show confirmation modal (simple)
  alert(`Thanks ${data.name}! Reservation requested for ${data.date} at ${data.time} for ${data.guests} guests. We'll confirm by phone.`);
  form.reset();
});
document.querySelectorAll('.gallery-item').forEach(g=>{
  g.addEventListener('click', ()=> {
    const lb = document.getElementById('lightbox');
    const img = document.getElementById('lb-img');
    img.src = g.dataset.img;
    lb.style.display='flex';
    setTimeout(()=> lb.style.opacity=1, 10);
  });
});
document.getElementById('lightbox').addEventListener('click', (e)=>{
  e.currentTarget.style.opacity=0;
  setTimeout(()=> e.currentTarget.style.display='none', 240);
});
function updateCountdowns(){
  document.querySelectorAll('.event').forEach(ev=>{
    const dt = new Date(ev.dataset.date);
    const now = new Date();
    const diff = dt - now;
    const cd = ev.querySelector('.countdown');
    if(diff <= 0){ cd.textContent = 'Happening now!'; return; }
    const days = Math.floor(diff/86400000);
    const hours = Math.floor(diff%86400000 / 3600000);
    const mins = Math.floor(diff%3600000 / 60000);
    cd.textContent = `${days}d ${hours}h ${mins}m`;
  });
}
setInterval(updateCountdowns, 1000);
updateCountdowns();

document.querySelectorAll('.rsvp').forEach(b=>{
  b.addEventListener('click', ()=>{
    const name = prompt('RSVP name:');
    if(name) alert(`Thanks ${name}! We got your RSVP.`);
  });
});
const track = document.querySelector('.reviews-track');
let rIndex = 0;
setInterval(()=> {
  const cards = track.children.length;
  rIndex = (rIndex + 1) % cards;
  track.style.transform = `translateX(-${rIndex * 332}px)`; // adjust by min-width + gap
}, 3500);
const toggle = document.getElementById('dm-toggle');
toggle.addEventListener('click', ()=>{
  document.documentElement.classList.toggle('light');
  const isLight = document.documentElement.classList.contains('light');
  localStorage.setItem('ml_theme', isLight ? 'light' : 'dark');
  toggle.textContent = isLight ? '🌞' : '🌙';
});
if(localStorage.getItem('ml_theme') === 'light') {
  document.documentElement.classList.add('light');
  toggle.textContent = '🌞';
}


