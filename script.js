const $=s=>document.querySelector(s),nav=$('#navlinks'),menu=$('.menubtn');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}
menu.onclick=()=>{menu.setAttribute('aria-expanded',nav.classList.toggle('open'))};
nav.onclick=closeMenu;
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
const cases={
food:['Automated Food Quality Analysis','Data AI','Computer vision · Completed','Detecting food and assessing visual quality from webcam images.','YOLOv8 · OpenCV · Flask','An image can show several foods at once. The application uses YOLOv8 to locate each item before extracting color, texture and shape features.','A Random Forest classifier evaluates visual quality. The Flask interface connects image capture to predictions and lets users review and export past results. Visual inspection alone cannot establish food safety.','https://github.com/SUBBIAH1904/Automated-Food-Quality-Analysis-Using-Image-Processing-and-machine-Learning','View source on GitHub'],
eve:['AI-EVE','AI','Research in progress','Checking whether evidence supports a software task marked complete.','AI · Software verification','A finished task can have a code change but no evidence that the requested behavior works. My research asks which artifacts make a completion claim reviewable.','The proposed workflow links requirements to code changes and test results. A reviewer can then see which requirements have supporting evidence and which need another check. Evaluation is ongoing.'],
shop:['ShopMind AI','AI','Multi-agent prototype','Breaking a shopping request into search, comparison and recommendation tasks.','AI agents · Product discovery','A product search can mix hard constraints, such as a budget, with individual preferences. The prototype explores how separate agents could handle these tasks.','A coordinator interprets a request, passes it to search and comparison stages, then combines the results into a shortlist. This is a prototype of the decision workflow.'],
learn:['SkillStack India','Education Data','Independent initiative','Creating practical programming resources for students starting out in data.','SQL · Python · Pandas','I started SkillStack India to help beginners move from reading syntax to solving small programming problems.','The learning materials combine handbooks, coding challenges and projects with source code. The SQL and Python resources introduce querying and programming before learners move on to data analysis.','https://payhip.com/SkillStackIndia','Visit SkillStack India']};
$('#work').innerHTML=Object.entries(cases).map(([id,[title,topic,label,desc,tags]])=>`<article class="item" data-topic="${topic}"><div class="thumb ${id}" aria-hidden="true"><i></i><i></i><i></i></div><div><small>${label}</small><h3>${title}</h3><p>${desc}</p><div class="tags">${tags}</div></div><button class="more" data-case="${id}" aria-label="Explore ${title}">+</button></article>`).join('');
document.querySelectorAll('.filters button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.filters button').forEach(x=>x.setAttribute('aria-pressed',x===b));document.querySelectorAll('[data-topic]').forEach(x=>x.hidden=b.textContent!=='All'&&!x.dataset.topic.includes(b.textContent))});
const dialog=$('dialog');
document.querySelectorAll('[data-case]').forEach(b=>b.onclick=()=>{
 const c=cases[b.dataset.case];
 $('#body').innerHTML=c?`<small>${c[2]}</small><h2 id="title">${c[0]}</h2><strong>${c[4]}</strong><p>${c[5]}</p><p>${c[6]}</p>${c[7]?`<a class="open" href="${c[7]}" target="_blank" rel="noopener">${c[8]}</a>`:''}`:`<small>Synthetic data · Interactive example</small><h2 id="title">HealthBridge</h2><p>A doctor at Cedar Hospital requests a lab report from Lotus Hospital. Try changing the patient’s consent to see what the doctor can access.</p><div class="demo"><div>Lab report <b id="lab"></b></div><div>Prescription <b>Restricted</b></div><p id="notice" role="status"></p><button class="open" id="grant"></button></div><h3>How the prototype works</h3><p>FastAPI checks the doctor’s role, record type and consent window before reading from separate SQLite stores. The system logs access decisions and prepares protected events for analysis.</p><p>The research compares privacy transformations across 15 synthetic cohorts. This walkthrough illustrates the access rules locally using fictional records.</p>`;
 if(!c){let allowed=false;function display(){$('#lab').textContent=allowed?'Visible':'Restricted';$('#notice').textContent=allowed?'Permission covers only the lab report. The prescription stays private.':'The doctor cannot read either record.';$('#grant').textContent=allowed?'Revoke consent':'Allow lab report only'}display();$('#grant').onclick=()=>{allowed=!allowed;display()}}
 dialog.showModal();dialog.scrollTop=0
});
dialog.onclick=e=>{if(e.target===dialog){let r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}};
$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText('subbiahs1904@gmail.com');$('#feedback').textContent='Email copied.'}catch{$('#feedback').textContent='Select the email address to copy it.'}};
const canvas=$('#mesh'),ctx=canvas.getContext('2d'),pref=matchMedia('(prefers-reduced-motion: reduce)'),motion=$('#motion');
let stop=pref.matches,active=true,time=0,previous=0,frame;
function draw(){
 const w=canvas.width,h=canvas.height;if(!w||!h)return;
 const css=getComputedStyle(document.documentElement),cyan=css.getPropertyValue('--paint').trim(),green=css.getPropertyValue('--signal').trim();
 ctx.clearRect(0,0,w,h);ctx.save();ctx.translate(w/2,h/2);
 const size=Math.min(w,h),tau=Math.PI*2;
 for(let n=0;n<3;n++){
 const r=size*(.374+n*.049),phase=time*(n===1?-.18:.12)+n*2.4;
 ctx.strokeStyle=n===1?green:cyan;ctx.lineWidth=2;ctx.globalAlpha=.28;
 ctx.beginPath();ctx.arc(0,0,r,0,tau);ctx.stroke();
 for(let j=0;j<2;j++){
 const a=phase+j*3.14;
 ctx.fillStyle=ctx.strokeStyle;
 for(let k=0;k<52;k++){
 ctx.globalAlpha=(1-k/52)*.82;const angle=a-k*.009*(n===1?-1:1);
 ctx.beginPath();ctx.arc(Math.cos(angle)*r,Math.sin(angle)*r,k===0?size*.007:1.9,0,tau);ctx.fill();
 }
 }
 }
 ctx.restore()
}
function loop(t){if(t-previous>40){time+=Math.min(.08,(t-previous)/1000);previous=t;draw()}frame=requestAnimationFrame(loop)}
function sync(){cancelAnimationFrame(frame);document.documentElement.classList.toggle('paused',stop);motion.title=stop?'Play animations':'Pause animations';motion.setAttribute('aria-label',motion.title);draw();if(active&&!stop&&!document.hidden)frame=requestAnimationFrame(loop)}
motion.onclick=()=>{stop=!stop;sync()};pref.onchange=()=>{stop=pref.matches;sync()};
new ResizeObserver(()=>{canvas.width=canvas.clientWidth*2;canvas.height=canvas.clientHeight*2;draw()}).observe(canvas);
new IntersectionObserver(([e])=>{active=e.isIntersecting;sync()}).observe(canvas);
new MutationObserver(draw).observe(document.documentElement,{attributes:true,attributeFilter:['style']});
document.addEventListener('visibilitychange',sync);sync();

const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('entered');reveal.unobserve(e.target)}}));
document.querySelectorAll('.item,.row,.skills>div,.cert,.feature').forEach(el=>reveal.observe(el));
