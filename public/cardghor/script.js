(function(){
var cv=document.getElementById('cv'),cx=cv.getContext('2d');
var $=function(i){return document.getElementById(i)};
var S={name:'',fb:'',logo:null,logoData:'',img:null,zoom:1,ox:0,oy:0,head:'',date:'',time:'',showDt:true,tpl:'ed',size:'1080x1080',acc:'#c8102e',fs:1};
var COLORS=['#c8102e','#0b6e4f','#1d4ed8','#b45309','#6d28d9'];
var SERIF='"Noto Serif Bengali",serif',SANS='"Hind Siliguri",sans-serif';
var INK='#101826',PAPER='#f6f4ef';

/* storage */
function store(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
try{var p=JSON.parse(store('ncs-profile')||'null');if(p){S.name=p.name||'';S.fb=p.fb||'';S.logoData=p.logo||'';$('pn').value=S.name;$('fb').value=S.fb;if(S.logoData){loadImg(S.logoData,function(im){S.logo=im;$('lp').src=S.logoData;draw()})}}}catch(e){}

function loadImg(src,cb){var im=new Image();im.onload=function(){cb(im)};im.src=src}
function fileUrl(f,cb){var r=new FileReader();r.onload=function(){cb(r.result)};r.readAsDataURL(f)}
function bnDate(){if(!S.date)return '';var d=new Date(S.date+'T'+(S.time||'00:00'));var s=d.toLocaleDateString('bn-BD',{day:'numeric',month:'long',year:'numeric'});if(S.time)s+=', '+d.toLocaleTimeString('bn-BD',{hour:'numeric',minute:'2-digit'});return s}
function fbShow(){return S.fb.replace(/^https?:\/\//,'').replace(/\/$/,'')}

/* init date */
var now=new Date(),pad=function(n){return String(n).padStart(2,'0')};
S.date=now.getFullYear()+'-'+pad(now.getMonth()+1)+'-'+pad(now.getDate());S.time=pad(now.getHours())+':'+pad(now.getMinutes());
$('dt').value=S.date;$('tm').value=S.time;

/* drawing helpers */
function clamp(v,a,b){return Math.max(a,Math.min(b,v))}
function cover(im,x,y,w,h){
  var s=Math.max(w/im.width,h/im.height)*S.zoom,dw=im.width*s,dh=im.height*s;
  var mx=Math.max(0,(dw-w)/2),my=Math.max(0,(dh-h)/2);
  var px=clamp(S.ox*mx,-mx,mx),py=clamp(S.oy*my,-my,my);
  cx.save();cx.beginPath();cx.rect(x,y,w,h);cx.clip();
  cx.drawImage(im,x+(w-dw)/2+px,y+(h-dh)/2+py,dw,dh);cx.restore();
}
function placeholder(x,y,w,h,W){
  var g=cx.createLinearGradient(x,y,x+w,y+h);g.addColorStop(0,'#cfd5df');g.addColorStop(1,'#a9b2c1');cx.fillStyle=g;cx.fillRect(x,y,w,h);
  cx.fillStyle='#5b6578';cx.font='600 '+W*0.035+'px '+SANS;cx.textAlign='center';cx.textBaseline='middle';cx.fillText('এখানে নিউজের ছবি আসবে',x+w/2,y+h/2);
}
function wrap(t,maxW){
  var words=t.replace(/\s+/g,' ').trim().split(' '),lines=[],cur='';
  words.forEach(function(w){var test=cur?cur+' '+w:w;if(cx.measureText(test).width>maxW&&cur){lines.push(cur);cur=w}else cur=test});
  if(cur)lines.push(cur);return lines;
}
function headline(txt,x,y,w,h,color,W,align){
  var t=txt||'আপনার সংবাদের শিরোনাম এখানে থাকবে';
  var max=W*0.085*S.fs,fs=max,lines;
  for(;fs>=W*0.03;fs-=2){cx.font='800 '+fs+'px '+SERIF;lines=wrap(t,w);if(lines.length*fs*1.4<=h&&lines.length<=5)break}
  var th=lines.length*fs*1.4,ty=y+(h-th)/2+fs*0.7;
  cx.fillStyle=color;cx.textAlign=align||'left';cx.textBaseline='alphabetic';
  var tx=align==='center'?x+w/2:x;
  lines.forEach(function(l,i){cx.fillText(l,tx,ty+i*fs*1.4)});
}
function header(W,hh,bg,alpha){
  cx.save();cx.globalAlpha=alpha;cx.fillStyle=bg;cx.fillRect(0,0,W,hh);cx.restore();
  var pad=W*0.035,r=hh*0.34,cy=hh/2;
  if(S.logo){cx.save();cx.beginPath();cx.arc(pad+r,cy,r,0,7);cx.clip();var s=Math.max(2*r/S.logo.width,2*r/S.logo.height);cx.drawImage(S.logo,pad+r-S.logo.width*s/2,cy-S.logo.height*s/2,S.logo.width*s,S.logo.height*s);cx.restore()}
  else{cx.fillStyle=S.acc;cx.beginPath();cx.arc(pad+r,cy,r,0,7);cx.fill();cx.fillStyle='#fff';cx.font='700 '+r*1.1+'px '+SERIF;cx.textAlign='center';cx.textBaseline='middle';cx.fillText((S.name||'ন').charAt(0),pad+r,cy+r*0.08)}
  cx.fillStyle='#fff';cx.textAlign='left';cx.textBaseline='middle';cx.font='700 '+hh*0.3+'px '+SANS;
  cx.fillText(S.name||'আপনার পোর্টালের নাম',pad+2*r+W*0.022,cy);
}
function footer(W,H,fh){
  cx.fillStyle=S.acc;cx.fillRect(0,H-fh,W,fh);
  cx.fillStyle='#fff';cx.textBaseline='middle';cx.font='600 '+fh*0.4+'px '+SANS;
  var pad=W*0.035,y=H-fh/2;
  cx.textAlign='left';if(S.showDt)cx.fillText(bnDate(),pad,y);
  cx.textAlign='right';cx.fillText(fbShow(),W-pad,y);
}

function draw(){
  var d=S.size.split('x'),W=+d[0],H=+d[1];
  if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}
  var hh=Math.round(W*0.1),fh=Math.round(W*0.058),pad=W*0.05;
  cx.clearRect(0,0,W,H);
  var wide=W/H>1.5;
  if(S.tpl==='ov'){
    cx.fillStyle=INK;cx.fillRect(0,0,W,H);
    if(S.img)cover(S.img,0,0,W,H);else placeholder(0,0,W,H,W);
    var g=cx.createLinearGradient(0,H*0.3,0,H);g.addColorStop(0,'rgba(10,15,25,0)');g.addColorStop(.62,'rgba(10,15,25,.86)');g.addColorStop(1,'rgba(10,15,25,.96)');
    cx.fillStyle=g;cx.fillRect(0,H*0.3,W,H*0.7);
    header(W,hh,INK,.78);
    var hy=H*(wide?0.42:0.58);
    cx.fillStyle=S.acc;cx.fillRect(pad,hy-W*0.02,W*0.09,W*0.012);
    headline(S.head,pad,hy,W-2*pad,H-fh-hy-W*0.03,'#fff',W);
    footer(W,H,fh);
  }else{
    var hp=H*(wide?0.38:0.28),iy=hh,ih=H-hh-fh-hp;
    cx.fillStyle=S.tpl==='br'?INK:PAPER;cx.fillRect(0,0,W,H);
    if(S.img)cover(S.img,0,iy,W,ih);else placeholder(0,iy,W,ih,W);
    header(W,hh,INK,1);
    if(S.tpl==='br'){
      var tf=W*0.034;cx.font='700 '+tf+'px '+SANS;var tw=cx.measureText('ব্রেকিং নিউজ').width+tf*1.4;
      cx.fillStyle=S.acc;cx.fillRect(pad,iy+ih-tf*2.1,tw,tf*1.7);cx.fillStyle='#fff';cx.textAlign='left';cx.textBaseline='middle';cx.fillText('ব্রেকিং নিউজ',pad+tf*0.7,iy+ih-tf*1.25);
    }else{cx.fillStyle=S.acc;cx.fillRect(0,iy+ih,W,W*0.012)}
    var hy=iy+ih+(S.tpl==='br'?0:W*0.012);
    headline(S.head,pad,hy+W*0.02,W-2*pad,hp-W*0.04-(S.tpl==='br'?0:W*0.012),S.tpl==='br'?'#fff':INK,W);
    footer(W,H,fh);
  }
  $('cnt').textContent=S.head.length?S.head.length+' অক্ষর':'';
}

/* fonts */
function fonts(){return Promise.all([document.fonts.load('800 40px "Noto Serif Bengali"','অআক'),document.fonts.load('700 40px "Hind Siliguri"','অআক'),document.fonts.load('600 40px "Hind Siliguri"','অআক')]).catch(function(){})}
draw();fonts().then(draw);

/* tabs */
var tabs=document.querySelectorAll('.tabs button');
tabs.forEach(function(b){b.onclick=function(){tabs.forEach(function(x){x.setAttribute('aria-selected',x===b);$(x.dataset.t).hidden=x!==b})}});

/* inputs */
$('imgf').onchange=function(e){var f=e.target.files[0];if(!f)return;fileUrl(f,function(u){loadImg(u,function(im){S.img=im;S.zoom=1;S.ox=S.oy=0;sync();draw();toast('ছবি যোগ হয়েছে')})})};
function sync(){$('zoom').value=S.zoom;$('px').value=S.ox;$('py').value=S.oy}
$('zoom').oninput=function(){S.zoom=+this.value;draw()};
$('px').oninput=function(){S.ox=+this.value;draw()};
$('py').oninput=function(){S.oy=+this.value;draw()};
$('rst').onclick=function(){S.zoom=1;S.ox=S.oy=0;sync();draw()};
$('head').oninput=function(){S.head=this.value;draw()};
$('dt').oninput=function(){S.date=this.value;draw()};
$('tm').oninput=function(){S.time=this.value;draw()};
$('sd').onchange=function(){S.showDt=this.checked;draw()};
$('size').onchange=function(){S.size=this.value;draw()};
$('fs').oninput=function(){S.fs=+this.value;draw()};
$('pn').oninput=function(){S.name=this.value;draw()};
$('fb').oninput=function(){S.fb=this.value;draw()};
$('lgf').onchange=function(e){var f=e.target.files[0];if(!f)return;fileUrl(f,function(u){loadImg(u,function(im){S.logo=im;S.logoData=u;$('lp').src=u;draw()})})};
$('save').onclick=function(){store('ncs-profile',JSON.stringify({name:S.name,fb:S.fb,logo:S.logoData}));toast('প্রোফাইল সেভ হয়েছে')};

document.querySelectorAll('#tp button').forEach(function(b){b.onclick=function(){S.tpl=b.dataset.v;document.querySelectorAll('#tp button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});draw()}});
COLORS.forEach(function(c){var b=document.createElement('button');b.style.background=c;b.setAttribute('aria-label','রঙ '+c);b.setAttribute('aria-pressed',c===S.acc);b.onclick=function(){S.acc=c;document.querySelectorAll('#sw button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});document.documentElement.style.setProperty('--acc',c);draw()};$('sw').appendChild(b)});

/* headline suggestions */
$('sug').onclick=function(){
  var t=$('news').value.trim(),box=$('sugl');box.innerHTML='';
  if(!t){toast('আগে সংবাদ পেস্ট করুন');return}
  var sents=t.split(/[।\n.!?]+/).map(function(s){return s.trim()}).filter(function(s){return s.length>12}).slice(0,5);
  sents.forEach(function(s){var w=s.split(/\s+/);if(w.length>14)s=w.slice(0,14).join(' ')+'…';var b=document.createElement('button');b.textContent=s;b.onclick=function(){S.head=s;$('head').value=s;draw();tabs[1].focus()};box.appendChild(b)});
  if(!sents.length)toast('প্রস্তাব তৈরির মতো বাক্য পাওয়া যায়নি');
};

/* drag + wheel on stage */
var drag=null;
cv.addEventListener('pointerdown',function(e){drag={x:e.clientX,y:e.clientY};cv.setPointerCapture(e.pointerId);cv.style.cursor='grabbing'});
cv.addEventListener('pointermove',function(e){if(!drag||!S.img)return;var r=cv.getBoundingClientRect(),k=cv.width/r.width;
  var d=S.size.split('x'),W=+d[0];var dx=(e.clientX-drag.x)*k,dy=(e.clientY-drag.y)*k;drag={x:e.clientX,y:e.clientY};
  var s=Math.max(1,S.zoom)*W*0.5;S.ox=clamp(S.ox+dx/s,-1,1);S.oy=clamp(S.oy+dy/s,-1,1);sync();draw()});
cv.addEventListener('pointerup',function(){drag=null;cv.style.cursor='grab'});
cv.addEventListener('wheel',function(e){e.preventDefault();S.zoom=clamp(S.zoom-e.deltaY*0.002,1,3);sync();draw()},{passive:false});

/* download */
function toast(m){var t=document.createElement('div');t.className='toast';t.textContent=m;document.body.appendChild(t);setTimeout(function(){t.remove()},2200)}
function save(type,ext){
  draw();
  cv.toBlob(function(b){
    var a=document.createElement('a');
    a.href=URL.createObjectURL(b);
    a.download=(S.name||'cardghor').replace(/\s+/g,'-')+'-'+S.date+'.'+ext;
    document.body.appendChild(a);a.click();a.remove();
    setTimeout(function(){URL.revokeObjectURL(a.href)},1500);
    toast('ডাউনলোড শুরু হয়েছে');
  },type,0.95);
}
$('dpng').onclick=function(){save('image/png','png')};
$('djpg').onclick=function(){save('image/jpeg','jpg')};
})();
