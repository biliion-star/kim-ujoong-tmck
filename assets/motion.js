(() => {
  'use strict';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const root = document.documentElement;
  const header = document.querySelector('header');
  const bridge = document.querySelector('.motion-bridge');
  const hero = document.querySelector('.career-hero');
  const title = document.querySelector('.career-title');
  const topButton = document.querySelector('.back-top');
  const clamp = (n,a=0,b=1) => Math.min(b,Math.max(a,n));
  const between = (p,a,b) => clamp((p-a)/(b-a));
  const smooth = n => n*n*(3-2*n);
  const reveals = [...document.querySelectorAll('.section-display,.section-head h2,.section-head .index,.section>.sub,.fact,.evidence,.body-copy,.step,.role,.video-case,.gallery article,.wide-image,.plan-row,.profile,.contact .wrap,.process-experience')];
  reveals.forEach(el=>{el.setAttribute('data-reveal','');});
  document.querySelectorAll('.facts,.gallery,.steps,.plan').forEach(group=>[...group.children].forEach((el,i)=>el.style.setProperty('--reveal-delay',`${Math.min(i,3)*.11}s`)));
  const visibility = new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-visible');visibility.unobserve(e.target);}}),{threshold:.1,rootMargin:'0px 0px -25px 0px'});
  reveals.forEach(el=>visibility.observe(el));
  const images = [...document.querySelectorAll('.evidence button,.wide-image')];
  images.forEach(el=>el.classList.add('image-reveal'));
  let ticking=false;
  function update(){
    ticking=false;
    const vh=innerHeight,y=scrollY;
    root.style.setProperty("--viewport-width",`${document.documentElement.clientWidth}px`);
    header.classList.toggle('compact',y>100);header.classList.toggle('intro-header',y<hero.offsetHeight-80);
    topButton.classList.toggle('visible',y>vh*.8);
    root.style.setProperty('--reading-progress',clamp(y/Math.max(1,document.documentElement.scrollHeight-vh)).toFixed(4));
    if(!reduce.matches){
      const hp=clamp(y/Math.max(1,hero.offsetHeight));
      title.style.transform=`translate3d(0,${hp*65}px,0) scale(${1-hp*.08})`;
      title.style.opacity=String(1-hp*.7);
      hero.style.setProperty('--star-turn',`${hp*145}deg`);
      const r=bridge.getBoundingClientRect();
      const progress=clamp(-r.top/Math.max(1,r.height-vh));
      const expansion=smooth(between(progress,0,.5));
      const mobile=innerWidth<=680;
      bridge.style.setProperty('--frame-width',`${(mobile?88:84)+(mobile?12:16)*expansion}%`);
      bridge.style.setProperty('--frame-height',`${(mobile?70:76)+(mobile?30:24)*expansion}svh`);
      bridge.style.setProperty('--frame-radius',`${(mobile?18:28)*(1-expansion)}svh`);
      bridge.style.setProperty('--media-scale',String(1.14-.14*expansion+.035*between(progress,.6,1)));
      bridge.style.setProperty('--film-dim',String(.06+.57*between(progress,.24,.68)));
      bridge.style.setProperty('--copy-opacity',String(between(progress,.43,.64)));
      bridge.style.setProperty('--copy-y',`${(1-smooth(between(progress,.4,.82)))*145}px`);
      bridge.style.setProperty('--caption-opacity',String(1-.5*between(progress,.3,.7)));
      images.forEach(el=>{const ir=el.getBoundingClientRect();if(ir.bottom>0&&ir.top<vh){const q=clamp((vh-ir.top)/(vh+ir.height));el.style.setProperty('--image-zoom',String(1.12-.12*smooth(q)));}});
    } else {title.style.transform='none';title.style.opacity='1';}
  }
  function schedule(){if(!ticking){ticking=true;requestAnimationFrame(update);}}
  addEventListener('scroll',schedule,{passive:true});
  addEventListener('resize',schedule,{passive:true});
  addEventListener('pageshow',schedule);
  reduce.addEventListener('change',schedule);
  topButton.addEventListener('click',()=>window.scrollTo({top:0,behavior:reduce.matches?'instant':'smooth'}));
  const bgVideo=document.querySelector('.bridge-video');
  new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting&&!reduce.matches&&document.visibilityState==='visible'){bgVideo.play().catch(()=>{});}else{bgVideo.pause();}}),{threshold:.05}).observe(bridge);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)bgVideo.pause();});
  reduce.addEventListener('change',()=>{if(reduce.matches)bgVideo.pause();});
  // Every metric keeps its final, original value for assistive technologies.
  const metrics=[...document.querySelectorAll('.facts .fact strong')];
  const values=[{to:10,dec:0,suffix:'만+'},{to:168.4,dec:1,suffix:'만'},{to:11.9,dec:1,suffix:'%'},{to:258,seconds:true}];
  const counterObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(!e.isIntersecting)return;counterObserver.unobserve(e.target);const idx=metrics.indexOf(e.target),data=values[idx],final=e.target.textContent;e.target.setAttribute('aria-label',final);if(reduce.matches||!data)return;let start;function tick(now){if(reduce.matches){e.target.textContent=final;return;}if(!start)start=now;const p=clamp((now-start)/1150),v=data.to*(1-Math.pow(1-p,3));e.target.textContent=data.seconds?`${Math.floor(v/60)}분 ${Math.round(v%60)}초`:v.toFixed(data.dec)+data.suffix;if(p<1)requestAnimationFrame(tick);else e.target.textContent=final;}requestAnimationFrame(tick);}),{threshold:.65});
  metrics.forEach(el=>counterObserver.observe(el));
  const steps=[...document.querySelectorAll('[data-process]')];
  const processData=[
    {image:'assets/ref-youtube-studio-dashboard-thumbnail-hidden.webp',alt:'개인 유튜브 채널 구독자 수 캡처',tag:'OWNED CHANNEL',title:'관심을 이해하는 데서 시작했습니다.',caption:'주요 시청층과 채널의 주제를 바탕으로, 궁금해할 질문을 찾았습니다.'},
    {image:'assets/ref-f1386ccb7f0eed5bafeb.webp',alt:'개인 유튜브 대표 영상의 분석 화면',tag:'STORY & CONTENT',title:'흩어진 정보를 하나의 이야기로.',caption:'자료를 연결하고 이해할 순서로 구성했습니다. 이미지는 기획·제작한 대표 영상의 분석 화면입니다.'},
    {image:'assets/ref-f1386ccb7f0eed5bafeb.webp',alt:'대표 영상 조회수 168.4만 회 분석 화면',tag:'RESPONSE & NEXT STEP',title:'클릭 이후의 몰입까지 확인했습니다.',caption:'특정 대표 영상: 조회수 168.4만 회 · 노출 클릭률 11.9% · 평균 시청 지속시간 4분 18초.'}
  ];
  const processImage=document.querySelector('.process-image img');let switchTimer;
  steps.forEach(el=>el.addEventListener('toggle',()=>{if(!el.open)return;steps.forEach(other=>{if(other!==el)other.open=false;});const d=processData[Number(el.dataset.process)];document.querySelector('#process-kicker').textContent=d.tag;document.querySelector('#process-visual-title').textContent=d.title;document.querySelector('#process-visual-caption').textContent=d.caption;clearTimeout(switchTimer);processImage.classList.add('switching');switchTimer=setTimeout(()=>{processImage.src=d.image;processImage.alt=d.alt;processImage.classList.remove('switching');},reduce.matches?0:150);}));
  root.classList.add('motion-ready');
  // Anchor navigation bypasses the pinned introductory scene.
  update();
})();
