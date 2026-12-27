const $=s=>document.querySelector(s),cv=$('canvas'),ctx=cv.getContext('2d'),tag=$('#tag'),panel=$('section'),input=$('input')
const icons={search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6',share:'M11 13l6-6M14 4h6v6M10 6H5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-5',repo:'M5 18V5q0-2 2-2h12v18H7a2 2 0 0 1 0-5h12M9 7v5',commit:'M1 12h6m10 0h6M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0',star:'M12 2l3 6.6 7 1-5 5 1 7-6-3.5-6 3.5 1-7-5-5 7-1Z',people:'M14 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M2 21q0-6 8-6t8 6M17 4q6 4 0 8m2 4q3 1 3 5',help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 5 2q-2 1-2 3m0 3v.1',moon:'M21 14A9 9 0 0 1 10 3 9 9 0 1 0 21 14Z',rotate:'M18 5l3 4-5 1M21 9C16 2 2 6 2 12q0 5 10 6t10-5',plus:'M5 12h14M12 5v14',minus:'M5 12h14',focus:'M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',close:'M6 6l12 12M18 6L6 18',sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',pause:'M9 5v14m6-14v14'}
const icon=n=>'<svg viewBox="0 0 24 24"><path d="'+icons[n]+'"/></svg>'
document.querySelectorAll('[data-i]').forEach(el=>el.insertAdjacentHTML('afterbegin',icon(el.dataset.i)))
const palette={TypeScript:'#3784ff',JavaScript:'#ffca35',Python:'#41d4aa',Rust:'#ff7957',Go:'#32cbef',CSS:'#a176ff',Ruby:'#e44c70',Java:'#ec8843',HTML:'#ff6036','C++':'#e46dac',C:'#7288a9',Swift:'#fd6751'}
let seed=12
function rnd(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
const names='nova-core prism-ui orbit atlas-api flux studio pixel-kit echo cli stream forge canvas devtools terminal vector prism-docs lattice stacks pulse gateway sketch signal proxy nebula notes config web-client spark toolkit mail room engine auth cloud build archive lab mono motion zenith dotfiles components dashboard radar weather kit fonts parser forms metrics utils cache timer map planner testbed playground'.split(' ')
const demo=names.map((name,i)=>({name,language:Object.keys(palette)[[0,5,4,1,0,2,3,5,0,1,4,2,3][i%13]],commits:Math.round(4100*Math.exp(-i*.106)+rnd()*26),stars:Math.round(2350*Math.exp(-i*.12)*(.3+rnd())),people:1+Math.floor(24*rnd()/(1+i*.3)),dead:[29,42,48].includes(i)}))
let repos,user='',angle=.44,zoom=1,night=true,spin=false,selected,hover,dirty=true,W,H,S,A,B,X,Y,tilt=.40,hits=[],walkers=[],positions=[],pitch=.43
const col=r=>r.dead?'#91999c':palette[r.language]||['#568aec','#ef73ad','#9d85ee','#51cc8c','#eb8356'][r.language.length%5]
let n=6,shades=new Map(),D,skyline,roads=[],mobile
const clamp=(a,b,c)=>Math.max(b,Math.min(c,a))
function layout(){
 positions=[];seed=373
 for(let i=-11;i<=11;i++)for(let j=-11;j<=11;j++){
 let d=Math.hypot(i,j)
 positions.push({x:i*2.88,y:j*2.88,i,j,score:d+(d?rnd()*.94:0),k:rnd(),m:rnd()})
 }
 positions.sort((a,b)=>a.score-b.score)
 positions.forEach((o,id)=>{
 o.id=id;o.r=repos[id]
 let r=o.r,ratio=r?(r.commits||0)/Math.max(1,repos[0].commits):0
 o.h=r?.78+Math.sqrt(ratio)*(id?5.27:7.38):.34+o.m**2*1.48
 o.w=id?1.03+o.k*.66:1.82
 })
 shades.clear();return 6
}
function point(x,y,z=0){
 let depth=x*B+y*A,f=1/(1-depth/D)
 return [X+S*(x*A-y*B)*f,Y+S*(depth*tilt-z)*f]
}
function poly(color,...p){ctx.fillStyle=color;ctx.beginPath();for(let v of p)ctx.lineTo(...v);ctx.closePath();ctx.fill()}
function line(p,q,c,w=1){ctx.beginPath();ctx.moveTo(...p);ctx.lineTo(...q);ctx.strokeStyle=c;ctx.lineWidth=w;ctx.stroke()}
const lights=new Map()
function glow(p,r,c){
 if(!lights.has(c)){
 let sprite=document.createElement('canvas');sprite.width=sprite.height=64
 let ctx=sprite.getContext('2d'),p=[32,32],r=32

 let [x,y]=p,g=ctx.createRadialGradient(x,y,0,x,y,r)
 g.addColorStop(0,c+'db');g.addColorStop(.14,c+'61');g.addColorStop(1,c+'00')
 ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2)
 lights.set(c,sprite)
 }
 ctx.drawImage(lights.get(c),p[0]-r,p[1]-r,r*2,r*2)
}
function texture(o,side){
 let {id,h,w,r}=o,key=r?id*2+side:200+(id%16)*2+side
 if(shades.has(key))return shades.get(key)
 let c=document.createElement('canvas'),g=c.getContext('2d'),tint=r?col(r):'#5584b3'
 let rows=r?Math.ceil(h*8):14,cols=r?Math.ceil(w*10):12
 let a=c.width=cols*9,b=c.height=rows*11
 seed=9357+key*751
 let grad=g.createLinearGradient(0,0,0,b)
 grad.addColorStop(0,night?(side?'#20334c':'#152138'):(side?'#758ba4':'#354964'))
 grad.addColorStop(.64,night?'#0a1425':'#344a61')
 grad.addColorStop(1,night?'#040814':'#14273a')
 g.fillStyle=grad;g.fillRect(0,0,a,b)
 g.fillStyle=tint+(r?(side?'34':'19'):'10');g.fillRect(0,0,a,b)
 let prob=r?r.dead?0:.035+Math.min(.65,Math.log10(1+r.stars)*.135):.15
 let colors=['#ffcb83','#ffe6be','#ffb06b','#fff6db','#cee5ff','#a7cbff','#80abdd']
 let style=id%5
 for(let i=0;i<rows;i++){
 let p=prob*(rnd()<.29?.16:1.12),color=colors[Math.floor(rnd()*7)]
 g.fillStyle='#020710ab';g.fillRect(0,i*11,a,style===1?4:2)
 g.fillStyle='#d7f3ff24';g.fillRect(0,i*11+2,a,1)
 for(let j=0;j<cols;j++){
 let x=j*9,y=i*11+3
 let lit=rnd()<p
 g.globalAlpha=lit?(.29+rnd()*.71)*(night?1:.65):rnd()*.18
 g.fillStyle=lit?(rnd()<.78?color:colors[Math.floor(rnd()*7)]):'#6fa4cc'
 g.fillRect(x+1,y,style===2?5:8,style===1?5:7)
 if(lit){g.fillStyle='#1c263b';g.fillRect(x+2,y+4+rnd()*2,3,2)}
 }
 }
 g.globalAlpha=1
 for(let i=0;i<cols;i++){
 g.fillStyle='#02060eaa';g.fillRect(i*9,0,style===4?3:1,b)
 if(i%(style===2?2:5)===0){g.fillStyle=side?'#acc9e654':'#10182dba';g.fillRect(i*9,0,2,b)}
 }
 if(r&&!r.dead){
 g.fillStyle=tint+'b0';g.fillRect(0,0,a,4)
 if([0,2,3].includes(style))for(let j=0;j<=cols;j+=style===0?5:cols)g.fillRect(Math.min(j*9,a-2),0,2,b)
 if(style===1||style===4)for(let y=5;y<b;y+=119)g.fillRect(0,y,a,2)
 }
 shades.set(key,c);return c
}
function tower(o){
 let {x,y,r,h,w,id}=o,depth=x*B+y*A
 let f=1/(1-depth/D),size=S*f,tint=r?col(r):'#5e83a1'
 let haze=clamp(-depth*.022,0,.78),pts=[]
 let ax=Math.sign(B*D-x)||1,ay=Math.sign(A*D-y)||1
 function level(z,ht,a,b,roof=false){
 let corners=[[a,b],[-a,b],[-a,-b],[a,-b]].map(([u,v])=>[x+u*ax*.5,y+v*ay*.5])
 let bot=corners.map(p=>point(...p,z)),top=corners.map(p=>point(...p,z+ht))
 if(r)pts.push(...bot,...top)
 for(let side of [0,1]){
 let i=side?1:3,P=top[0],Q=top[i],R=bot[0],T=bot[i]
 if(roof){poly(side?'#26374b':'#0c182a',P,Q,T,R);continue}
 let img=texture(o,side),hh=Math.min(img.height,Math.max(4,Math.round(img.height*ht/h)))
 let dx=Q[0]-P[0],dy=Q[1]-P[1],dh=R[1]-P[1],dh2=T[1]-Q[1]
 let slices=r?Math.max(1,Math.ceil(Math.abs(dh2-dh)/3)):1
 for(let j=0;j<slices;j++){
 let k=j/slices,q=1/slices
 ctx.save()
 ctx.transform((dx*q+Math.sign(dx)*.48)/img.width,dy*q/img.width,0,(dh+(dh2-dh)*(k+q*.5)+.6)/hh,P[0]+dx*k,P[1]+dy*k)
 ctx.drawImage(img,k*img.width,0,img.width*q,hh,0,0,img.width,hh)
 ctx.restore()
 }
 if(haze)poly('rgba('+(night?'64,93,144,':'162,179,201,')+haze+')',P,Q,T,R)
 if(r&&!r.dead){
 line(P,Q,tint,1.15)
 if(id%3===0||id===1){line(Q,T,tint+'ce',1.25);line(Q,T,tint+'27',6)}
 }
 }
 poly(night?'#1d2b41':'#627389',...top)
 if(!roof){
 for(let i=0;i<4;i++)line(top[i],top[(i+1)%4],r&&!r.dead?tint:'#344760',r?1.3:.6)
 if(r&&!r.dead){glow(top[0],size*.28,tint);glow(top[1],size*.19,tint)}
 }
 }
 let b=w*(.76+o.m*.39),z=h
 if(r&&h>3.5&&id%3===0){
 level(0,h*.71,w,b);level(h*.71,h*.21,w*.79,b*.79);level(h*.92,h*.08,w*.56,b*.56);w*=.56;b*=.56
 }else level(0,h,w,b)
 if(r||size>39){
 level(z,.10,w*.56,b*.54,true);level(z+.1,.07,w*.31,b*.38,true);z+=.17
 for(let j=0;j<4;j++){
 let u=x+w*(.33-j*.21),v=y+.36*b
 line(point(u,v,h),point(u,v,h+.07),'#0a1425',Math.max(1,size*.075))
 }
 }
 if(r&&(id===0||h>3&&id%2)){
 let height=id===0?1.04:.42
 line(point(x,y,z),point(x,y,z+height),'#9bacc6',1.3)
 line(point(x,y,z),point(x,y,z+height*.61),tint,2.4)
 z+=height;glow(point(x,y,z),7,'#ff4c4c')
 }
 if(!r)return
 let path=new Path2D()
 pts.sort((a,b)=>a[0]-b[0])
 function half(arr){let q=[];for(let p of arr){while(q.length>1){let a=q.at(-2),b=q.at(-1);if((b[0]-a[0])*(p[1]-a[1])>(b[1]-a[1])*(p[0]-a[0]))break;q.pop()}q.push(p)}return q}
 for(let p of [...half(pts),...half(pts.reverse())])path.lineTo(...p)
 path.closePath();hits.unshift({r,path,top:point(x,y,z)})
}
let backdrop
function sky(){
 if(backdrop&&backdrop.width===cv.width&&backdrop.height===cv.height&&backdrop.night===night){ctx.drawImage(backdrop,0,0,W,H);return}
 backdrop=document.createElement("canvas");backdrop.width=cv.width;backdrop.height=cv.height;backdrop.night=night

 seed=585
 let g=ctx.createLinearGradient(0,0,0,H*.62)
 let colors=night?['#040c1c','#142a50','#495781','#bc7872','#455579','#12274b','#091525']:['#284668','#8db8df','#cddbeb','#ffcb96','#afbbd6','#576987','#253953']
 ;[0,.23,.39,.48,.54,.76,1].forEach((v,i)=>g.addColorStop(v,colors[i]))
 ctx.fillStyle=g;ctx.fillRect(0,0,W,H)
 for(let j=0;j<360;j++){
 ctx.fillStyle='rgba(255,219,223,'+rnd()*.029+')'
 ctx.fillRect(rnd()*W,H*(.13+rnd()*.19),rnd()*W*.27,rnd()*H*.003)
 }
 for(let i=0;i<5;i++){
 let y=H*(.31+i*.053)
 for(let x=-20;x<W;){
 let w=(3+rnd()*13)*(1+i*.65),h=(.012+rnd()**3*.07)*H*(1+i*.19)
 ctx.fillStyle=night?['#615f79','#414963','#283854','#172849','#10213d'][i]:['#adb0be','#899ab2','#71859c','#506580','#384760'][i]
 ctx.fillRect(x,y-h,w,H)
 if(h>H*.054&&rnd()<.6){
 ctx.fillRect(x+w*.15,y-h*.12-h,w*.7,h*.13)
 if(rnd()<.5)ctx.fillRect(x+w*.53,y-h*1.27,.75,h*.2)
 }
 if(rnd()<.4)ctx.fillRect(x+w*.3,y-h-5,w*.52,6)
 for(let v=0;v<h;v+=3)for(let u=1;u<w;u+=3)if(rnd()<.23){ctx.fillStyle=rnd()<.5?'#ffcb8b85':'#dbeaff66';ctx.fillRect(x+u,y-v,1.5,1)}
 x+=w*(.72+rnd()*.52)
 }
 }
 backdrop.getContext("2d").drawImage(cv,0,0)
}
function render(){
 dirty=false;hits=[];walkers=[];mobile=W<=850
 A=Math.cos(angle);B=Math.sin(angle);tilt=pitch
 S=Math.min(W/(mobile?9:21),H/(mobile?19:15.7),(H-148)/12.65)*zoom
 X=W*(mobile?.51:.554);Y=H*(mobile?.79:.77)
 D=Math.max(25,Math.min(42,H/S*1.52))
 sky()
 let ground=ctx.createLinearGradient(0,H*.31,0,H*.76)
 ground.addColorStop(0,'#15254000');ground.addColorStop(.43,night?'#101d35':'#415067');ground.addColorStop(1,night?'#060e1f':'#2b3546')
 ctx.fillStyle=ground;ctx.fillRect(0,H*.31,W,H)
 seed=135
 let ordered=positions.map(o=>({...o,d:o.x*B+o.y*A})).filter(o=>o.d<D*.7&&o.d<20).sort((a,b)=>a.d-b.d)
 for(let o of ordered){
 seed=513+o.id*463;let {x,y,d}=o,[u,v]=point(x,y),size=S/(1-d/D)
 if(u<-size*2||u>W+size*2||v>H+size*1.5||v<H*.37)continue
 let rect=(a,b,c,e)=>[point(x+a,y+b),point(x+c,y+b),point(x+c,y+e),point(x+a,y+e)]
 poly(night?'#121d2a':'#505968',...rect(-1.15,-1.15,1.15,1.15))
 poly(night?'#081221':'#354359',...rect(-1.07,-1.07,1.07,1.07))
 for(let k=0;k<2;k++){
 let p=(t,a)=>k?point(x+t,y+a):point(x+a,y+t)
 for(let a of [1.19,1.68])line(p(-1.17,a),p(1.17,a),'#fa965b87',1.1)
 for(let j=0;j<12;j+=size<38?3:1){
 let t=j*.19-1.05
 line(p(t,1.44),p(t+.1,1.44),'#ffdb9a8c',.8)
 for(let a of [1.32,1.56]){
 if(rnd()<.44)continue
 let c=a<1.43?'#ff7840':'#ffd592'
 line(p(t,a),p(t+.115,a),c,size*.031);glow(p(t,a),size*.117,c)
 }
 }
 for(let t of [-1,0,1]){let l=p(t,1.13);glow(l,size*.38,'#ff9338');glow(l,size*.08,'#fffabf')}
 }
 }
 for(let o of ordered){
 seed=305+o.id;let [u,v]=point(o.x,o.y,o.h),size=S/(1-o.d/D)
 if(u<-size*3||u>W+size*3||v>H+size*1.6)continue
 tower(o)
 }
 seed=351
 for(let i=0;i<Math.min(140,total('people'));i++)walkers.push([(Math.floor(rnd()*6)-2.5)*2.88,rnd()*17.28,rnd()>.5?1:-1])
 label()
}
let overlay=document.createElement('canvas'),fg=overlay.getContext('2d')
cv.after(overlay);overlay.style.pointerEvents='none'
function resize(){
 W=innerWidth;H=innerHeight;let d=Math.min(2,devicePixelRatio)
 for(let c of [cv,overlay]){c.width=W*d;c.height=H*d;c.style.width=W+'px';c.style.height=H+'px';c.getContext('2d').scale(d,d)}
 dirty=true
}
onresize=resize;resize()
function label(){
 let hit=hits.find(h=>h.r===(hover||selected||repos[0]))
 tag.hidden=!hit||spin
 if(!hit)return
 tag.style.setProperty('--tint',col(hit.r));tag.textContent=hit.r.name.slice(0,32);tag.style.left=hit.top[0]+'px';tag.style.top=(hit.top[1]-25)+'px'
 tag.hidden ||= hit.top[1]<(mobile?155:143)||hit.top[0]<40||hit.top[0]>W-40
}
let last=0
function tick(t){
 if(spin&&t-last>32){angle+=.00010*Math.min(t-last,80);dirty=true}
 if(dirty||t-last>52){
 last=t;if(dirty)render()
 fg.clearRect(0,0,W,H)
 let L=17.28
 walkers.forEach(([d,o,s],i)=>{
 let v=((t*.00027+o)%L-L/2)*s,u=d+(n>1?s*.345:0),[x,y]=point(i%3?u:v,i%3?v:u,.04)
 let k=Math.max(1,S*.043)
 if(hits.some(h=>ctx.isPointInPath(h.path,x*cv.width/W,y*cv.height/H)))return
 fg.fillStyle=['#ff4940','#26305d','#ffae15','#1463ed'][i%4];fg.fillRect(x-k/2,y-2*k,k,2*k)
 fg.fillStyle='#693b2c';fg.fillRect(x-k*.57,y-k*2.9,k*1.14,k)
 })
 }
 requestAnimationFrame(tick)
}
const total=k=>repos.reduce((a,r)=>a+(r[k]||0),0)
function show(name,list){
 user=name;repos=list.sort((a,b)=>b.commits-a.commits||a.name.localeCompare(b.name));n=layout()
 $('h1').textContent='@'+(name||'devnova')
 let missing=list.filter(r=>r.commits==null||r.people==null).length
 $('#sub').textContent=name?(list.length===25?'Latest 25 public repos':'Public repos')+(missing?' · '+missing+' incomplete':''):'Demo city'
 $('#stats').innerHTML=['repo','commit','star','people'].map((key,i)=>icon(key)+'<b title="'+['Repositories','Commits','Stars','Contributors'][i]+'">'+[list.length,total('commits'),total('stars'),total('people')][i].toLocaleString('en-US')+(i&&list.some(r=>r[['','commits','stars','people'][i]]==null)?'+':'')+'</b><span>'+['Repositories','Commits','Stars','Contributors'][i]+'</span>').join('')
 let langs=[...new Set(list.map(r=>r.language))].sort((a,b)=>Object.keys(palette).indexOf(a)-Object.keys(palette).indexOf(b))
 $('#legend').replaceChildren(...langs.slice(0,6).map(language=>{let el=document.createElement('div');el.textContent=language;let dot=document.createElement('i');dot.style.background=col({language});el.prepend(dot);return el}))
 reset()
}
function openPanel(title,html){
 panel.hidden=false;$('article').innerHTML='<h2></h2>'+html;$('h2').textContent=title
}
function hide(){panel.hidden=true;selected=null;label()}
function inspect(r){
 selected=r;rotate(false)
 openPanel(r.name,'<div id="lang"></div><p>★ '+r.stars.toLocaleString()+' stars<br>'+(r.commits??'Unknown')+' commits<br>'+(r.people??'Unknown')+(r.people===1?' contributor':' contributors')+'</p>'+(user?'<a target="_blank" rel="noopener" href="https://github.com/'+user+'/'+encodeURIComponent(r.name)+'">View on GitHub</a>':'<small>Sample repository</small>'))
 $('#lang').textContent=r.language+' · '+(r.dead?'Abandoned':'Active')
 label()
}
function rotate(v){spin=v;$('#spin').innerHTML=icon(v?'pause':'rotate');hover=null;label()}
function reset(){zoom=1;angle=.44;pitch=.43;rotate(false);hide();dirty=true}
function scale(v){zoom=Math.max(.54,Math.min(3.5,zoom*v));dirty=true}
$('#close').onclick=hide;$('#reset').onclick=reset
$('#plus').onclick=()=>scale(1.17);$('#minus').onclick=()=>scale(1/1.17)
$('#spin').onclick=()=>rotate(!spin)
$('#mode').onclick=()=>{night=!night;document.body.classList.toggle('night',night);$('#mode').innerHTML=icon(night?'sun':'moon');shades.clear();dirty=true}
$('#help').onclick=()=>openPanel('City guide','<p>Drag to orbit and tilt. Scroll or pinch to zoom. Select a tower to inspect it.</p><p>Each highlighted tower is a repository. The surrounding buildings form the backdrop. Height follows default-branch commits. Color shows the main language. More stars light up more windows.</p><p>Pedestrians represent contributors, counted per repository and capped at 140 on screen. Archived repos and those untouched for a year turn gray.</p><small>Search loads up to 25 recently pushed public repos. Missing counts use minimum height or zero pedestrians. Search “demo” for sample data.</small>')
$('#share').onclick=()=>{
 openPanel('Share city','<p>Copy the link to this skyline. Visitors need access to the site.</p><input readonly id=link aria-label="City link"><button id=copy>Copy link</button>')
 let url=new URL(location.href);url.hash=new URLSearchParams({city:user||'demo',angle:angle.toFixed(3),zoom:zoom.toFixed(2),pitch:pitch.toFixed(2),night:+night})
 $('#link').value=url.href;$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(url.href);$('#copy').textContent='Copied!'}catch{$('#link').select();$('#copy').textContent=document.execCommand('copy')?'Copied!':'Select and copy link'}}
}
let fingers=new Map(),moved=false,dist=()=>Math.hypot(...['clientX','clientY'].map(k=>{let [a,b]=fingers.values();return a[k]-b[k]}))
const pick=e=>hits.find(h=>ctx.isPointInPath(h.path,e.clientX*cv.width/W,e.clientY*cv.height/H))?.r
cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);rotate(false);fingers.set(e.pointerId,e);moved=fingers.size>1}
cv.onpointermove=e=>{
 let old=fingers.get(e.pointerId)
 if(!old){if(!spin){hover=pick(e);cv.style.cursor=hover?'pointer':'grab';label()}return}
 if(fingers.size===2){let before=dist();fingers.set(e.pointerId,e);scale(dist()/Math.max(before,1));return}
 let dx=e.clientX-old.clientX,dy=e.clientY-old.clientY
 if(!moved&&Math.hypot(dx,dy)<4)return
 moved=true;angle+=dx*.007;pitch=Math.max(.22,Math.min(.8,pitch+dy*.003));fingers.set(e.pointerId,e);dirty=true
}
cv.onpointerup=e=>{fingers.delete(e.pointerId);if(!moved){let r=pick(e);if(r)inspect(r);else hide()}}
cv.onpointercancel=e=>fingers.delete(e.pointerId)
cv.onpointerleave=()=>{hover=null;label()}
cv.onwheel=e=>{e.preventDefault();scale(Math.exp(-e.deltaY*.001))}
onkeydown=e=>{if(e.key==='Escape'){hide();input.blur()}if(e.key==='/'&&document.activeElement!==input){e.preventDefault();input.focus()}}
let generation=0,timer
function notify(msg,t){clearTimeout(timer);$('#toast').hidden=!msg;$('#toast').textContent=msg;if(t)timer=setTimeout(()=>notify(''),t)}
async function load(name,view){
 let gen=++generation
 let cached
 try{cached=JSON.parse(sessionStorage.getItem('city:'+name))}catch{}
 try{
 let list=demo
 if(cached&&Date.now()-cached.time<600000)list=cached.list
 else if(name&&name!=='demo'){
 if(!/^[a-z\d-]{1,39}$/i.test(name))throw Error('Enter a valid GitHub username.')
 notify('Building @'+name+'…')
 let api=path=>fetch('https://api.github.com/'+path,{signal:AbortSignal.timeout(12000)})
 let res=await api('users/'+name+'/repos?per_page=25&sort=pushed&type=owner')
 if(!res.ok)throw Error(res.status===404?'GitHub user not found.':'GitHub is unavailable or rate limited. Try again later.')
 let data=await res.json()
 if(!data.length)throw Error('No public repositories found.')
 list=[];let done=0
 async function worker(){
 while(data.length&&generation===gen){
 let r=data.shift()
 async function count(k){
 try{let response=await api('repos/'+r.full_name+'/'+k+'?per_page=1')
 if([409,204].includes(response.status))return 0
 if(!response.ok)return null
 let last=response.headers.get('Link')?.match(/[?&]page=(\d+)>; rel="last"/)
 return last?+last[1]:(await response.json()).length}catch{return null}
 }
 let [commits,people]=await Promise.all([count('commits'),count('contributors')])
 list.push({name:r.name,stars:r.stargazers_count,commits,people,language:r.language||'Other',dead:r.archived||Date.now()-Date.parse(r.pushed_at)>31536e6})
 if(gen===generation)notify('Building @'+name+' · '+ ++done+' / '+size)
 }}
 const size=data.length
 await Promise.all(Array.from({length:4},worker))
 if(list.every(r=>r.commits!=null&&r.people!=null))try{sessionStorage.setItem('city:'+name,JSON.stringify({list,time:Date.now()}))}catch{}
 }else name=''
 if(gen!==generation)return
 notify('');show(name,list)
 if(view){
 let val=(key,f,min,max)=>view.has(key)&&Number.isFinite(+view.get(key))?Math.max(min,Math.min(max,+view.get(key))):f
 angle=val('angle',.44,-1e4,1e4);pitch=val('pitch',.43,.22,.8);zoom=val('zoom',1,.54,3.5)
 if((view.get('night')!=='0')!==night)$('#mode').click()
 }else history.replaceState(null,'','#city='+(name||'demo'))
 }catch(err){if(gen===generation)notify(err instanceof TypeError?'Could not reach GitHub. Try again later.':err.message,5000)}
}
$('form').onsubmit=e=>{e.preventDefault();input.blur();load(input.value.trim().replace(/^@/,''))}
function route(){let view=new URLSearchParams(location.hash.slice(1));load(view.get('city'),view)}
show('',demo);route();onhashchange=route;requestAnimationFrame(tick)