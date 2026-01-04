// انيميشن reveal
const reveals=document.querySelectorAll('.reveal');
const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){ entry.target.classList.add('show'); }
  });
},{threshold:.15});
reveals.forEach(el=>observer.observe(el));

// اضغط على الصورة لعرض السيرة الذاتية
const profileBox = document.getElementById('profileBox');
const bioBox = document.getElementById('bioBox');
profileBox.addEventListener('click', () => {
  bioBox.style.display = (bioBox.style.display === 'none') ? 'block' : 'none';
});












