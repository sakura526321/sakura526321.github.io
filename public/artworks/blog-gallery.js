(()=>{
if(customElements.get('sakura-artworks'))return;
const style=document.createElement('style');
style.textContent='sakura-artworks,.sakura-end{--art-rule-width:1030px;--art-rule-inset:clamp(28px,9vw,128px)}.sakura-end{max-width:var(--art-rule-width);margin:0 auto;pointer-events:auto;display:flow-root}.sakura-end .footer>div:first-child{margin:18px var(--art-rule-inset) 28px}html.art-in-view #l2d-iframe{opacity:0!important;pointer-events:none!important}html.art-wall-open{overflow:hidden!important}';
document.head.append(style);
customElements.define('sakura-artworks',class extends HTMLElement{
 connectedCallback(){
  const name=document.querySelector('#navbar a span')||document.body;
  const font=getComputedStyle(name);
  this.style.setProperty('--sakura-family',font.fontFamily);
  this.style.setProperty('--sakura-weight',font.fontWeight);
  const root=this.shadowRoot||this.attachShadow({mode:'open'});
  root.innerHTML="<style>\n\n:host{display:block;position:relative;pointer-events:auto;margin:36px 0 0;background:transparent;padding:0!important;scroll-margin-top:80px;overflow:clip}\n\n.sakura-top-rule{max-width:var(--art-rule-width);margin-inline:auto;display:flow-root}.sakura-top-rule>div{margin-inline:var(--art-rule-inset);border-top:1px dashed var(--divider-color,rgba(0,0,0,.1))}:host-context(.dark){--divider-color:rgba(255,255,255,.15)}:host-context(.dark) .artworks{color:#eee}\n.artworks,.artworks *{box-sizing:border-box}\n.artworks{padding:64px 0 18px;--travel:clamp(44px,8svh,78px);--lift:clamp(48px,8svh,76px);--ease:cubic-bezier(.22,1,.36,1);width:min(92.36111%,min(1830px, 154svh));margin:auto;font:500 16px/1.5 \"Microsoft YaHei\",system-ui,sans-serif;color:#141414}\n.artworks :is(h2,h3,p){margin:0}\n.artworks header{text-align:center;padding-bottom:12px}\n.artworks h2{font:700 clamp(52px,9vw,116px)/.9 \"Century Gothic\",\"Arial\",sans-serif;letter-spacing:-.01em;scale:1.06 1}\n.artworks header p{font-size:14px;line-height:20px;letter-spacing:.1em;margin-top:12px;font-weight:700}\n.artworks header:after{content:\"\";display:block;width:36px;height:2px;background:currentColor;opacity:.2;margin:20px auto 0;border-radius:2px}\n.artworks .layout{position:relative;isolation:isolate;display:grid;grid-template-columns:minmax(0,1fr) min(42%,538px);gap:clamp(32px,4.31vw,62px);margin-top:40px;transform-origin:top center}\n.artworks .frame{position:relative;min-width:0;overflow:hidden;background:#f7f6f2;border:1px solid #1919191a;border-radius:14px;aspect-ratio:1}\n.artworks .lead .frame{aspect-ratio:4/3;border-radius:16px;background:#f5f4f0;border-color:#19191917}\n.artworks .frame>*{position:absolute;inset:0;display:block;width:100%;height:100%;object-fit:cover;transition:transform .55s var(--ease)}\n.artworks .frame:empty:before{content:\"\";position:absolute;inset:0;border-radius:inherit;background:inherit;transition:transform .55s var(--ease)}\n.artworks article{min-width:0;cursor:pointer}\n.artworks article:is(:hover,:focus-visible) h3{text-decoration:underline}\n.artworks .lead:is(:hover,:focus-visible) .frame>*,.artworks article:hover .frame:before{transform:scale(1.03)}\n.artworks .caption{padding:20px 10px 0}\n.artworks h3{font-size:25.6px;line-height:1.375;font-weight:900}\n.artworks small{display:flex;align-items:center;gap:6px;color:#858585;font-size:14px;line-height:20px;margin-top:8px;letter-spacing:.025em}\n.artworks small:before{content:\"\";width:6px;height:6px;background:#aaa;border-radius:50%}\n.artworks aside{display:flex;flex-direction:column;justify-content:space-between;min-width:0}\n.artworks .pair{display:grid;gap:32px}\n.artworks .pair article{display:grid;grid-template-columns:minmax(0,286fr) minmax(0,229fr);gap:23px;align-items:center}\n.artworks .pair h3{font-size:17px;line-height:1.625;font-weight:700;overflow-wrap:anywhere}\n.artworks .more{width:min(100%,286px);margin-top:28px;padding:16px 20px;background:white;color:inherit;border:1px solid #19191924;border-radius:99px;box-shadow:0 8px 22px -14px #00000038,inset 0 1px #ffffffbf;font:700 15px/1.5 \"Microsoft YaHei\",sans-serif;transition:background-color .22s,color .22s,border-color .22s,transform .22s var(--ease);cursor:pointer}\n.artworks .more:is(:hover,:focus-visible){transform:translateY(-1px);color:#f5f1e8;background:#1d1c1a;border-color:#1d1c1a}\n@media(min-width:1024px){.artworks .pair article>div+div{padding:0 10px}}\n.artworks .lead img{object-position:30% center}\n.artworks .layout:has(:focus-visible){animation:none!important}\n@media(min-width:1024px),(max-width:767px){.artworks{zoom:.75}}\n@media(max-width:1023px){\n.artworks .layout{grid-template-columns:1fr;gap:28px}\n.artworks .pair{grid-template-columns:repeat(2,minmax(0,1fr));gap:15px}\n.artworks .pair article{display:block}\n.artworks .pair article>div+div{padding:10px 6px 0}\n.artworks .pair h3{font-size:14px}\n.artworks .more{margin:28px auto 0;width:min(100%,320px)}\n}\n@media(max-width:767px){\n.artworks{width:87.2%}.artworks h2{font-size:min(calc(27.52px + 7.63733vw),15vw);line-height:1}\n.artworks header p{margin:0;font-size:13px;line-height:14px}\n.artworks .caption{padding:10px 6px 0}.artworks h3{font-size:18px;line-height:26px}\n.artworks small{font-size:10px;line-height:15px;margin-top:5px}\n.artworks .more{font-size:13px;min-height:60px;margin-top:28px}\n}\n@media(prefers-reduced-motion:no-preference){\n@supports(animation-timeline:view()) and (animation-range:entry 0% exit 100%){\n.artworks{view-timeline:--gallery block}\n.artworks header{view-timeline:--title block;view-timeline-inset:clamp(76px,12svh,108px) 0}\n.artworks header>*{animation:art-title auto linear both;animation-timeline:--title;animation-range:entry 0% exit 100%}\n.artworks .layout{animation:art-rise auto cubic-bezier(.25,.35,.4,1) backwards;animation-timeline:--gallery;animation-range:entry 0% entry 82%}\n@keyframes art-title{\n entry 0%{opacity:.25;transform:translateY(var(--travel)) scale(.86);animation-timing-function:cubic-bezier(.4,.12,.45,.92)}\n cover 29%,cover 71%{opacity:1;transform:translateY(0) scale(1);animation-timing-function:cubic-bezier(.55,.08,.6,.88)}\n exit 100%{transform:none;opacity:1}\n}\n@keyframes art-rise{from{transform:translateY(var(--lift)) scale(.94)}to{transform:translateY(0) scale(1)}}\n}}\n@media(prefers-reduced-motion:reduce){.artworks *{transition:none!important}}\n.artworks h2,#wall h2{font-family:var(--sakura-family);font-weight:var(--sakura-weight);letter-spacing:0;scale:none}.artworks h2{line-height:1}@media(min-width:1024px){.artworks h2{font-size:clamp(60px,9svh,100px)}.artworks .layout{margin-top:24px}}</style>\n<div class='sakura-top-rule' aria-hidden='true'><div></div></div><section class=\"artworks\" aria-labelledby=\"art-title\">\n<header><h2 id=\"art-title\">ARTWORKS</h2><p>美图收藏(≧∇≦)</p></header>\n<div class=\"layout\">\n<article class=\"lead\"><div class=\"frame\"></div><div class=\"caption\"><h3 lang=\"ja\"></h3><small></small></div></article>\n<aside><div class=\"pair\">\n<article><div class=\"frame\"></div><div><h3 lang=\"ja\"></h3><small></small></div></article>\n<article><div class=\"frame\"></div><div><h3 lang=\"ja\"></h3><small></small></div></article>\n</div><button class=\"more\" type=\"button\" aria-disabled=\"true\">更多美图(♡&gt;𖥦&lt;)/♥</button></aside>\n</div>\n</section>\n\n\n\r\n<style>\nhtml:has(#wall[open]){overflow:hidden;scrollbar-gutter:auto}\n#wall{position:fixed;inset:0;margin:0;width:100%;height:100%;max-width:none;max-height:none;border:0;padding:0;overflow:hidden;background:radial-gradient(ellipse 43% 72% at 50% 52%,#303033 0%,#222225 34%,#101013 71%,#09090b);color:#fff;user-select:none;touch-action:none;font-family:Arial,\"Microsoft YaHei\",sans-serif}\n#wall::backdrop{background:#09090b}\n#wall button{color:inherit;font:inherit;border:0;cursor:pointer}\n#board{position:absolute;inset:0;overflow:hidden;cursor:grab;touch-action:none;outline:none}\n#board.drag,#board.drag button{cursor:grabbing}\n#wall .tile{position:absolute;left:0;top:0;transform-origin:center;box-sizing:border-box;width:256px;height:384px;background:#0c0c0f;border-radius:13px;padding:13px;box-shadow:0 4px 18px #0003,inset 0 0 0 1px #ffffff0a;text-align:left;display:flex;flex-direction:column;will-change:transform,opacity}\n#wall .tile span{width:230px;height:230px;border-radius:7px;display:block;overflow:hidden}\n#wall .tile img{width:100%;height:100%;object-fit:cover;pointer-events:none}\n#wall .tile strong{font-size:17px;line-height:1.45;margin-top:14px;letter-spacing:-.03em}\n#wall .tile small{color:#aaa;margin-top:6px;font-size:12px}\n#wall .tile em{margin-top:auto;font:10px monospace;color:#96969c;letter-spacing:.12em}\n#wall .tile:after{content:\"+\";position:absolute;bottom:13px;right:13px;border-radius:50%;width:36px;line-height:36px;background:#ffffff12;text-align:center;font-size:20px;color:#ccc}\n#wall .tile:hover:after{background:#ffffff30}\n#wall .back{position:absolute;top:20px;left:24px;width:40px;height:40px;border-radius:50%;background:#232326e6;display:grid;place-items:center}\n#wall .back:hover{background:#ffffff32}\n#wall h2{position:absolute;left:50%;transform:translateX(-50%);top:0;margin:0;padding:25px 44px 15px;text-align:center;font-size:18px;letter-spacing:.06em;pointer-events:none;background:linear-gradient(#0a0a0efd,#0a0a0e99);backdrop-filter:blur(14px);border-radius:0 0 16px 16px}\n#wall h2 small{display:block;font-size:11px;font-weight:400;color:#bbb;margin-top:7px}\n@media(max-width:520px){#wall h2{font-size:14px;padding:18px 23px 10px}#wall .back{top:12px;left:12px}}\n</style>\n<dialog id=\"wall\" aria-label=\"全部绘画\">\n<div id=\"board\" tabindex=\"0\" aria-label=\"拖动画廊，滚轮缩放，方向键移动\"></div>\n<h2>ARTWORKS<small>美图收藏(≧∇≦)</small></h2>\n<button class=\"back\" aria-label=\"返回作品页\"><svg width=\"18\" height=\"18\" viewBox=\"0 0 20 20\"><path d=\"M12 4L6 10L12 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\"/></svg></button>\n<style>\n#wall .tools{position:absolute;right:24px;top:20px;display:flex;gap:8px;z-index:3}\n#wall .tools button{display:flex;align-items:center;justify-content:center;gap:7px;background:#222227ee;border:1px solid #ffffff1c;height:40px;border-radius:24px;padding:0 15px;font-size:13px;transition:background .18s}\n#wall .tools .find{width:40px;padding:0}\n#wall .tools button:is(:hover,[aria-expanded=true]){background:#48484dee}\n#wall .panel{position:absolute;right:24px;top:70px;background:#19191df5;backdrop-filter:blur(24px);padding:12px;width:min(294px,calc(100% - 24px));box-sizing:border-box;border:1px solid #ffffff1f;border-radius:18px;box-shadow:0 18px 48px #0006;z-index:4;touch-action:auto}\n#wall .panel:not([hidden]){animation:panelIn .2s ease-out}\n@keyframes panelIn{from{opacity:0;transform:translateY(-7px)}}\n#wall .searchbox{display:flex;align-items:center;gap:8px;padding:0 12px;background:#ffffff0d;border:1px solid #ffffff20;border-radius:11px;height:41px}\n#wall .searchbox:focus-within{border-color:#ffffff80}\n#wall input{font:14px system-ui;flex:1;min-width:0;background:none;color:white;outline:none;border:0;color-scheme:dark}\n#wall .panel p{color:#aaaab4;font-size:12px;margin:15px 10px 6px;letter-spacing:.08em}\n#wall .panel button{display:flex;align-items:center;width:100%;height:41px;border-radius:10px;gap:10px;background:none;font-size:14px;padding:0 10px}\n#wall .panel button:hover{background:#ffffff0d}\n#wall .panel button[aria-pressed=true]{background:#ffffff16}\n#wall .panel button:before{content:\"\";width:14px;color:#f9c4de}\n#wall .panel button[aria-pressed=true]:before{content:\"✓\"}\n#wall .panel button small{margin-left:auto;color:#bbb}\n#wall .empty{position:absolute;top:55%;left:50%;transform:translate(-50%,-50%);text-align:center;width:90%;color:#ddd;font-size:15px}\n#wall .empty button{display:block;background:#ffffff16;margin:18px auto;border-radius:24px;font-size:13px;padding:10px 22px}\n#wall .filtertag{position:absolute;bottom:18px;left:50%;transform:translateX(-50%);padding:10px 17px;max-width:85%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;border-radius:30px;background:#202024ed;font-size:13px;border:1px solid #ffffff29}\n@media(max-width:600px){#wall .tools{right:12px;top:12px;gap:4px}#wall .tools span{display:none}#wall .tools button{width:40px;padding:0}#wall .panel{right:12px;top:60px}#wall h2{padding-inline:10px}#wall input{font-size:16px}}\n</style>\n<div class=\"tools\">\n<button class=\"find\" aria-label=\"搜索照片\" aria-controls=\"albums\" aria-expanded=\"false\"><svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><circle cx=\"10\" cy=\"10\" r=\"7\"/><path d=\"m15 15 6 6\"/></svg></button>\n<button class=\"options\" aria-label=\"更多功能\" aria-controls=\"albums\" aria-expanded=\"false\"><svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"currentColor\"><circle cx=\"4\" cy=\"12\" r=\"2\"/><circle cx=\"12\" cy=\"12\" r=\"2\"/><circle cx=\"20\" cy=\"12\" r=\"2\"/></svg><span>更多功能</span></button>\n</div>\n<div id=\"albums\" class=\"panel\" hidden>\n<label class=\"searchbox\"><svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><circle cx=\"10\" cy=\"10\" r=\"7\"/><path d=\"m15 15 6 6\"/></svg><input type=\"search\" placeholder=\"搜索照片名或角色名\" aria-label=\"搜索照片\" autocomplete=\"off\"></label>\n<p>照片集</p>\n</div>\n<div class=\"empty\" hidden><span role=\"status\"></span><button>查看全部照片</button></div>\n<button class=\"filtertag\" aria-label=\"清除筛选\" hidden></button>\n</dialog>\n\r\n";
  this.events=new AbortController();
  const addEventListener=(event,cb)=>window.addEventListener(event,cb,{signal:this.events.signal});
  
// 按上传顺序追加，最后一项为最新主图。
const artworkLibrary=[
  {
    "album":"赛马娘","cn":"大和赤骥",
    "name": "ダイワスカーレット",
    "url": "/artworks/assets/01-ダイワスカーレット.jpeg",
    "y": 14
  },
  {
    "album":"赛马娘","cn":"真机伶",
    "name": "カレンチャン",
    "url": "/artworks/assets/02-カレンチャン.jpg",
    "y": 13
  },
  {
    "album":"赛马娘","cn":"目白麦昆",
    "name": "メジロマックイーン",
    "url": "/artworks/assets/03-メジロマックイーン.jpeg",
    "y": 15
  },
  {
    "album":"赛马娘","cn":"北港火山","alias":"北幸樽前",
    "name": "ホッコータルマエ",
    "url": "/artworks/assets/04-ホッコータルマエ.png",
    "y": 44
  },
  {
    "album":"赛马娘","cn":"米浴",
    "name": "ライスシャワー",
    "url": "/artworks/assets/05-ライスシャワー.jpg",
    "y": 12
  },
  {
    "album":"赛马娘","cn":"摩耶重炮",
    "name": "マヤノトップガン",
    "url": "/artworks/assets/06-マヤノトップガン.jpg",
    "y": 14
  }
];
function artworkImage(item){
 const img=new Image();
 img.loading='lazy';img.alt=item.name;img.src=item.url;img.draggable=false;
 img.style.objectPosition='50% '+item.y+'%';
 return img;
}
root.querySelectorAll('.artworks article').forEach((card,i)=>{
 const item=artworkLibrary.at(-1-i);
 card.querySelector('.frame').append(artworkImage(item));
 card.querySelector('h3').textContent=item.name;
 card.querySelector('small').textContent=item.album;
});


(() => {
  const layout = root.querySelector('.artworks .layout');
  const main = layout.querySelector('.lead');
  const small = [...layout.querySelectorAll('.pair article')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const duration = 760, easing = 'cubic-bezier(.42,0,.22,1)';
  const frame = card => card.querySelector('.frame');
  const caption = card => card.lastElementChild;
  // 固定触发区域，运动图层不接收指针，避免交换后再次触发。
  let busy = false, pending = null, current = null;
  const moving = new Set();
  function animate(node, keys, timing) {
    const a = node.animate(keys,timing);
    moving.add(a);
    return a.finished.catch(()=>{}).finally(()=>moving.delete(a));
  }
  function swapContent(a,b) {
    const nodes = [...a.childNodes];
    a.replaceChildren(...b.childNodes);
    b.replaceChildren(...nodes);
  }
  async function exchange(card) {
    if (busy) { pending = card; return; }
    busy = true;
    const a = frame(main), b = frame(card);
    const cards = [main,card];
    const rect = layout.getBoundingClientRect();
    const scale = rect.width/layout.offsetWidth;
    const boxes = [a,b].map(el=>{
      const r = el.getBoundingClientRect();
      return {x:(r.left-rect.left)/scale,y:(r.top-rect.top)/scale,w:r.width/scale,h:r.height/scale};
    });
    const layers = [], jobs = [];
    if (!reduced.matches) {
      boxes.forEach((from,i)=>{
        const to = boxes[1-i], el = [a,b][i];
        // 以同一个正方形承载原图，只改变等比缩放和裁切范围。
        const layer = el.cloneNode(true);
        layer.setAttribute('aria-hidden','true');
        layer.inert=true;
        const side=Math.max(from.w,to.w);
        const img=layer.querySelector('img');
        const focusY=parseFloat(img.style.objectPosition.split(' ')[1])/100;
        Object.assign(layer.style,{position:'absolute',left:0,top:0,width:side+'px',height:side+'px',
          zIndex:10+i,pointerEvents:'none',transformOrigin:'0 0',border:0,borderRadius:0,
          willChange:'transform,clip-path'});
        layout.append(layer);
        layers.push(layer);
        const arc=Math.min(42,rect.width/scale*.045)*(i?-1:1);
        const frames=Array.from({length:61},(_,n)=>{
          const t=n/60, mix=k=>from[k]+(to[k]-from[k])*t;
          const w=mix('w'),h=mix('h'),zoom=w/side;
          const crop=Math.max(0,w-h),top=crop*focusY;
          const x=mix('x'),y=mix('y')-top+arc*4*t*(1-t);
          const radius=(14+2*(i?t:1-t))/zoom;
          return {transform:'translate3d('+x+'px,'+y+'px,0) scale('+zoom+')',
            clipPath:'inset('+top/zoom+'px 0 '+(crop-top)/zoom+'px 0 round '+radius+'px)'};
        });
        jobs.push(animate(layer,frames,{duration,easing,fill:'forwards'}));
        el.style.opacity='0';
      });
      await Promise.all(cards.map(c=>animate(caption(c),[{opacity:1},{opacity:0,transform:'translateY(5px)'}],{duration:160,fill:'forwards'})));
      cards.forEach(c=>caption(c).getAnimations().forEach(a=>a.cancel()));
    }
    swapContent(a,b);
    [a.style.backgroundColor,b.style.backgroundColor]=[b.style.backgroundColor,a.style.backgroundColor];
    swapContent(caption(main),caption(card));
    if (layers.length) {
      cards.forEach(c=>jobs.push(animate(caption(c),[{opacity:0,transform:'translateY(7px)'},{opacity:1,transform:'none'}],
        {duration:260,delay:250,easing:'ease-out',fill:'backwards'})));
      await Promise.all(jobs);
      layers.forEach(el=>el.remove());
      a.style.opacity=b.style.opacity='';
    }
    busy = false;
    const next = pending;
    pending = null;
    if (next && next!==card) exchange(next);
  }
  [main,...small].forEach((card,i)=>{
    frame(card).style.backgroundColor=['#f5f4f0','#eef0f1','#f4efed'][i];
  });
  small.forEach(card=>{
    const slot=frame(card);
    slot.tabIndex=0;
    slot.setAttribute('role','button');
    slot.setAttribute('aria-label','与主图交换');
    slot.addEventListener('pointerenter',e=>{
      if(e.pointerType!=='mouse')return;
      current=card;
      exchange(card);
    });
    slot.addEventListener('pointerleave',()=>{
      if(current===card)current=null;
      if(pending===card)pending=null;
    });
    slot.addEventListener('click',e=>{
      if(!current || !e.detail)exchange(card);
    });
    slot.addEventListener('keydown',e=>{
      if(e.key==='Enter'||e.key===' '){e.preventDefault();if(!e.repeat)exchange(card);}
    });
  });
  addEventListener('resize',()=>moving.forEach(a=>a.finish()));
})();


(()=>{
const wall=root.querySelector('#wall'),board=wall.querySelector('#board'),more=root.querySelector('.artworks .more');
more.removeAttribute('aria-disabled');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const cfg={gapX:285,gapY:365,min:.68,max:2.1,friction:185,zoomTime:110};
let x,y,z,goal,vx,vy,base,w,h,last,raf,focus,anchor,drag,items;
const pool=new Map(),touches=new Map();
const clamp=v=>Math.max(cfg.min,Math.min(cfg.max,v));
function measure(){
 w=board.clientWidth;h=board.clientHeight;
 base=Math.min(1.15,h/940,Math.max(.59,w/1460));
}
function draw(){
 if(!items.length)return;
 const k=z*base,seen=new Set();
 if(query){y=0;x=Math.max(-(Math.ceil(items.length/2)-1)*cfg.gapX,Math.min(Math.floor(items.length/2)*cfg.gapX,x));if(focus){focus.x=Math.min(Math.floor(items.length/2)*cfg.gapX,Math.max(-(Math.ceil(items.length/2)-1)*cfg.gapX,focus.x));focus.y=0}}
 const rows=Math.ceil((h/2/k+210)/cfg.gapY),cols=Math.ceil((w/2/k+160)/cfg.gapX);
 const cy=Math.round(-y/cfg.gapY);
 for(let row=cy-rows;row<=cy+rows;row++){
  const offset=(row&1)*.5,cx=Math.round(-x/cfg.gapX-offset);
  for(let col=cx-cols;col<=cx+cols;col++){
   const u=(col+offset)*cfg.gapX,v=row*cfg.gapY;
   const dx=(x+u)*k,dy=(y+v)*k;
   if(Math.abs(dx)>w/2+130*k||Math.abs(dy)>h/2+195*k)continue;
   if(query && (row!==0||col< -Math.floor(items.length/2)||col>=Math.ceil(items.length/2)))continue;
   const id=row+','+col;seen.add(id);
   let card=pool.get(id);
   if(!card){
    const index=((col+row*3+items.length-1)%items.length+items.length)%items.length;
    card=items[index].cloneNode(true);
    card.dataset.u=u;card.dataset.v=v;
    pool.set(id,card);board.append(card);
   }
   // 中心附近保持原尺寸，远处逐渐缩小至 44%
   const d=Math.hypot(dx,dy)/base/590;
   const light=Math.max(0,1-d*d)**2;
   const scale=k*(.44+.56*light);
   card.style.transform='translate3d('+(w/2+dx-128)+'px,'+(h/2+dy-192)+'px,0) scale('+scale+')';
   card.style.opacity=.37+.63*light;
  }
 }
 for(const [id,node] of pool)if(!seen.has(id)){node.remove();pool.delete(id)}
}
function run(){if(!raf){last=performance.now();raf=requestAnimationFrame(step)}}
function step(now){
 raf=0;const dt=Math.max(1,Math.min(40,now-last));last=now;
 const smooth=reduce.matches?1:1-Math.exp(-dt/cfg.zoomTime);
 const old=z;z+=(goal-z)*smooth;if(Math.abs(goal-z)<.001)z=goal;
 if(focus){
  x+=(focus.x-x)*smooth;y+=(focus.y-y)*smooth;
  if(Math.hypot(focus.x-x,focus.y-y)<.1){x=focus.x;y=focus.y;focus=null}
 }else if(anchor&&z!==old){
  x+=anchor.x/base*(1/z-1/old);y+=anchor.y/base*(1/z-1/old);
 }else if(!touches.size){
  const decay=Math.exp(-dt/cfg.friction);
  x+=vx*cfg.friction*(1-decay);y+=vy*cfg.friction*(1-decay);vx*=decay;vy*=decay;
 }
 draw();
 if(focus||goal!==z||(!touches.size&&Math.hypot(vx,vy)>.006))raf=requestAnimationFrame(step);
}
function stop(){focus=anchor=null;vx=vy=0;goal=z}
function center(card){
 stop();focus={x:-Number(card.dataset.u),y:-Number(card.dataset.v)};
 goal=z>1.35&&Math.hypot(x-focus.x,y-focus.y)<30?1:Math.min(1.75,w/(280*base),h/(440*base));run();
}
function point(){
 const [a,b]=touches.values();
 return b?{x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.hypot(a.x-b.x,a.y-b.y)}:{...a,d:0};
}
board.onpointerdown=e=>{
 if(e.button!==0)return;
 stop();touches.set(e.pointerId,{x:e.clientX,y:e.clientY});
 board.setPointerCapture(e.pointerId);board.classList.add('drag');
 drag={...point(),time:performance.now(),distance:touches.size>1?10:0,card:e.target.closest('.tile')};
};
board.onpointermove=e=>{
 if(!touches.has(e.pointerId))return;
 touches.set(e.pointerId,{x:e.clientX,y:e.clientY});
 const p=point(),now=performance.now(),dt=Math.max(8,now-drag.time);
 const dx=p.x-drag.x,dy=p.y-drag.y,old=z;
 if(p.d&&drag.d)z=goal=clamp(z*p.d/drag.d);
 x+=(p.x-w/2)/(base*z)-(drag.x-w/2)/(base*old);
 y+=(p.y-h/2)/(base*z)-(drag.y-h/2)/(base*old);
 vx=.55*vx+.45*dx/dt/(base*z);vy=.55*vy+.45*dy/dt/(base*z);
 Object.assign(drag,p,{time:now,distance:drag.distance+Math.hypot(dx,dy)});run();
};
board.onpointerup=board.onpointercancel=board.onlostpointercapture=e=>{
 if(!touches.delete(e.pointerId))return;
 if(touches.size){Object.assign(drag,point(),{distance:10});vx=vy=0;return}
 board.classList.remove('drag');
 if(e.type!=='pointerup'||reduce.matches||performance.now()-drag.time>80)vx=vy=0;
 if(e.type==='pointerup'&&drag.distance<5&&drag.card)center(drag.card);else run();
};
board.onwheel=e=>{
 e.preventDefault();if(touches.size)return;
 vx=vy=0;focus=null;anchor={x:e.clientX-w/2,y:e.clientY-h/2};
 goal=clamp(goal*Math.exp(-e.deltaY*(e.deltaMode?16:1)*.0016));run();
};
wall.onkeydown=e=>{
 if(!panel.hidden||!items.length)return;
 if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','+','=','-','0'].includes(e.key))return;
 e.preventDefault();stop();
 if(e.key.startsWith('Arrow'))focus={x:x+({'ArrowLeft':285,'ArrowRight':-285}[e.key]||0),y:y+({'ArrowUp':365,'ArrowDown':-365}[e.key]||0)};
 else goal=e.key==='0'?1:clamp(z*(e.key==='-'?.8:1.25));
 run();
};
const panel=wall.querySelector('.panel'),search=panel.querySelector('input'),empty=wall.querySelector('.empty'),tag=wall.querySelector('.filtertag');
const find=wall.querySelector('.find'),options=wall.querySelector('.options');
let album='',query='',opener;
const normalize=s=>s.normalize('NFKC').toLowerCase().replace(/\s/g,'');
function showPanel(btn){
 panel.hidden=!btn;
 for(const el of [options,find])el.setAttribute('aria-expanded',String(btn===el));
 if(btn){opener=btn;if(btn===find)search.focus();else panel.querySelector('[aria-pressed=true]').focus()}
}
options.onclick=()=>showPanel(panel.hidden||opener!==options?options:null);
find.onclick=()=>showPanel(panel.hidden||opener!==find?find:null);
wall.addEventListener('pointerdown',e=>{if(!e.target.closest('.tools,.panel'))showPanel(null)},true);
wall.addEventListener('cancel',e=>{if(!panel.hidden){e.preventDefault();showPanel(null);opener.focus()}});
for(const name of ['', '终末地','赛马娘']){
 const btn=document.createElement('button');
 btn.dataset.album=name;btn.textContent=name||'全部照片';
 const count=document.createElement('small');count.textContent=artworkLibrary.filter(i=>!name||i.album===name).length;
 btn.append(count);panel.append(btn);
 btn.onclick=()=>{album=name;search.value='';refresh();showPanel(null);board.focus()};
}
search.oninput=e=>{if(!e.isComposing)refresh()};
search.oncompositionend=()=>refresh();
search.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){showPanel(null);board.focus()}};
empty.querySelector('button').onclick=tag.onclick=()=>{album='';search.value='';refresh();showPanel(null);board.focus()};
function refresh(){
 cancelAnimationFrame(raf);raf=0;touches.clear();pool.clear();board.replaceChildren();board.classList.remove('drag');
 query=normalize(search.value);
 for(const btn of panel.querySelectorAll('button'))btn.setAttribute('aria-pressed',String(btn.dataset.album===album));
 const results=artworkLibrary.filter(i=>(!album||i.album===album)&&normalize([i.name,i.cn,i.album,i.alias||'',i.url].join(' ')).includes(query));
 empty.hidden=results.length>0;
 empty.querySelector('span').textContent=query?'没有找到匹配的照片':album+' · 暂无照片';
 tag.hidden=!results.length||!(album||query);
 tag.textContent=[album,search.value.trim(),results.length+' 张'].filter(Boolean).join(' · ')+'　×';
 board.inert=!results.length;
 items=results.map((item,i)=>{
  const tile=document.createElement('button');tile.className='tile';tile.tabIndex=-1;
  tile.innerHTML='<span></span><strong></strong><small></small><em></em>';
  tile.firstChild.append(artworkImage(item));
  tile.querySelector('strong').lang='ja';
  tile.querySelector('strong').textContent=item.name;
  tile.querySelector('small').textContent=item.album;
  tile.querySelector('em').textContent='ARTWORK  /  '+String(artworkLibrary.indexOf(item)+1).padStart(2,'0');
  return tile;
 });
 measure();x=y=0;z=1;stop();draw();
}
more.onclick=()=>{
 album='';search.value='';showPanel(null);wall.showModal();document.documentElement.classList.add("art-wall-open");refresh();board.focus();
 if(!reduce.matches)board.animate([{opacity:0,transform:'scale(.87)'},{opacity:1,transform:'scale(1)'}],{duration:540,easing:'cubic-bezier(.22,1,.36,1)'});
};
wall.querySelector('.back').onclick=()=>wall.close();
wall.onclose=()=>{document.documentElement.classList.remove("art-wall-open");cancelAnimationFrame(raf);raf=0;touches.clear();pool.clear();board.replaceChildren();board.classList.remove('drag')};
addEventListener('resize',()=>{if(wall.open){measure();run()}});
})();

  const io=new IntersectionObserver(([e])=>document.documentElement.classList.toggle("art-in-view",e.isIntersecting));io.observe(this);this.cleanup=()=>{io.disconnect();document.documentElement.classList.remove("art-in-view");if(wall.open)wall.close();cancelAnimationFrame(raf);document.documentElement.classList.remove('art-wall-open')};
 }
 disconnectedCallback(){this.events.abort();this.cleanup?.()}
});
let end,placed=[];
function restoreFooters(){
 for(const [mark,node] of placed)if(mark.isConnected)mark.replaceWith(node);
 placed=[];end?.remove();
}
function mount(){
 const parent=document.querySelector('#main-grid')?.parentElement.parentElement;
 let host=document.querySelector('sakura-artworks');
 if(location.pathname!=='/'||!parent){restoreFooters();host?.remove();return}
 if(host?.parentElement===parent&&placed.every(([m])=>m.isConnected))return;
 restoreFooters();host?.remove();host=document.createElement('sakura-artworks');host.id='artworks';parent.append(host);
 end=document.createElement('div');end.className='sakura-end';parent.append(end);
 for(const node of parent.querySelectorAll('#main-grid .footer')){
   const mark=document.createComment('footer position');
   node.before(mark);placed.push([mark,node]);end.append(node);
 }
}
mount();
for(const name of ['swup:contentReplaced','astro:page-load','popstate','pageshow'])window.addEventListener(name,()=>setTimeout(mount,50));
window.navigation?.addEventListener('currententrychange',()=>setTimeout(mount,80));
})();