// All detail pages share this template; content is read from js/projects.js.
const escapeHtml=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const categoryPages={'チラシ・販促物':'flyer.html','パンフレット':'brochure.html','ロゴ':'logo.html','SNS・広告':'sns.html','WEBサイト':'web.html','その他':'other.html'};
const yearEl=document.getElementById('yearNow');if(yearEl)yearEl.textContent=new Date().getFullYear();
const id=new URLSearchParams(window.location.search).get('id');
const work=typeof projects!=='undefined'?projects.find(p=>String(p.id)===String(id)):null;
const page=document.getElementById('workDetail');
const textOr=(value,fallback)=>escapeHtml(value||fallback);
const asset=src=>{const s=String(src||'');return /^(?:images|detail_images)\/[\w\-./%\u0080-\uffff]+\.(?:jpe?g|png|webp|gif|svg)$/i.test(s)&&!s.includes('..')?escapeHtml(s):''};
function imageBlock(src,caption,main=false){const path=asset(src);if(!path)return '';return `<figure class="detail-figure"><button class="zoomable ${main?'detail-hero-button':'detail-image-button'}" type="button" data-src="${path}" aria-label="画像を拡大"><img src="${path}" alt="${escapeHtml(caption||'作品画像')}" ${main?'':'loading="lazy"'}></button>${main?'<span class="zoom-hint">＋ 拡大して見る</span>':`<figcaption>${escapeHtml(caption||'作品の詳細')}</figcaption>`}</figure>`}
if(!work){
 document.title='作品が見つかりません | Saori Maekawa Portfolio';
 page.innerHTML='<section class="detail-heading"><h1>作品が見つかりません</h1><p>URLをご確認ください。</p><p><a href="index.html#works">← Worksに戻る</a></p></section>';
}else{
 const list=projects.filter(p=>p.category===work.category),index=list.findIndex(p=>String(p.id)===String(work.id));
 const prev=list[index-1],next=list[index+1],catLink=categoryPages[work.category]||'index.html#works';
 const original=work.original||"";
 const expectedFilename=String(work.original||work.image||"design.jpg").split("/").pop();
 const isBrochureWithSpreads=work.category==='パンフレット';
 const spreadCount=[2,4,6,6,2][index]||0;
 const gallery=isBrochureWithSpreads?Array.from({length:spreadCount},(_,i)=>({src:`detail_images/pamphlet${String(index+1).padStart(2,'0')}_spread${String(i+1).padStart(2,'0')}.jpg`,caption:i===0?'表紙・裏表紙':`P.${i*2-1} – P.${i*2}`})):(Array.isArray(work.detailImages)?work.detailImages:[]);
 const isWeb=work.category==='WEBサイト';
 const webSection=isWeb?`<section class="detail-gallery-section web-design"><div class="detail-section-label"><span class="eyebrow">DESIGN DETAIL</span><h2>デザイン詳細</h2><p>画像をクリックすると拡大して確認できます。</p></div><div class="web-case-grid ${work.webFull?'web-lp-grid':''}">${work.webPages.map(im=>`<figure><button type="button" class="zoomable web-preview" data-src="${asset(im.src)}" data-label="${escapeHtml(im.caption)}" aria-label="${escapeHtml(im.caption)}を拡大"><img src="${asset(im.src)}" alt="${escapeHtml(im.caption)}" loading="lazy"></button><figcaption>${escapeHtml(im.caption)}</figcaption></figure>`).join('')}</div>${work.webFull?`<button type="button" class="zoomable web-preview web-full-button sns-zoom-all" data-src="${asset(work.webFull)}" data-label="LP全体">⌕　LP全体のデザインを見る　 ›</button>`:'<button type="button" class="sns-zoom-all" id="webZoomAll">⌕　デザインを拡大して見る　 ›</button>'}${/^https?:\/\//i.test(work.url||'')?`<a class="other-link" href="${escapeHtml(work.url)}" target="_blank" rel="noopener noreferrer">実際のWEBサイトを見る ↗</a>`:''}</section>`:'';
 const snsNumber=work.category==='SNS・広告'?list.findIndex(p=>p.id===work.id)+1:0;
 const isSnsSlides=snsNumber>=1&&snsNumber<=4;
 const snsSlides=isSnsSlides&&Array.isArray(work.slideImages)?work.slideImages.filter(asset):[];
 const snsSlideSection=snsSlides.length?`<section class="detail-gallery-section brochure-spreads" aria-label="投稿デザイン一覧"><div class="detail-section-label"><span class="eyebrow">ALL SLIDES</span><h2>投稿デザイン一覧（全${snsSlides.length}スライド）</h2><p>画像をクリックすると拡大して確認できます。</p></div><div class="detail-gallery">${snsSlides.map((src,i)=>imageBlock(src,`スライド ${i+1}`)).join('')}</div></section>`:'';
 const heroImage=isWeb?original:(isBrochureWithSpreads||isSnsSlides)?work.image:original;
 const gallerySection=gallery.length?`<section class="detail-gallery-section ${isBrochureWithSpreads?'brochure-spreads':''}"><div class="detail-section-label"><span class="eyebrow">${isBrochureWithSpreads?'ALL PAGES':'DESIGN DETAILS'}</span><h2>${isBrochureWithSpreads?'全ページ一覧':'デザインの詳細'}</h2><p>画像をクリックすると拡大して確認できます。</p></div><div class="detail-gallery" id="detailGallery">${gallery.map(im=>imageBlock(im.src,im.caption)).join('')}</div></section>`:'';
 document.title=`${work.title} | Saori Maekawa Portfolio`;
 page.innerHTML=`
 <nav class="crumb" aria-label="パンくず"><a href="index.html">Home</a><span>/</span><a href="${catLink}">${escapeHtml(work.category)}</a></nav>
 <section class="detail-heading"><h1 id="workTitle">${escapeHtml(work.title)}</h1></section>
 <section class="detail-hero">${heroImage?imageBlock(heroImage,work.title,true):`<div class="original-missing" role="img" aria-label="元デザイン画像のダミー：${escapeHtml(expectedFilename)}"><span class="original-missing-filename">${escapeHtml(expectedFilename)}</span></div><p class="original-image-help">ここに実際のデザイン画像が表示されます。元デザインを登録すると、クリックして文字組みや余白などの細部まで確認できます。</p>`}</section>
 ${isBrochureWithSpreads?gallerySection:''}
 ${snsSlideSection}
 ${webSection}
 <section class="detail-overview"><div class="detail-section-label"><span class="eyebrow">01 — OVERVIEW</span><h2>制作概要</h2></div><div class="detail-body">${work.description && work.description !== 'ここに制作目的や工夫したポイントのダミーテキストが入ります。' ? `<p id="workDescription" style="white-space:pre-line">${escapeHtml(work.description)}</p>` : ''}<dl class="work-spec"><div><dt>カテゴリー</dt><dd>${escapeHtml(work.category)}</dd></div><div><dt>担当範囲</dt><dd>${textOr(work.role,'担当範囲（ダミー）')}</dd></div>${work.tools ? `<div><dt>使用ツール</dt><dd>${escapeHtml(work.tools)}</dd></div>` : ''}<div><dt>制作年</dt><dd>${textOr(work.year,'20XX')}</dd></div>${isWeb&&/^https?:\/\//i.test(work.url||'')?`<div><dt>URL</dt><dd><a class="work-url" href="${escapeHtml(work.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(work.url)} ↗</a></dd></div>`:''}</dl></div></section>
 ${isBrochureWithSpreads?'':gallerySection}
 <section class="detail-points"><div class="detail-section-label"><span class="eyebrow">02 — DESIGN POINT</span><h2>工夫したこと</h2></div><div class="detail-body"><p id="workPoint" style="white-space:pre-line">${work.designPoint ? escapeHtml(work.designPoint).replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>') : textOr(work.designPoint,'ここにデザインの工夫や、情報整理・文字組み・余白設計についての説明を入力してください。')}</p></div></section>
 <nav class="detail-bottom-nav" aria-label="作品間の移動"><a class="all-works-link" href="${catLink}">← ${escapeHtml(work.category)}の一覧に戻る</a><div class="detail-neighbors">${prev?`<a class="detail-nav-link previous" href="work.html?id=${encodeURIComponent(prev.id)}"><span>← Back</span></a>`:''}${next?`<a class="detail-nav-link following" href="work.html?id=${encodeURIComponent(next.id)}"><span>Next →</span></a>`:''}</div></nav>
 <section class="contact sub-contact"><div><h2>Connect</h2></div><a class="contact-link" href="mailto:maekawa0515.rec@gmail.com"><span>maekawa0515.rec@gmail.com</span></a></section>`;

if(work.category==='その他'){
 const n=index+1;
 const heading=(en,jp)=>`<div class="detail-section-label"><span class="eyebrow">${en}</span><h2>${jp}</h2></div>`;
 const link=(url,label)=>/^https?:\/\//i.test(url||'')?`<a class="other-link" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`:'';
 const zoom=(src,group,label)=>`<button class="zoomable other-zoom" data-group="${group}" data-src="${asset(src)}" type="button" aria-label="${label}を拡大"><img src="${asset(src)}" alt="${label}" loading="lazy"></button>`;
 const gallery=(en,jp,body)=>`<section class="detail-gallery-section">${heading(en,jp)}${body}</section>`;

 let content='';
 if(n===1)content=gallery('RELATED PROJECT','関連プロジェクト',`<a class="other-related" href="work.html?id=${next.id}"><img src="${asset(next.image)}" alt=""><span>${escapeHtml(next.title)}</span></a>`);
 if(n===2)content=gallery('AI GENERATED IMAGES','生成AI画像制作',`<div class="other-three">${work.aiImages.map((src,i)=>zoom(src,'ai',`生成AI画像 ${i+1}`)).join('')}</div>`);
 if(n===3){
 const movieGroup=(ratio,en,jp)=>gallery(en,jp,`<div class="other-three other-movies">${work.movies.filter(m=>m.ratio===ratio).map((m,i)=>`<div><button type="button" class="movie-preview" style="aspect-ratio:${ratio}" data-video="${m.id}" data-ratio="${ratio}" aria-label="${jp} ${i+1}を再生"><img src="https://i.ytimg.com/vi/${m.id}/hqdefault.jpg" alt="" loading="lazy"><span class="movie-play" aria-hidden="true">▶</span></button>${link(m.url,'YouTubeで見る')}</div>`).join('')}</div>`);
 content=movieGroup('16/9','LONG MOVIE','ロング動画')+movieGroup('9/16','SHORT MOVIE','ショート動画');
 }

 const overview=page.querySelector('.detail-overview');
 overview.querySelector('.work-spec dd').textContent='Other';
 if([36,37,39].includes(work.id)&&/^https?:\/\//i.test((work.url||'').trim())){
 const url=escapeHtml(work.url.trim());
 overview.querySelector('.work-spec').insertAdjacentHTML('beforeend',`<div><dt>URL</dt><dd><a class="work-url" href="${url}" target="_blank" rel="noopener noreferrer">${url} ↗</a></dd></div>`);
 }
 const points=page.querySelector('.detail-points');
 const crumb=page.querySelector('.crumb a:last-child');crumb.textContent='Other';
 const hero=page.querySelector('.detail-hero');
 if(n===3)hero.remove();else hero.innerHTML=`<figure class="detail-figure"><img style="display:block;width:100%;height:auto" src="${asset(work.original)}" alt="${escapeHtml(work.title)}"></figure>`;
 page.classList.add('other-detail');
 if(n===1)points.insertAdjacentHTML('afterend',content);else overview.insertAdjacentHTML('beforebegin',content);
 if(n===1||n===4){
 const jp=n===1?'企画書':'提案資料';
 overview.insertAdjacentHTML('beforebegin',gallery(n===1?'PLANNING DOCUMENT':'PROPOSAL DOCUMENT',jp,`<div class="other-three planning-grid">${work.planningSlides.map((src,i)=>zoom(src,'planning',`${jp} ${i+1}`)).join('')}</div>`));
 }
 page.querySelectorAll('.movie-preview').forEach(button=>button.addEventListener('click',()=>{
 const frame=document.createElement('iframe');
 frame.src=`https://www.youtube-nocookie.com/embed/${button.dataset.video}?autoplay=1`;
 frame.style.aspectRatio=button.style.aspectRatio;
 frame.title=button.getAttribute('aria-label');
 frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';
 frame.allowFullscreen=true;
 frame.referrerPolicy='strict-origin-when-cross-origin';
 button.replaceWith(frame);
 }));
 page.querySelector('.all-works-link').textContent='← Otherの一覧に戻る';
}

}
const lightbox=document.getElementById('imageLightbox'),lightboxImg=document.getElementById('lightboxImage'),originalLink=document.getElementById('originalImageLink');
let slideButtons=Array.from(document.querySelectorAll('.sns-slide, .brochure-spreads .detail-image-button, .web-preview'));
let slideSources=slideButtons.map(b=>b.dataset.src).filter(Boolean);
const slideCounter=document.getElementById('snsLightboxCounter');
const slidePrev=document.getElementById('snsLightboxPrev');
const slideNext=document.getElementById('snsLightboxNext');
const slideThumbs=document.getElementById('snsLightboxThumbs');
const otherGallery=!!document.querySelector(".other-detail");
let webGallery=!!document.querySelector(".web-design");
lightbox.classList.toggle("is-sns-landscape", !!document.querySelector('.brochure-spreads'));
let activeSlide=-1,previousFocus=null;
function renderSlide(index){
 if(!slideSources.length)return;
 activeSlide=(index+slideSources.length)%slideSources.length;
 const src=slideSources[activeSlide];
 lightboxImg.src=src;lightboxImg.alt=webGallery?(slideButtons[activeSlide]?.dataset.label||(activeSlide===0?"PC DESIGN":"SP DESIGN")):`画像 ${activeSlide+1} / ${slideSources.length}`;
 originalLink.href=src;
 slideCounter.textContent=webGallery?(slideButtons[activeSlide]?.dataset.label||(activeSlide===0?"PC DESIGN":"SP DESIGN")):`${activeSlide+1} / ${slideSources.length}`; if(webGallery||otherGallery)lightbox.querySelector(".sns-lightbox-content").scrollTop=0;
 slideThumbs.querySelectorAll('button').forEach((button,i)=>{
  const selected=i===activeSlide;
  button.classList.toggle('is-active',selected);
  button.setAttribute('aria-current',selected?'true':'false');
  if(selected)button.scrollIntoView({block:'nearest',inline:'nearest'});
 });
}
function openLightbox(src,slideIndex=-1){
 previousFocus=document.activeElement;
 const isSlide=slideIndex>=0&&slideSources.length>0;
 [slideCounter,slidePrev,slideNext,slideThumbs].forEach(el=>el.hidden=!isSlide);
 lightbox.classList.toggle('is-sns-gallery',isSlide); lightbox.classList.toggle('is-web-gallery',isSlide&&webGallery);
 lightbox.classList.toggle('is-planning-gallery',isSlide&&slideButtons[slideIndex]?.dataset.group==='planning');
 if(isSlide){renderSlide(slideIndex)}else{
  activeSlide=-1;lightboxImg.src=src;lightboxImg.alt='作品画像の拡大表示';originalLink.href=src;
 }
 lightbox.classList.toggle("is-other-gallery",isSlide&&otherGallery&&!webGallery);
 lightbox.hidden=false;document.body.style.overflow='hidden';
 document.getElementById('lightboxClose').focus();
}
function closeLightbox(){
 lightbox.hidden=true;lightbox.classList.remove('is-sns-gallery','is-web-gallery','is-other-gallery','is-planning-gallery');document.body.style.overflow='';lightboxImg.removeAttribute('src');activeSlide=-1;
 if(previousFocus&&previousFocus.isConnected)previousFocus.focus();
}
function buildThumbs(){
 slideThumbs.innerHTML=slideSources.map((src,i)=>`<button type="button" aria-label="画像${i+1}を表示">${webGallery?escapeHtml(slideButtons[i]?.dataset.label||(i===0?"PC DESIGN":"SP DESIGN")):`<img src="${src}" alt="" loading="lazy">`}</button>`).join('');
 slideThumbs.querySelectorAll('button').forEach((button,i)=>button.addEventListener('click',()=>renderSlide(i)));
}
if(slideSources.length)buildThumbs();
document.querySelectorAll('.zoomable').forEach(button=>button.addEventListener('click',()=>{
 const src=button.dataset.src;if(!src)return;
 if(otherGallery){webGallery=button.dataset.group==='web';slideButtons=Array.from(document.querySelectorAll(`.other-zoom[data-group="${button.dataset.group}"]`));slideSources=slideButtons.map(b=>b.dataset.src);buildThumbs();}
 const index=slideButtons.indexOf(button);
 openLightbox(src,index);
 if(otherGallery){slidePrev.hidden=slideNext.hidden=slideSources.length<2;}
}));
document.getElementById('webZoomAll')?.addEventListener('click',()=>document.querySelector('.web-preview')?.click());
document.getElementById('snsZoomAll')?.addEventListener('click',()=>slideButtons[0]?.click());
slidePrev.addEventListener('click',()=>renderSlide(activeSlide-1));
slideNext.addEventListener('click',()=>renderSlide(activeSlide+1));
document.getElementById('lightboxClose').addEventListener('click',closeLightbox);
lightbox.addEventListener('click',e=>{if(e.target===lightbox)closeLightbox()});
document.addEventListener('keydown',e=>{
 if(lightbox.hidden)return;
 if(e.key==='Escape'){e.preventDefault();closeLightbox()}
 else if(activeSlide>=0&&e.key==='ArrowLeft'){e.preventDefault();renderSlide(activeSlide-1)}
 else if(activeSlide>=0&&e.key==='ArrowRight'){e.preventDefault();renderSlide(activeSlide+1)}
 else if(e.key==='Tab'){
  const focusable=Array.from(lightbox.querySelectorAll('a:not([hidden]),button:not([hidden])')).filter(el=>el.getClientRects().length);
  if(!focusable.length)return;
  const first=focusable[0],last=focusable[focusable.length-1];
  if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
  else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
 }
});
const menuToggle=document.getElementById('menuToggle'),mobileMenu=document.getElementById('mobileMenu'),worksToggle=document.getElementById('worksToggle'),mobileWorkLinks=document.getElementById('mobileWorkLinks');
if(menuToggle&&mobileMenu){const setMenu=open=>{mobileMenu.hidden=!open;menuToggle.setAttribute('aria-expanded',String(open));menuToggle.classList.toggle('is-open',open)};menuToggle.addEventListener('click',()=>setMenu(mobileMenu.hidden));worksToggle?.addEventListener('click',()=>{const open=mobileWorkLinks.hidden;mobileWorkLinks.hidden=!open;worksToggle.setAttribute('aria-expanded',String(open));worksToggle.querySelector('.chevron').textContent=open?'−':'＋'});mobileMenu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});}
