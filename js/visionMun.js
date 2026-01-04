// ===================== Animate Goals =====================
const goals = document.querySelectorAll('.goals-list li');
goals.forEach((item,index)=>{
    setTimeout(()=>{
        item.style.opacity = 1;
        item.style.transform = 'translateX(0)';
    }, index*200);
});

// ===================== Animate Header & Gallery =====================
gsap.from("h1", {duration:1.2, y:-50, opacity:0, ease:"power2.out"});
gsap.from("h2", {duration:1, y:30, opacity:0, stagger:0.2});
gsap.from(".gallery img", {duration:1, opacity:0, y:50, stagger:0.2});
