const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  for (const [w,h] of [[1024,768],[1280,800],[1440,900],[1920,1080],[820,1180],[390,844]]) {
    const p = await b.newPage({ viewport: { width: w, height: h } });
    await p.goto('file://' + require('path').resolve(__dirname,'..','index.html') + ''); await p.waitForTimeout(300);
    const res = await p.evaluate(() => {
      const anims = document.getAnimations().filter(a=>a.animationName==='pup'||a.animationName==='pdown');
      const box = document.querySelector('#plates').getBoundingClientRect();
      const cols=[...document.querySelectorAll('.p-col')];
      let bad=0,n=0,ex=null;
      for (let t=0;t<60000;t+=100){
        anims.forEach(a=>{a.pause();a.currentTime=t;});
        const vis=cols.map(c=>{const s=new Set();c.querySelectorAll('img').forEach(i=>{const r=i.getBoundingClientRect();const lo=Math.max(r.top,box.top),hi=Math.min(r.bottom,box.bottom);if(hi-lo>0.08*r.height)s.add(i.getAttribute('src'));});return s;});
        n++; const d=[...vis[0]].filter(x=>vis[1].has(x)); if(d.length){bad++;ex=ex||[t,d];}
      }
      return {bad,n,ex,h:box.height,w:box.width};
    });
    console.log(w,h,JSON.stringify(res));
    await p.close();
  }
  await b.close();
})();
