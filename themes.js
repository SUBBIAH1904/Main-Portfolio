(()=>{
const palettes=[
 ['Obsidian Navy','#0B0F19','#131B2E','#F1F5F9',['Sky Blue','#38BDF8'],['Emerald','#10B981']],
 ['Warm Minimalist','#FAF9F6','#F0EFEA','#18181B',['Indigo','#4F46E5'],['Terracotta','#EA580C']],
 ['Creative Editorial','#FFFFFF','#F4F4F5','#09090B',['Rose','#E11D48'],['Amber','#D97706']],
 ['Business & Data','#F8FAFC','#E2E8F0','#0F172A',['Ocean Blue','#0284C7'],['Teal','#0D9488']]
];
const $=id=>document.getElementById(id), panel=$('themes'), html=document.documentElement;
let state={style:0,mode:0,accent:0};
try{let x=JSON.parse(localStorage.getItem('portfolio-theme-v2'));if(x&&[0,1,2,3].includes(x.style)&&[0,1].includes(x.mode)&&[0,1].includes(x.accent))state=x}catch{}
function group(id,key,list){
 $(id).replaceChildren(...list.map(([label,color],i)=>{
 const el=document.createElement('label'),radio=document.createElement('input'),dot=document.createElement('i');
 radio.type='radio';radio.name=key;radio.value=i;radio.checked=state[key]===i;
 dot.style.background=color;
 el.append(radio,dot,document.createTextNode(label));
 radio.onchange=()=>{state[key]=i;if(key==='style'){state.accent=0;accents()}apply()};
 return el
 }))
}
function accents(){group('accents','accent',palettes[state.style].slice(4))}
function apply(){
 const {style,mode,accent}=state,p=palettes[style],dark=style===0||(style===2&&mode===1);
 const [bg,surface,ink]=style===2&&mode?['#111111','#1F1F23','#FAFAFA']:p.slice(1,4);
 const color=p[4+accent][1];
 html.dataset.style=['developer','warm','creative','business'][style];
 html.style.colorScheme=dark?'dark':'light';
 const variables={bg,surface,text:ink,paint:color,accent:dark&&style===0?color:'color-mix(in srgb,'+color+' 72%,'+ink+')',buttonink:['#0F172A','#10B981'].includes(color)||style===0||['#EA580C','#D97706','#0284C7','#0D9488'].includes(color)?'#09090B':'#FFFFFF'};
 for(const [name,v] of Object.entries(variables))html.style.setProperty('--'+name,v);
 document.querySelector('meta[name="theme-color"]').content=bg;
 $('bases').hidden=style!==2;
 try{localStorage.setItem('portfolio-theme-v2',JSON.stringify(state))}catch{}
}
group('styles','style',palettes.map(p=>[p[0],'linear-gradient(115deg,'+p[1]+' 50%,'+p[4][1]+' 50%)']));
group('modes','mode',[['White','#fff'],['Obsidian','#111']]);accents();apply();
panel.ontoggle=()=>{if(panel.open)closeMenu()};
function finish(){panel.open=false;panel.querySelector('summary').focus()}
$('done').onclick=finish;
document.addEventListener('keydown',e=>{if(panel.open&&e.key==='Escape')finish()});
document.addEventListener('click',e=>{if(!panel.contains(e.target))panel.open=false});
panel.addEventListener('focusout',e=>{if(e.relatedTarget&&!panel.contains(e.relatedTarget))panel.open=false});
})();
