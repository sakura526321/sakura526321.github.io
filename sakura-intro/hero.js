(()=>{
// 首页滚动横幅。尺寸以博客原导航为准，时间单位为毫秒。
const config={
// 原站入场时序，单位毫秒。标题原位渐显，画面采用五次方缓入缓出。
cropZoom:1.14, fadeStart:780, fadeDuration:1150,
intro:2400,wait:300,mobileWait:100,logoWait:600,logoTime:1200,
distance:1,inertia:85,zoom:[.75,1.4],height:.52,delay:65,duration:760,
fill:'radial-gradient(ellipse at 20% 75%,#ffd6cf,transparent 52%),radial-gradient(ellipse at 78% 20%,#e5e4ff,transparent 50%),linear-gradient(135deg,#bbaddb,#edabc9 52%,#938bc7)'};
window.stopSakuraIntro?.(); const listeners=new AbortController(); const options={signal:listeners.signal};const root=document.documentElement,style=document.createElement('style');
style.textContent=`
@font-face{font-family:Goldman;src:url(/sakura-intro/Goldman-Bold.ttf) format("truetype");font-display:swap}

#sakura-word{position:fixed;z-index:16;left:50%;pointer-events:none;line-height:1;white-space:nowrap;font-family:Goldman,sans-serif;font-weight:700;color:#000;text-shadow:none;transform:translate(-50%,-50%);opacity:0}
html.sakura-intro #banner-wrapper{display:none!important}
html.sakura-intro #top-row{position:fixed!important;inset:0 0 auto;z-index:60;translate:0 -115%;opacity:0;transition:translate .22s,opacity .2s!important}
html.sakura-intro.ready-hero #top-row{translate:0 0;opacity:1;transition:translate ${config.duration}ms cubic-bezier(.16,1,.3,1) ${config.delay}ms,opacity .25s ${config.delay}ms!important}
html.sakura-intro #navbar-wrapper{translate:none!important;transform:none!important;top:0!important;opacity:1!important}
html.sakura-intro #navbar{background:var(--card-bg)!important;border-radius:12px}
html.sakura-intro body .no-banner-layout:has(#main-grid){translate:0 calc(var(--intro-bottom) - 5.5rem)!important;transition:none!important}
#sakura-frame{position:fixed;inset:0;height:100svh;pointer-events:none;overflow:hidden;z-index:15}

#sakura-audio{position:absolute;z-index:1;right:0;bottom:0;display:grid;place-items:center;width:42px;height:42px;padding:0;color:white;pointer-events:auto;cursor:pointer;background:rgb(12 10 18/.58);border:1px solid #fff4;border-radius:50%;box-shadow:0 2px 8px #0002;transition:background-color .2s,opacity .2s;touch-action:manipulation}
#sakura-audio:hover{background:rgb(12 10 18/.8)}
#sakura-audio:focus-visible{outline:2px solid white;outline-offset:2px}
#sakura-audio svg{width:21px;height:21px}
#sakura-audio[aria-pressed=true] .silent,#sakura-audio[aria-pressed=false] .waves{display:none}

#sakura-toggle{position:absolute;display:grid;place-items:center;pointer-events:auto;cursor:pointer;border:0;padding:0;background:transparent;color:white;touch-action:manipulation;outline-offset:-4px}
#sakura-toggle:focus-visible{outline:2px solid white}
#sakura-toggle svg{width:clamp(48px,6vw,68px);height:auto;border-radius:50%;background:#10101899;box-shadow:0 3px 16px #0003;opacity:0;transform:scale(.86);transition:opacity .16s,transform .2s;pointer-events:none}
#sakura-toggle[data-paused] svg{opacity:1;transform:none}
#sakura-frame>div{position:absolute;inset:0}
@media(prefers-reduced-motion:reduce){html.sakura-intro.ready-hero #top-row{transition:none!important}}`;
document.head.append(style);
let dispose;
function mount(){
 if(dispose && location.pathname==="/" && document.querySelector("#sakura-frame") && document.querySelector("#top-row")===mount.nav)return;
 if(location.pathname!=="/")delete window.sakuraIntroStart;
 dispose?.();dispose=null;document.querySelectorAll("#sakura-frame").forEach(el=>el.remove());
 const nav=document.querySelector('#top-row'),bar=document.querySelector('#navbar-wrapper');
 if(location.pathname!=='/'||!bar||!document.querySelector('#main-grid'))return;
 mount.nav=nav;
 const frame=document.createElement('div'),fill=document.createElement('div');
 const word=document.createElement('div');
 word.id='sakura-word';word.textContent='a nomal blog website';
 document.body.append(word);
 document.fonts.load('700 26px Goldman');
 frame.id='sakura-frame';frame.append(fill);document.body.append(frame);
 fill.style.background=config.fill;
 // 横幅独立播放，保持原始比例，裁切窗口由外层控制。
 const video=document.createElement('video');
 video.muted=true;
 video.defaultMuted=true;
 video.volume=0.2;
 video.playsInline=true;
 video.loop=true;
 video.preload='none';
 video.poster='/sakura-intro/poster.jpg';
 video.src='/sakura-intro/banner.mp4?v=1080p60-audio';
 video.setAttribute('aria-hidden','true');
 video.style.cssText='display:block;width:100%;height:100%;object-fit:cover;object-position:center';
 // 1080p 画面上下各有 60px 黑边，居中裁切并保留安全余量。
 video.style.transform='scale('+config.cropZoom+')';
 fill.append(video);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 root.classList.add('sakura-intro');nav.inert=true;
 let fastAt;
 const start=(window.sakuraIntroStart??=performance.now()),wait=innerWidth<768?config.mobileWait:config.wait;
 let entering=!reduced.matches&&scrollY<2;
 let h,w,bh,top,x,length,raf,last,p,target,offset;
 // 角色顺序为左上、右上、左下、右下。素材来自各角色 Wiki 的 Petit chr 透明原图。
 const motion={delay:1000,stagger:100,duration:2000,period:.7,sway:[3200,3650,3900,3450],amplitude:4.5,tilt:[3.5,3,3.2,3.8]};
 const layer=document.createElement('div');
 layer.setAttribute('aria-hidden','true');
 layer.style.cssText='position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:14';
 document.body.append(layer);
 const actors=["/sakura-intro/hokko.png","/sakura-intro/marchan.png","/sakura-intro/curren.png","/sakura-intro/chiyono.png"].map((src,i)=>{
   const box=document.createElement('div'),fly=document.createElement('div'),img=new Image();
   img.alt='';img.src=src;
   box.style.cssText='position:absolute;aspect-ratio:1;pointer-events:none';
   fly.style.cssText='width:100%;height:100%';
   img.style.cssText='display:block;width:100%;height:100%;max-width:none;object-fit:contain;transform-origin:45% 55%;filter:drop-shadow(0 5px 4px #7038531c)';
   fly.append(img);box.append(fly);layer.append(box);
   const dir=i%2?1:-1,low=i>1;
   // 以透明图中角色的视觉中心为轴，倾角单位为度，略滞后于平移。
   const sway=Array.from({length:81},(_,j)=>{
     const phase=j*Math.PI/40;
     const dx=motion.amplitude*Math.sin(phase)*dir;
     const dy=-1.5*Math.sin(phase)**2;
     const tilt=motion.tilt[i]*dir*Math.sin(phase-.36);
     return {transform:'translate3d('+dx+'%,'+dy+'%,0) rotate('+tilt+'deg)'};
   });
   img.animate(sway,{duration:motion.sway[i],iterations:Infinity,delay:motion.delay+800+[0,2,3,1][i]*motion.stagger,fill:'both'});
   return {box,fly,dir,low};
 });
 function arrange(){
   const margin=(w-Math.min(w*.8,h*.5625))/2;
   const compact=margin<Math.min(175,h*.21);
   const gap=(h-Math.min(w*.8,h*.5625)*4/3)/2;
   actors.forEach(({box,fly,dir,low},i)=>{
     const size=compact?Math.min(w*.26,(gap-36)*.78):Math.min(low?225:180,h*(low?.235:.195),margin*.56);
     const cx=compact?w*(dir<0?.23:.77):dir<0?margin*(low?.63:.51):w-margin*(low?.46:.55);
     const cy=compact?(low?h-gap*.52:(gap-36)*.5):h*[.245,.285,.735,.76][i];
     box.style.width=size+'px';box.style.left=(cx-size*.45)+'px';box.style.top=(cy-size*.55)+'px';
     fly.getAnimations().forEach(a=>a.cancel());
     if(!entering||reduced.matches)return;
     const angle=Math.atan2(cy-h/2,cx-w/2);
     const frames=Array.from({length:121},(_,j)=>{
       const t=j/120,k=j===120?0:2**(-10*t)*Math.cos(2*Math.PI*t/motion.period);
       return {transform:'translate('+Math.cos(angle)*w*k+'px,'+Math.sin(angle)*h*k+'px)'};
     });
     fly.animate(frames,{duration:motion.duration,delay:motion.delay+[0,2,3,1][i]*motion.stagger-(performance.now()-start),fill:'both'});
   });
 }
 function moveActors(){
   const q=Math.min(1,p/.64),out=q*q*(3-2*q);
   layer.hidden=q>=1||reduced.matches;
   layer.style.opacity=1-out;
   if(layer.hidden)return;
   actors.forEach(({box,dir,low})=>{
     box.style.transform='translate('+dir*out*w*.32+'px,'+(low?1:-1)*out*h*.22+'px) scale('+(1-.22*out)+')';
   });
 }


 const sound=document.createElement('button');
 sound.id='sakura-audio';
 sound.type='button';
 sound.setAttribute('aria-label','横幅声音');
 sound.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h4l5-4v14l-5-4H3z"/><path class="silent" d="m16 10 5 5m0-5-5 5"/><path class="waves" d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>';
 const toggle=document.createElement('button');
 toggle.type='button';
 toggle.id='sakura-toggle';
 toggle.innerHTML='<svg aria-hidden="true" viewBox="0 0 64 64" fill="currentColor"><rect x="21" y="18" width="8" height="28" rx="2"/><rect x="35" y="18" width="8" height="28" rx="2"/></svg>';
 frame.append(toggle,sound);
 function soundState(){
   sound.setAttribute('aria-pressed',String(!video.muted));
   sound.title=video.muted?'开启声音':'静音';
 }
 video.addEventListener('volumechange',soundState);
 soundState();
 let manualPause=false;
 function playbackState(){
   toggle.toggleAttribute('data-paused',manualPause);
   toggle.setAttribute('aria-label',video.paused?'继续播放视频':'暂停视频');
 }
 video.addEventListener('play',playbackState);
 video.addEventListener('pause',playbackState);
 playbackState();
 toggle.onclick=()=>{
   allowMotion=true;
   manualPause=!video.paused;
   if(manualPause){
     active=false;
     clearTimeout(timer);
     video.pause();
   }else{
     active=false;
     syncVideo();
   }
   playbackState();
 };
 let visible=false,allowMotion=false,active=false;
 let ctx,gain,timer,level=1;
 const fadeOut=600,fadeIn=420;
 // 用音频时钟完成淡出，后台标签页无需依赖动画帧。
 function connectAudio(){
   if(!ctx && window.AudioContext){
     try{
       ctx=new AudioContext();
       gain=ctx.createGain();
       gain.connect(ctx.destination);
       ctx.createMediaElementSource(video).connect(gain);
     }catch{ctx?.close();ctx=gain=null}
   }
   ctx?.resume().catch(()=>{});
 }
 function ramp(to,ms){
   clearTimeout(timer);
   if(gain){
     const now=ctx.currentTime,param=gain.gain;
     const start=param.value;
     param.cancelScheduledValues(now);
     param.setValueAtTime(start,now);
     if(ms)param.linearRampToValueAtTime(to,now+ms/1000);
     else param.setValueAtTime(to,now);
     timer=setTimeout(()=>{
       if(!active && to===0){
         param.cancelScheduledValues(ctx.currentTime);
         param.setValueAtTime(0,ctx.currentTime);
         video.pause();
       }
     },ms);
   }else{
     const start=performance.now(),from=level;
     function tick(){
       const t=ms?Math.min(1,(performance.now()-start)/ms):1;
       level=from+(to-from)*t;
       video.volume=.2*level;
       if(t<1)timer=setTimeout(tick,20);
       else if(!active && to===0)video.pause();
     }
     tick();
   }
 }
 function syncVideo(){
   const next=!manualPause&&visible&&!document.hidden&&frame.isConnected&&(!reduced.matches||allowMotion);
   if(active===next)return;
   active=next;
   if(!active){
     if(video.muted||video.paused){clearTimeout(timer);video.pause()}
     else ramp(0,fadeOut);
     return;
   }
   ramp(1,video.muted?0:fadeIn);
   video.play().catch(e=>{
     if(active&&e.name==='NotAllowedError'&&!video.muted){
       video.muted=true;soundState();video.play().catch(()=>{});
     }
   });
 }
 sound.onclick=()=>{
   allowMotion=true;
   if(video.muted)connectAudio();
   video.muted=!video.muted;
   soundState();syncVideo();
   if(active&&video.paused)video.play().catch(()=>{});
 };
 document.addEventListener('visibilitychange',syncVideo);
 function paint(){
 moveActors();
 const now=performance.now(),elapsed=now-start+(fastAt?(now-fastAt)*5:0);
 const t=entering?Math.min(1,Math.max(0,(elapsed-wait)/config.intro)):1;
 // 透明度与原入场时间轴同步，提前滚动时一同加速。
 const fade=entering?Math.max(0,Math.min(1,(elapsed-config.fadeStart)/config.fadeDuration)):1;
 frame.style.opacity=fade*fade*(3-2*fade);
 const reveal=t<.5?16*t**5:1-16*(1-t)**5;
 const u=entering?Math.min(1,Math.max(0,(elapsed-config.logoWait)/config.logoTime)):1;
 word.style.opacity=u*u*(3-2*u)*Math.min(1,Math.max(0,(.98-p)/.22));
 entering=t<1||u<1;
 const a=Math.min(w*.8,h*.5625),b=a*4/3;
 const size=Math.min(26,(h-b)*.125,w*.048);
 const edge=(h-b)/2*(1-p)+top*p;
 word.style.top=(edge-size/2-Math.min(16,edge*.18))+'px';
 word.style.fontSize=size+'px';
 const sides=(w-a)/2*(1-p)+x*p;
 const edges=[(h-b)/2*(1-p)+top*p,sides,(h-b)/2*(1-p)+(h-top-bh)*p,sides];
 frame.style.clipPath='inset('+edges.map((v,i)=>v*reveal+(i%2?w:h)*.5*(1-reveal)).join('px ')+'px round '+16*p+'px)';
 frame.style.transform='translateY('+(-offset)+'px)';
 fill.style.transform='translateY('+((top+bh/2-h/2)*p*.5)+'px) scale('+((1.3-.3*reveal)*(Math.max(a/w,b/h,config.zoom[0]+(config.zoom[1]-config.zoom[0])*p)))+')';

 // 按钮独立于视频放大层，位置跟随实际遮罩。导航覆盖的部分不计入可见区域。
 const right=w/2+(edges[1]-w/2)*reveal;
 const bottom=h/2+(edges[2]-h/2)*reveal;
 const inset=w<600?10:16;
 sound.style.transform='translate('+(-right-inset)+'px,'+(-bottom-inset)+'px)';
 const covered=p===1?top-16:0;
 visible=fade>0&&reveal>.001&&h-bottom-offset>covered;
 toggle.style.inset=edges.map((v,i)=>((i%2?w:h)*.5*(1-reveal)+v*reveal)+'px').join(' ');
 toggle.inert=!visible;
 const available=visible&&reveal>.92&&h-bottom-offset-inset>covered+42;
 sound.style.opacity=available?'1':'0';
 sound.inert=!available;
 syncVideo();
 nav.inert=p!==1||entering;root.classList.toggle('ready-hero',!nav.inert);
 }
 function tick(t){
 p+=(target-p)*(1-Math.exp(-Math.max(1,t-last)/config.inertia));last=t;
 if(Math.abs(target-p)<.001||reduced.matches)p=target;
 paint();raf=!entering&&p===target?0:requestAnimationFrame(tick);
 }
 function update(){
 if(scrollY>2&&entering)fastAt??=performance.now();
 if(reduced.matches)entering=false;
 offset=Math.max(0,scrollY-length);
 target=scrollY>=length-.5?1:Math.max(0,scrollY/length);
 if(p==null||offset>h*.15)p=target;
 if(!raf){last=performance.now();raf=requestAnimationFrame(tick)}
 }
 function layout(){
 h=frame.clientHeight;w=frame.clientWidth;
 length=reduced.matches?0:Math.round(h*config.distance);
 x=Math.max(8,(w-bar.offsetWidth)/2);top=bar.offsetHeight+16;
 bh=Math.min(h*config.height,(w-2*x)*.66);
 root.style.setProperty('--intro-bottom',length+top+bh+16+'px');
 arrange();update();paint();
 }
 layout();
 const observer=new ResizeObserver(layout);observer.observe(bar);observer.observe(frame);
 addEventListener('scroll',update,{passive:true});reduced.addEventListener('change',layout);
 dispose=()=>{observer.disconnect();cancelAnimationFrame(raf);removeEventListener('scroll',update);reduced.removeEventListener('change',layout);layer.remove();document.removeEventListener('visibilitychange',syncVideo);active=false;clearTimeout(timer);ctx?.close();visible=false;video.pause();video.removeAttribute('src');video.load();word.remove();frame.remove();nav.inert=false;root.classList.remove('sakura-intro','ready-hero');root.style.removeProperty('--intro-bottom')};
}
mount();
window.stopSakuraIntro=()=>{listeners.abort();dispose?.();style.remove()};document.addEventListener('swup:contentReplaced',mount,options);
document.addEventListener('astro:page-load',mount,options);
window.addEventListener('popstate',()=>setTimeout(()=>{if(!listeners.signal.aborted)mount()},50),options);
if(window.navigation)navigation.addEventListener('currententrychange',()=>setTimeout(()=>{if(!listeners.signal.aborted)mount()},50),options);
})();
