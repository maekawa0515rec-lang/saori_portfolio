const activeCategory=document.body.dataset.category||null;
const grid=document.getElementById("grid");
const modal=document.getElementById("modal");
const safeText=v=>String(v??"").replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
const currentList=()=>typeof projects==="undefined"?[]:projects.filter(p=>p.category===activeCategory);
document.getElementById("yearNow").textContent=new Date().getFullYear();
let currentProject=null;
function placeholder(p){return `<div class="placeholder">${safeText(p.category)}</div>`;}
function openProject(p){
 currentProject=p;
 const list=currentList(),index=list.findIndex(x=>String(x.id)===String(p.id));
 document.getElementById("modalImage").innerHTML=`${p.image?`<img src="${p.image}" alt="${safeText(p.title)}">`:placeholder(p)}<button class="project-nav back" id="previousProject" type="button" ${index<=0?"disabled":""}>← Back</button><button class="project-nav next" id="nextProject" type="button" ${index>=list.length-1?"disabled":""}>Next →</button>`;
 document.getElementById("previousProject").onclick=()=>index>0&&openProject(list[index-1]);
 document.getElementById("nextProject").onclick=()=>index<list.length-1&&openProject(list[index+1]);
 document.getElementById("modalInfo").innerHTML=`<div class="eyebrow">${safeText(p.category)}${p.year?" / "+safeText(p.year):""}</div><h2>${safeText(p.title)}</h2><div class="desc">${safeText(p.description||"ここに作品説明のダミーテキストが入ります。")}</div><dl class="detail-list"><div class="detail-row"><dt>担当範囲</dt><dd>${safeText(p.role||"ダミーテキスト")}</dd></div><div class="detail-row"><dt>使用ツール</dt><dd>${safeText(p.tools||"ダミーテキスト")}</dd></div><div class="detail-row"><dt>制作年</dt><dd>${safeText(p.year||"20XX")}</dd></div></dl>`;
 modal.classList.add("open");modal.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";
}
function closeModal(){modal.classList.remove("open");modal.setAttribute("aria-hidden","true");document.body.style.overflow="";}
document.getElementById("closeModal").onclick=closeModal;
modal.addEventListener("click",e=>{if(e.target===modal)closeModal();});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal();});
if(grid){
 const list=currentList();const countElement=document.getElementById("count");if(countElement)countElement.textContent=`${list.length} Works`;
 grid.innerHTML=list.map(p=>`<a class="card" href="work.html?id=${encodeURIComponent(p.id)}" aria-label="${safeText(p.title)}の詳細を見る"><div class="thumb">${(p.thumbnail||p.image)?`<img src="${p.thumbnail||p.image}" alt="${safeText(p.title)}" loading="lazy">`:placeholder(p)}</div><div class="card-meta"><span class="card-title">${safeText(p.title)}</span></div></a>`).join("");

}

// Mobile navigation
const menuToggle=document.getElementById('menuToggle');
const mobileMenu=document.getElementById('mobileMenu');
const worksToggle=document.getElementById('worksToggle');
const mobileWorkLinks=document.getElementById('mobileWorkLinks');
function setMenu(open){mobileMenu.hidden=!open;menuToggle.setAttribute('aria-expanded',String(open));menuToggle.setAttribute('aria-label',open?'メニューを閉じる':'メニューを開く');menuToggle.classList.toggle('is-open',open);}
if(menuToggle&&mobileMenu){
 menuToggle.addEventListener('click',()=>setMenu(mobileMenu.hidden));
 worksToggle.addEventListener('click',()=>{const open=mobileWorkLinks.hidden;mobileWorkLinks.hidden=!open;worksToggle.setAttribute('aria-expanded',String(open));worksToggle.querySelector('.chevron').textContent=open?'−':'＋';});
 mobileMenu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
 document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false);});
 window.matchMedia('(min-width: 761px)').addEventListener('change',e=>{if(e.matches)setMenu(false);});
}
