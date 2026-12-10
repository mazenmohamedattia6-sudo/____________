/* ورد وطيور وبتلات */
(function(){var h=document.getElementById('h');for(var i=0;i<14;i++){var s=document.createElement('span');s.textContent='❤';s.style.left=(Math.random()*100)+'%';s.style.fontSize=(14+Math.random()*22)+'px';s.style.animationDuration=(9+Math.random()*10)+'s';s.style.animationDelay=(-Math.random()*14)+'s';h.appendChild(s)}})();
(function(){
var R=[[4,30,62,.3],[34,190,70,.7],[0,320,64,1],[30,460,60,1.3],[6,590,68,1.6],[28,720,62,1.9]];
var L=[[40,110,25],[8,260,-20],[44,400,30],[6,530,-25],[40,660,20]];
var s='<svg viewBox="0 0 100 800" preserveAspectRatio="xMinYMin slice" width="100%" height="100%"><path class="stem" pathLength="1" d="M18 0C70 110-10 230 48 350S6 600 42 800"/>';
L.forEach(function(l,i){s+='<use href="#leaf" class="bloom" style="--d:'+(.8+i*.35)+'s" x="'+l[0]+'" y="'+l[1]+'" width="36" height="18" transform="rotate('+l[2]+' '+(l[0]+18)+' '+(l[1]+9)+')"/>'});
R.forEach(function(r){s+='<use href="#rose" class="bloom" style="--d:'+r[3]+'s" x="'+r[0]+'" y="'+r[1]+'" width="'+r[2]+'" height="'+r[2]+'"/>'});
s+='</svg>';
['l','r'].forEach(function(c){var d=document.createElement('div');d.className='side '+c;d.innerHTML=s;document.body.appendChild(d)});
var cols=['#3b82a0','#e8913a','#7a5bd0','#d6336c','#2f9e8f'];
for(var i=0;i<5;i++){var b=document.createElement('div');b.className='bird';var w=40+Math.random()*30;
b.style.top=(6+i*15+Math.random()*6)+'%';b.style.animationDuration=(16+Math.random()*12)+'s';b.style.animationDelay=(-Math.random()*20)+'s';
if(i%2){b.style.animationDirection='reverse'}
var c=cols[i];
b.innerHTML='<svg viewBox="0 0 60 40" width="'+w+'" style="'+(i%2?'transform:scaleX(-1)':'')+'"><path d="M10 22L0 14L2 26Z" fill="'+c+'"/><ellipse cx="30" cy="23" rx="17" ry="8" fill="'+c+'"/><circle cx="48" cy="19" r="6" fill="'+c+'"/><path d="M54 18L60 20L54 22Z" fill="#f5a623"/><circle cx="50" cy="18" r="1.3" fill="#fff"/><path class="wing" d="M26 21Q16-4 40 2Q36 14 36 22Z" fill="'+c+'" stroke="#0003" stroke-width=".8"/></svg>';
document.body.appendChild(b)}
for(var j=0;j<10;j++){var p=document.createElement('span');p.className='petal';p.style.left=(Math.random()*100)+'%';p.style.animationDuration=(8+Math.random()*8)+'s';p.style.animationDelay=(2+Math.random()*10)+'s';document.body.appendChild(p)}
})();

/* مشغل الأغاني */
(function(){
var S=[
  {
    "t": "Heather — Conan Gray",
    "s": "audio/song1.mp3"
  },
  {
    "t": "أنا بخاف من الكوميتمنت — جدل",
    "s": "audio/song2.mp3"
  },
  {
    "t": "Young and Beautiful — Lana Del Rey",
    "s": "audio/song3.mp3"
  },
  {
    "t": "Mategy Nseb Kol Dah W Nemshy — Abyusif",
    "s": "audio/song4.mp3"
  }
],a=new Audio(),i=0,started=false,userPaused=false;
var $=function(x){return document.getElementById(x)};
var pp=$('pp'),pt=$('pt'),pr=$('pr'),tm=$('tm'),pls=$('pls');
function fmt(t){t=Math.floor(t||0);return Math.floor(t/60)+':'+('0'+t%60).slice(-2)}
function mark(){pt.textContent='🎵 '+S[i].t;[].forEach.call(pls.children,function(li,k){li.className=k===i?'on':''})}
function load(n,play){i=(n+S.length)%S.length;a.src=S[i].s;mark();if(play)go()}
function go(){var p=a.play();if(p&&p.catch)p.catch(function(){})}
S.forEach(function(s,k){var li=document.createElement('li');li.textContent=s.t;li.onclick=function(){started=true;load(k,true)};pls.appendChild(li)});
a.onplay=function(){started=true;pp.textContent='⏸';pp.className=''};
a.onpause=function(){pp.textContent='▶'};
a.onended=function(){load(i+1,true)};
a.ontimeupdate=function(){if(a.duration){pr.value=a.currentTime/a.duration*1000}tm.textContent=fmt(a.currentTime)};
pr.oninput=function(){if(a.duration){a.currentTime=pr.value/1000*a.duration}};
pp.onclick=function(e){e.stopPropagation();started=true;if(a.paused){userPaused=false;go()}else{userPaused=true;a.pause()}};
$('pn').onclick=function(e){e.stopPropagation();started=true;load(i+1,true)};
$('pv').onclick=function(e){e.stopPropagation();started=true;load(i-1,true)};
$('pb').onclick=function(e){e.stopPropagation();pls.hidden=!pls.hidden};
load(0,false);
function kick(e){if(started||userPaused)return;if(e&&e.target&&e.target.closest&&e.target.closest('#pl'))return;var p=a.play();if(p&&p.then){p.then(function(){started=true;off()}).catch(function(){})}}
var ev=['pointerdown','touchend','keydown','wheel','scroll','click'];
function off(){ev.forEach(function(n){window.removeEventListener(n,kick,true)})}
ev.forEach(function(n){window.addEventListener(n,kick,true)});
kick();
window.__player={chapter:function(n){if(n===i)return;load(n,started&&!userPaused)}};
})();

/* الخط الزمني + العدّاد الحي + الأغنية مع التمرير */
(function(){
var start=new Date(2026,3,25,0,0,0),DAY=864e5;
var fmtD=function(d){return d.toLocaleDateString('ar-EG-u-nu-latn',{day:'numeric',month:'long',year:'numeric'})};
var now=new Date();
var days=function(d){return Math.round((d-start)/DAY)};
var items=[
 [new Date(2026,3,25),'بداية حكايتنا','اليوم اللي كل حاجة بدأت فيه، وبقى أحلى تاريخ في حياتي.'],
 [new Date(2026,4,25),'أول شهر','شهر كامل وانتي في قلبي وفي كل تفكيري.'],
 [new Date(2026,5,25),'شهرين','الأيام معاكي كل يوم بتبقى أحلى من اللي قبله.'],
 [new Date(2026,6,25),'3 شهور','ربع سنة من الحب، وأنا لسه مش مصدق قد إيه أنا محظوظ.'],
 [new Date(start.getTime()+100*DAY),'100 يوم','مية يوم بحبك فيهم، ومية سبب إني أحبك أكتر.'],
 [new Date(2026,7,25),'4 شهور','كل يوم بيعدي بيأكدلي إنك اختياري الأحلى.'],
 [new Date(2026,8,25),'5 شهور','وجودك جنبي بيخلي الدنيا كلها أهدى وأجمل.'],
 [new Date(2026,9,25),'6 شهور','نص سنة من الحب، ولسه الحكاية في أولها.'],
 [new Date(start.getTime()+200*DAY),'200 يوم','مئتين يوم من الضحك والحب، وأنا عايز مئات تانية معاكي.'],
 [new Date(2026,10,25),'7 شهور','بحلم بالحياة اللي جاية معاكي، ببيتنا وعيالنا.'],
 [new Date(2026,11,3),'3 ديسمبر','222 يوم من الحب والحكاية الحلوة.'],
 [now,'النهارده','ولسه الحكاية مكملة، وأنا بحبك أكتر من أي وقت. ❤️']
].filter(function(x){return x[0]<=now||x===null});
var tl=document.getElementById('tl'),fill=document.getElementById('fill');
items.forEach(function(x,k){
 var d=document.createElement('div');d.className='it'+(k===items.length-1?' today':'');
 d.dataset.song=Math.min(3,Math.floor(k*4/items.length));
 d.innerHTML='<div class="in-card"><div class="dt">'+fmtD(x[0])+' · يوم '+days(x[0])+'</div><h3>'+x[1]+'</h3><p>'+x[2]+'</p></div>';
 tl.appendChild(d)});
var els=[].slice.call(tl.querySelectorAll('.it'));
var ioShow=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)e.target.classList.add('in')})},{threshold:.15});
var ioMid=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){els.forEach(function(x){x.classList.remove('on')});e.target.classList.add('on');if(window.__player)window.__player.chapter(+e.target.dataset.song)}})},{rootMargin:'-45% 0px -45% 0px'});
els.forEach(function(e){ioShow.observe(e);ioMid.observe(e)});
function prog(){var r=tl.getBoundingClientRect(),p=(innerHeight*.5-r.top)/r.height;fill.style.height=Math.max(0,Math.min(1,p))*100+'%'}
addEventListener('scroll',prog,{passive:true});addEventListener('resize',prog);prog();
var cd=document.getElementById('cd'),ch=document.getElementById('ch'),cm=document.getElementById('cm'),cs=document.getElementById('cs');
function tick(){var t=Math.max(0,new Date()-start),s=Math.floor(t/1000);
 cd.textContent=Math.floor(s/86400);ch.textContent=Math.floor(s%86400/3600);cm.textContent=Math.floor(s%3600/60);cs.textContent=s%60}
tick();setInterval(tick,1000);
})();
