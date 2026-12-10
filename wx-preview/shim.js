// 仅用于在浏览器里预览/测试微信版，不会上传到微信。
(function(){
  const qs=new URLSearchParams(location.search);
  window.GameGlobal=window;
  if(qs.get('ad'))window.__SDT_AD_TEST__='test-unit';
  let cv=null;const h={start:[],move:[],end:[],cancel:[],hide:[],show:[],resize:[]};
  const dev=qs.get('device');
  const info=()=>{if(dev){const w=innerWidth,hh=innerHeight;return{windowWidth:w,windowHeight:hh,pixelRatio:devicePixelRatio||1,safeArea:{left:0,top:30,right:hh,bottom:w,width:hh,height:w-30}}}const w=innerWidth,hh=innerHeight,inset=+(qs.get('inset')||0);return{windowWidth:w,windowHeight:hh,pixelRatio:devicePixelRatio||1,safeArea:{left:inset,top:0,right:w-inset,bottom:hh-(+qs.get('bottom')||0),width:w-2*inset,height:hh}}};
  const act=new Map();const touch=(e,kind)=>{const t={identifier:e.pointerId,clientX:e.clientX,clientY:e.clientY};if(kind==='down'||kind==='move')act.set(e.pointerId,t);else act.delete(e.pointerId);return{touches:[...act.values()],changedTouches:[t]}};
  window.wx={
    getWindowInfo:info,getSystemInfoSync:info,
    getMenuButtonBoundingClientRect:()=>dev?{width:87,height:32,top:52,bottom:84,left:innerHeight-97,right:innerHeight-10}:({width:87,height:32,top:8,bottom:40,left:innerWidth-97,right:innerWidth-10}),
    createCanvas(){if(cv)return document.createElement('canvas');cv=document.createElement('canvas');cv.style.cssText='position:fixed;inset:0;width:100vw;height:100vh;touch-action:none';document.body.appendChild(cv);
      cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);h.start.forEach(f=>f(touch(e,'down')))});
      cv.addEventListener('pointermove',e=>{if(e.buttons||e.pointerType==='touch')h.move.forEach(f=>f(touch(e,'move')))});
      cv.addEventListener('pointerup',e=>h.end.forEach(f=>f(touch(e,'up'))));
      cv.addEventListener('pointercancel',e=>h.cancel.forEach(f=>f(touch(e,'up'))));return cv},
    onTouchStart:f=>h.start.push(f),onTouchMove:f=>h.move.push(f),onTouchEnd:f=>h.end.push(f),onTouchCancel:f=>h.cancel.push(f),
    onHide:f=>h.hide.push(f),onShow:f=>h.show.push(f),onWindowResize:f=>addEventListener('resize',()=>f(info())),
    getStorageSync:k=>localStorage.getItem(k)||'',setStorageSync:(k,v)=>localStorage.setItem(k,v),
    getPerformance:()=>dev?{now:()=>performance.now()*1000}:performance,
    createWebAudioContext:()=>new (window.AudioContext||window.webkitAudioContext)(),
    showToast:o=>{window.__lastToast=o.title;console.log('[toast]',o.title)},
    showShareMenu(){},onShareAppMessage(){},onShareTimeline(){},
    createRewardedVideoAd(){let close=[],err=[];return{onClose:f=>close.push(f),onError:f=>err.push(f),onLoad(){},load:()=>Promise.resolve(),
      show:()=>{window.__adShown=(window.__adShown||0)+1;setTimeout(()=>close.forEach(f=>f({isEnded:window.__adEnd!==false})),200);return Promise.resolve()}}}
  };
  addEventListener('DOMContentLoaded',()=>{if(qs.get('nocap'))return;const c=document.createElement('div');c.style.cssText='position:fixed;top:8px;right:10px;width:87px;height:32px;border-radius:16px;background:rgba(255,255,255,.6);border:1px solid rgba(0,0,0,.12);z-index:9;pointer-events:none;display:flex;align-items:center;justify-content:space-around;font:bold 14px sans-serif;color:#222';c.innerHTML='<span>···</span><span>◎</span>';document.body.appendChild(c)});
  window.__wxHide=()=>h.hide.forEach(f=>f());window.__wxShow=()=>h.show.forEach(f=>f());
  const cache={};window.require=function req(p){const name=p.replace(/^\.\//,'');if(cache[name])return cache[name].exports;const x=new XMLHttpRequest();x.open('GET','../wx/'+name,false);x.send();const m={exports:{}};cache[name]=m;new Function('module','exports','require',x.responseText+'\n//# sourceURL=wx/'+name)(m,m.exports,req);return m.exports};
})();
