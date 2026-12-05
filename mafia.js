(function(){const s=document.getElementById('city');let h='',x=0;const r=n=>Math.floor(Math.random()*n);
while(x<1400){const w=50+r(70),bh=90+r(170);h+=`<rect x='${x}' y='${300-bh}' width='${w}' height='${bh}' fill='#0c0c10'/>`;
if(r(4)===0)h+=`<polygon points='${x+w/2-6},${300-bh} ${x+w/2},${300-bh-40} ${x+w/2+6},${300-bh}' fill='#0c0c10'/>`;
for(let wy=300-bh+12;wy<290;wy+=18)for(let wx=x+8;wx<x+w-10;wx+=14)if(Math.random()<.28)h+=`<rect class='wn' x='${wx}' y='${wy}' width='6' height='9' fill='#e8c26a' style='animation-delay:${(Math.random()*6).toFixed(1)}s'/>`;
x+=w+(r(3)?0:10)}s.innerHTML=h})();

(function(){const c=document.getElementById('fx'),x=c.getContext('2d');if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
let w,h,fl=0;const RN=[],MT=[];const rs=()=>{w=c.width=innerWidth;h=c.height=innerHeight};rs();addEventListener('resize',rs);
for(let i=0;i<110;i++)RN.push({x:Math.random()*w,y:Math.random()*h,l:10+Math.random()*16,s:9+Math.random()*9});
for(let i=0;i<50;i++)MT.push({x:Math.random()*w,y:Math.random()*h,r:Math.random()*2+.6,s:Math.random()*.4+.15,d:Math.random()*6.28});
function f(){if(!document.hidden){x.clearRect(0,0,w,h);
if(!document.body.classList.contains('day')){x.strokeStyle='rgba(190,200,230,.28)';x.lineWidth=1;x.beginPath();for(const p of RN){x.moveTo(p.x,p.y);x.lineTo(p.x-3,p.y+p.l);p.y+=p.s;p.x-=.6;if(p.y>h){p.y=-20;p.x=Math.random()*w}if(p.x<0)p.x=w}x.stroke();
if(Math.random()<.003){fl=7;dispatchEvent(new Event('thunder'))}if(fl>0){x.fillStyle='rgba(215,220,240,'+(fl*.028)+')';x.fillRect(0,0,w,h);fl--}}
else{for(const p of MT){p.y-=p.s;p.d+=.01;p.x+=Math.sin(p.d)*.3;if(p.y<-5){p.y=h+5;p.x=Math.random()*w}x.beginPath();x.arc(p.x,p.y,p.r,0,6.283);x.fillStyle='rgba(240,215,140,.5)';x.shadowBlur=8;x.shadowColor=x.fillStyle;x.fill()}x.shadowBlur=0}}
requestAnimationFrame(f)}f()})();

const FB={authDomain:'bunker-uz-cbc92.firebaseapp.com',databaseURL:'https://bunker-uz-cbc92-default-rtdb.firebaseio.com',projectId:'bunker-uz-cbc92'};
const ROLES={mafia:['Mafiya','Tunda bitta o‘yinchini o‘ldirasan. Kunduzi tinch aholi bo‘lib ko‘rin va shubhani boshqalarga yo‘nalt.','🔪'],town:['Tinch aholi','Kunduzi muhokama qil va mafiyani top. Ovozing sening qurolingdir.','🏠'],doc:['Shifokor','Har tun bitta odamni (o‘zingni ham) o‘limdan qutqarasan.','💉'],cop:['Komissar','Har tun bitta odamni tekshirasan va u mafiya yoki yo‘qligini bilasan.','🕵️']};
const BN=['Alisher','Dilnoza','Jasur','Malika','Sardor','Zarina','Bobur','Nigora','Otabek','Madina','Timur','Sevara'];
const LINES=['{n} juda jim turibdi, shubhali.','Menimcha {n} mafiya.','{n} ga ishonmayman.','{n} kecha tunda tinch o‘tirgandek tuyuldi.','Birinchi {n} ni tekshirish kerak.','{n} nega bunchalik tez gapiryapti?'];
const SU=['♠','♥','♦','♣'],RK=['A','K','Q','J','10','9','8','7','6','5','4','3'];
const INTRO=15000,NIGHT=45000,DAY=120000,VOTE=60000;
const $=s=>document.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>\u0022\u0027]/g,c=>'&#'+c.charCodeAt(0)+';');
const rnd=n=>Math.floor(Math.random()*n);
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const ls=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(x){return null}};
const ready=!/XXXX/.test(FB.databaseURL);
const QC=(new URLSearchParams(location.search).get('kod')||'').toUpperCase().slice(0,4);
let db,ref=null,sref=null,myRef=null,chRef=null,rxRef=null,R=null,my=null,SD=null,hostL=false,code=null,err='',NAME=ls('mf_name')||ls('bk_name')||'',lastScr='',off=0,cyc='',lsec=-1,joinTs=0,unread=0,chatOpen=false,SHOW=false,PK=null,eAt={k:'',t:0};
const BK={},done=new Set();
let pid=ls('bk_pid');if(!pid){pid=Math.random().toString(36).slice(2,10);ls('bk_pid',pid)}
if(ready){firebase.initializeApp(FB);db=firebase.database();db.ref('.info/serverTimeOffset').on('value',s=>off=s.val()||0)}
const now=()=>Date.now()+off;
function fx(k){const a=$('#app');if(k!==lastScr){lastScr=k;a.classList.add('enter');setTimeout(()=>a.classList.remove('enter'),2000)}}
function toast(t){const d=document.createElement('div');d.className='toast';d.textContent=t;document.body.appendChild(d);setTimeout(()=>d.remove(),2200)}

/* ---- ovozlar ---- */
let AC=null,MG=null,AMB=false,SND=ls('mf_snd')!=='0';
function ac(){try{if(!AC){AC=new (window.AudioContext||window.webkitAudioContext)();MG=AC.createGain();MG.gain.value=SND?1:0;MG.connect(AC.destination)}if(AC.state==='suspended')AC.resume()}catch(x){}return AC}
function tone(f,d,ty,v,t0,f2){const c=ac();if(!c)return;const t=c.currentTime+(t0||0),o=c.createOscillator(),g=c.createGain();o.type=ty||'square';o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(v||.08,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(MG);o.start(t);o.stop(t+d+.02)}
function noise(d,v){const c=ac();if(!c)return;const n=Math.floor(c.sampleRate*d),b=c.createBuffer(1,n,c.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=(Math.random()*2-1)*(1-i/n);const s=c.createBufferSource(),g=c.createGain();g.gain.value=v||.2;s.buffer=b;s.connect(g);g.connect(MG);s.start()}
function ambient(){const c=ac();if(!c||AMB)return;AMB=true;const g=c.createGain();g.gain.value=.05;g.connect(MG);
[[41,'sine',1],[82,'triangle',.6],[123,'sine',.35]].forEach(([f,ty,v])=>{const o=c.createOscillator(),og=c.createGain();o.type=ty;o.frequency.value=f;og.gain.value=v;o.connect(og);og.connect(g);o.start()});
const n=c.sampleRate*2,b=c.createBuffer(1,n,c.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=Math.random()*2-1;
const s=c.createBufferSource(),f=c.createBiquadFilter(),ng=c.createGain();s.buffer=b;s.loop=true;f.type='lowpass';f.frequency.value=380;ng.gain.value=.07;s.connect(f);f.connect(ng);ng.connect(MG);s.start()}
const SN={
thunder(){noise(1.4,.5);tone(50,1.2,'sine',.5,0,30)},
shot(){noise(.35,.9);tone(140,.3,'sawtooth',.3,0,35)},
night(){tone(110,1.2,'sine',.3,0,55);noise(.4,.15)},
bell(){[880,1320,1760].forEach((f,i)=>tone(f,1.6,'sine',.12/(i+1),0))},
gong(){tone(196,1.8,'sine',.4,0,185);tone(392,1.4,'sine',.15);tone(587,1,'sine',.07)},
thud(){tone(90,.5,'sine',.7,0,30);noise(.15,.4)},
vote(){tone(520,.1,'triangle',.14)},
open(){tone(660,.1,'sine',.12);tone(990,.14,'sine',.12,.09)},
beat(){tone(62,.14,'sine',.6,0,45);tone(62,.14,'sine',.45,.2,45)},
win(){[523,659,784,1047].forEach((f,i)=>tone(f,.4,'triangle',.15,i*.15))},
lose(){tone(220,.5,'sawtooth',.14,0,110);tone(165,.8,'sawtooth',.14,.4,70)},
msg(){tone(740,.06,'sine',.07)},
cricket(){tone(4300,.04,'sine',.03);tone(4300,.04,'sine',.03,.07);tone(4300,.04,'sine',.03,.14)}};
const snd=n=>{if(SND&&SN[n]){ac();SN[n]()}};
function sndLabel(){$('#snb').textContent='♪ Ovoz: '+(SND?'yoqilgan':'o‘chiq')}
sndLabel();
document.addEventListener('pointerdown',()=>{if(SND){ac();ambient()}});
addEventListener('thunder',()=>{if(code)setTimeout(()=>snd('thunder'),400+rnd(700))});
setInterval(()=>{if(SND&&R&&R.phase==='night'&&Math.random()<.6)snd('cricket')},1500);
const BASS=[55,0,65.4,0,82.4,0,73.4,0];let bi=0;
setInterval(()=>{if(!SND||!code||!R||R.phase==='lobby')return;const f=BASS[bi++%BASS.length];if(f){tone(f*2,.5,'triangle',.11,0);tone(f*4,.3,'sine',.03,0)}if(bi%2===0)noise(.04,.05)},520);

/* ---- umumiy ---- */
const alive=()=>Object.keys(R.players).filter(i=>!R.players[i].out);
function voteCounts(){const c={},al=new Set(alive());Object.entries(R.votes||{}).forEach(([v,t])=>{if(al.has(v)&&al.has(t))c[t]=(c[t]||0)+1});return c}
const roleOf=i=>SD&&SD.r&&SD.r[i]?SD.r[i].role:null;
function winner(al){let m=0,o=0;al.forEach(i=>{roleOf(i)==='mafia'?m++:o++});if(m===0)return'town';if(m>=o)return'mafia';return null}
function canChat(){if(!R)return false;if(R.phase==='lobby'||R.phase==='over')return true;const p=R.players[pid];return !!p&&!p.out&&(R.phase==='day'||R.phase==='vote')}
function winMine(){if(!my||!my.role)return true;return (my.role==='mafia')===(R.winner==='mafia')}

/* ---- xost: bosqichlar ---- */
function advance(){
  if(!R||R.host!==pid||!SD||!SD.r)return;
  if(R.phase==='intro'){sref.child('a').remove();ref.update({phase:'night',tEnd:now()+NIGHT,votes:null})}
  else if(R.phase==='night')resolveNight();
  else if(R.phase==='day')ref.update({phase:'vote',tEnd:now()+VOTE,votes:null});
  else if(R.phase==='vote')resolveVote();
}
function overUpd(u,w){u.phase='over';u.winner=w;u.tEnd=null;Object.keys(R.players).forEach(i=>{u['players/'+i+'/role']=roleOf(i)});u['log/'+ref.child('log').push().key]={t:(w==='mafia'?'Mafiya g‘alaba qildi.':'Shahar g‘alaba qildi.'),ts:now()+5}}
function resolveNight(){
  const al=alive(),A=SD.a||{},rd=R.round,tally={};
  al.filter(i=>roleOf(i)==='mafia').forEach(i=>{const a=A[i];if(a&&a.rd===rd&&al.includes(a.t)&&roleOf(a.t)!=='mafia')tally[a.t]=(tally[a.t]||0)+(R.players[i].bot?1:2)});
  let tg=null;const ks=Object.keys(tally);
  if(ks.length){const mx=Math.max(...ks.map(k=>tally[k])),top=ks.filter(k=>tally[k]===mx);tg=top[rnd(top.length)]}
  else{const t=al.filter(i=>roleOf(i)!=='mafia');if(t.length)tg=t[rnd(t.length)]}
  const dc=al.find(i=>roleOf(i)==='doc'),saved=!!(dc&&A[dc]&&A[dc].rd===rd&&A[dc].t===tg);
  const cp=al.find(i=>roleOf(i)==='cop');
  if(cp&&A[cp]&&A[cp].rd===rd&&R.players[A[cp].t])sref.child('r/'+cp+'/chk').push({n:R.players[A[cp].t].n,m:roleOf(A[cp].t)==='mafia',rd});
  const u={},killed=tg&&!saved;
  let after=al.slice();
  if(killed){u['players/'+tg+'/out']=true;u['players/'+tg+'/role']=roleOf(tg);after=after.filter(i=>i!==tg)}
  u.msg=killed?R.players[tg].n+' tunda o‘ldirildi. U — '+ROLES[roleOf(tg)][0]+' edi.':'Bu tunda hech kim o‘lmadi.';
  u['log/'+ref.child('log').push().key]={t:'Tun '+rd+': '+u.msg,ts:now()};
  const w=winner(after);
  if(w)overUpd(u,w);else{u.phase='day';u.tEnd=now()+DAY;u.votes=null}
  ref.update(u);
}
function resolveVote(){
  const al=alive(),c={};let skip=0;
  Object.entries(R.votes||{}).forEach(([v,t])=>{if(!al.includes(v))return;if(t==='skip'){skip++;return}if(al.includes(t))c[t]=(c[t]||0)+1});
  const ks=Object.keys(c),mx=ks.length?Math.max(...ks.map(k=>c[k])):0,top=ks.filter(k=>c[k]===mx);
  const u={};let t=null,msg;
  if(!ks.length||skip>=mx)msg='Hech kim chetlatilmadi.';
  else if(top.length>1)msg='Ovozlar teng bo‘ldi, hech kim chetlatilmadi.';
  else t=top[0];
  let after=al.slice();
  if(t){u['players/'+t+'/out']=true;u['players/'+t+'/role']=roleOf(t);after=after.filter(i=>i!==t);msg=R.players[t].n+' chetlatildi ('+(c[t]||0)+' ovoz). U — '+ROLES[roleOf(t)][0]+' edi.'}
  u.msg=msg;u['log/'+ref.child('log').push().key]={t:'Kun '+R.round+': '+msg,ts:now()};
  const w=winner(after);
  if(w)overUpd(u,w);
  else{sref.child('a').remove();u.phase='night';u.round=R.round+1;u.tEnd=now()+NIGHT;u.votes=null}
  ref.update(u);
}
function early(){
  if(!SD||!SD.r)return false;
  if(R.phase==='night'){const A=SD.a||{};return alive().filter(i=>roleOf(i)&&roleOf(i)!=='town').every(i=>A[i]&&A[i].rd===R.round)}
  if(R.phase==='vote'){const v=R.votes||{};return alive().every(i=>v[i])}
  return false}
setInterval(()=>{
  const b=$('#tbar');
  if(!R||!R.tEnd||R.phase==='lobby'||R.phase==='over'){b.style.display='none';document.body.classList.remove('tb');return}
  b.style.display='flex';document.body.classList.add('tb');
  const L={intro:'Rollar tarqatilmoqda',night:'Tun',day:'Kun: muhokama',vote:'Ovoz berish'},TT={intro:INTRO,night:NIGHT,day:DAY,vote:VOTE};
  $('#tbar .tt').textContent=L[R.phase]||'';
  b.classList.toggle('n',R.phase==='night'||R.phase==='intro');b.classList.toggle('vote',R.phase==='vote');
  const ms=R.tEnd-now(),s=Math.max(0,Math.ceil(ms/1000));
  $('#tbt').textContent=String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');
  b.classList.toggle('hot',s<=10);
  $('#tbp').style.width=Math.max(0,Math.min(100,ms/((TT[R.phase]||1)/100)))+'%';
  if(s!==lsec){lsec=s;if(s<=10&&s>0)snd('beat')}
  if(R.host===pid&&SD&&SD.r){
    const key=R.phase+R.round+R.tEnd;
    if(ms<=-600&&cyc!==key){cyc=key;advance()}
    else if(ms>0&&early()){if(eAt.k!==key)eAt={k:key,t:now()};else if(now()-eAt.t>1200&&cyc!==key){cyc=key;advance()}}
  }
},250);

/* ---- botlar ---- */
function botNight(id,role,rd){
  const al=alive();
  if(role==='mafia'){const k=code+rd,ok=al.filter(i=>roleOf(i)!=='mafia');if(!BK[k]||!al.includes(BK[k]))BK[k]=ok[rnd(ok.length)];return BK[k]}
  if(role==='doc')return al[rnd(al.length)];
  if(role==='cop'){const seen=new Set(Object.values((SD.r[id]&&SD.r[id].chk)||{}).map(x=>x.n));const ok=al.filter(i=>i!==id&&!seen.has(R.players[i].n));const pool=ok.length?ok:al.filter(i=>i!==id);return pool[rnd(pool.length)]}
  return null}
function botVote(id){
  const role=roleOf(id),al=alive().filter(i=>i!==id);
  if(role==='cop'){const m=Object.values((SD.r[id]&&SD.r[id].chk)||{}).filter(x=>x.m).map(x=>x.n);const f=al.find(i=>m.includes(R.players[i].n));if(f)return f}
  const pool=role==='mafia'?al.filter(i=>roleOf(i)!=='mafia'):al;
  if(!pool.length)return'skip';
  const c=voteCounts(),lead=Object.keys(c).filter(i=>pool.includes(i)).sort((a,b)=>c[b]-c[a])[0];
  if(lead&&Math.random()<.45)return lead;
  return pool[rnd(pool.length)]}
function botTick(){
  if(!R||R.host!==pid||!SD||!SD.r)return;
  const rd=R.round,ph=R.phase,c=code,al=alive();
  if(ph!=='night'&&ph!=='day'&&ph!=='vote')return;
  al.forEach(id=>{
    const p=R.players[id];if(!p.bot)return;const role=roleOf(id);if(!role)return;
    const k=ph[0]+c+rd+id;if(done.has(k))return;done.add(k);
    if(ph==='night'){if(role==='town')return;setTimeout(()=>{if(!R||R.phase!=='night'||R.round!==rd||!R.players[id]||R.players[id].out)return;const t=botNight(id,role,rd);if(t)sref.child('a/'+id).set({t,rd})},2500+rnd(14000))}
    else if(ph==='day'){if(Math.random()<.35)return;setTimeout(()=>{if(!R||R.phase!=='day'||R.round!==rd||!R.players[id]||R.players[id].out)return;const o=alive().filter(i=>i!==id&&(role!=='mafia'||roleOf(i)!=='mafia'));if(!o.length)return;ref.child('chat').push({n:p.n,t:LINES[rnd(LINES.length)].replace('{n}',R.players[o[rnd(o.length)]].n),u:id,ts:now()})},6000+rnd(80000))}
    else{setTimeout(()=>{if(!R||R.phase!=='vote'||R.round!==rd||!R.players[id]||R.players[id].out)return;ref.child('votes/'+id).set(botVote(id))},3000+rnd(40000))}
  });
}

/* ---- chat ---- */
function addMsg(m){const d=document.createElement('div');const b=document.createElement('b');b.textContent=m.n;d.appendChild(b);d.appendChild(document.createTextNode(': '+m.t));const c=$('#cm');c.appendChild(d);c.scrollTop=c.scrollHeight}
function badge(){const n=$('#chn');n.style.display=unread?'block':'none';n.textContent=unread}
function myName(){return(R&&R.players&&R.players[pid]&&R.players[pid].n)||NAME||'Tomoshabin'}
function say(){const i=$('#ci'),t=i.value.trim();if(!t||!ref)return;if(!canChat()){toast('Hozir yozib bo‘lmaydi');return}ref.child('chat').push({n:myName(),t,u:pid,ts:now()});i.value=''}
function floatEmo(m){const d=document.createElement('div');d.className='fl';d.style.left=(8+rnd(78))+'%';d.textContent=m.e;const s=document.createElement('small');s.textContent=m.n;d.appendChild(s);document.body.appendChild(d);setTimeout(()=>d.remove(),2700)}
$('#ci').addEventListener('keydown',e=>{if(e.key==='Enter')say()});

function listen(c){
  code=c;ref=db.ref('rooms/M'+c);sref=db.ref('rooms/M'+c+'s');ls('mf_code',c);joinTs=now();
  document.body.classList.add('inroom');
  chRef=ref.child('chat').limitToLast(40);
  chRef.on('child_added',s=>{const m=s.val();addMsg(m);if(m.ts>joinTs&&m.u!==pid){snd('msg');if(!chatOpen){unread++;badge()}}});
  rxRef=ref.child('rx').limitToLast(5);
  rxRef.on('child_added',s=>{const m=s.val();if(m.ts>joinTs)floatEmo(m)});
  myRef=sref.child('r/'+pid);myRef.on('value',s=>{my=s.val();render()});
  ref.on('value',s=>{const old=R;R=s.val();
    if(!R){leave();err='Xona topilmadi yoki o‘chirilgan.';render();return}
    if(R.phase==='lobby'&&!(R.players&&R.players[pid])){leave();err='Xost sizni xonadan chiqardi.';render();return}
    if(R.host===pid&&!hostL){hostL=true;sref.on('value',x=>{SD=x.val()||{}})}
    if(old){
      if(old.phase!=='intro'&&R.phase==='intro'){PK=null;SHOW=false}
      const oc=x=>Object.values(x.players||{}).filter(p=>p.out).length,died=oc(R)>oc(old);
      if(old.phase!==R.phase||old.round!==R.round){
        if(R.phase==='night')snd('night');
        else if(R.phase==='day'){if(died){snd('shot');setTimeout(()=>snd('bell'),1300)}else snd('bell')}
        else if(R.phase==='vote')snd('gong');
        else if(R.phase==='over'){if(died)snd('thud');setTimeout(()=>snd(winMine()?'win':'lose'),700)}
        if(old.phase==='vote'&&R.phase==='night'&&died)snd('thud');
      }
    }
    render()});
}
function leave(){if(ref)ref.off();if(chRef)chRef.off();if(rxRef)rxRef.off();if(myRef)myRef.off();if(sref&&hostL)sref.off();ref=null;sref=null;myRef=null;chRef=null;rxRef=null;R=null;my=null;SD=null;hostL=false;PK=null;SHOW=false;code=null;ls('mf_code',null);$('#cm').innerHTML='';$('#chat').classList.remove('open');chatOpen=false;unread=0;badge();document.body.classList.remove('inroom','day','tb')}
async function create(){
  const n=$('#nm').value.trim();if(!n){err='Ismingizni yozing.';return render()}
  NAME=n;ls('mf_name',n);
  const L='ABCDEFGHJKLMNPQRSTUVWXYZ';let c='';for(let i=0;i<4;i++)c+=L[rnd(L.length)];
  await db.ref('rooms/M'+c).set({host:pid,phase:'lobby',round:1,players:{[pid]:{n}},t:Date.now()});
  err='';listen(c);
}
async function join(){
  const n=$('#nm').value.trim(),c=($('#cd').value||'').trim().toUpperCase();
  if(!n){err='Ismingizni yozing.';return render()}
  if(c.length!==4){err='4 harfli xona kodini yozing.';return render()}
  NAME=n;ls('mf_name',n);
  const s=await db.ref('rooms/M'+c).get();const r=s.val();
  if(!r){err='Bunday xona yo‘q.';return render()}
  if(r.phase==='lobby'&&!(r.players&&r.players[pid]))await db.ref('rooms/M'+c+'/players/'+pid).set({n});
  err='';listen(c);
}
const botId=()=>'bot_'+Math.random().toString(36).slice(2,8);
function botName(pl){const used=new Set(Object.values(pl).map(p=>p.n));const f=BN.filter(x=>!used.has('Bot '+x));return 'Bot '+(f.length?f[rnd(f.length)]:BN[rnd(BN.length)])}
function addBot(){if(Object.keys(R.players).length>=16)return;ref.child('players/'+botId()).set({n:botName(R.players),bot:true})}
async function startGame(){
  const pn=Object.assign({},R.players);
  while(Object.keys(pn).length<5)pn[botId()]={n:botName(pn),bot:true};
  const ids=shuf(Object.keys(pn)),n=ids.length,m=Math.max(1,Math.floor(n/3)),roles={};
  ids.forEach((id,i)=>{roles[id]=i<m?'mafia':i===m?'cop':i===m+1?'doc':'town'});
  const mf=ids.filter(i=>roles[i]==='mafia'),S={r:{}};
  ids.forEach(id=>{S.r[id]={role:roles[id]};if(roles[id]==='mafia')S.r[id].mates=mf.filter(i=>i!==id)});
  const players={};ids.forEach(id=>{players[id]={n:pn[id].n,out:false};if(pn[id].bot)players[id].bot=true});
  SD=S;PK=null;SHOW=false;err='';
  await sref.set(S);
  await ref.update({phase:'intro',round:1,nm:m,winner:null,msg:'',votes:null,log:null,players,tEnd:now()+INTRO});
}
function link(){return location.origin+location.pathname+'?kod='+code}

/* ---- ko‘rinish ---- */
function skipBtn(){return R.host===pid&&R.phase!=='over'?`<div class='row' style='margin-top:10px'><button class='ghost sm' data-a='nxt'>Bosqichni o‘tkazib yuborish</button></div>`:''}
function news(t){return `<div class='news'><div class='mh'>SHAHAR XABARCHISI</div><div class='dt'><span>№ ${R.round}</span><span>NARXI: 1 ZARBA</span></div><h3>${esc(t)}</h3></div>`}
function roleCard(){
  if(!my||!my.role)return'';
  const r=ROLES[my.role];let extra='';
  if(SHOW){
    if(my.role==='mafia'&&my.mates&&my.mates.length)extra+=`<p class='sub'>Sheriklaring: <b>${my.mates.map(i=>esc(R.players[i]?R.players[i].n:'?')).join(', ')}</b></p>`;
    if(my.role==='cop'){const ch=Object.values(my.chk||{}).sort((a,b)=>a.rd-b.rd);if(ch.length)extra+=`<p class='sub'>Tekshiruvlar:</p>`+ch.map(x=>`<div>${esc(x.n)} — <b>${x.m?'MAFIYA':'tinch aholi'}</b></div>`).join('')}
  }
  return `<div class='panel'><h2>Maxfiy ish</h2><div class='rc ${SHOW?'':'hid'}' data-a='show'><span class='clip'>📎</span><span class='stp'>MAXFIY</span>`+(SHOW?`<div class='sheet'><div class='re'>${r[2]}</div><h3>${r[0]}</h3><p>${r[1]}</p>${extra}<p class='sub'>Yashirish uchun yana bos.</p></div>`:`<div class='sheet'><div class='re'>🗂️</div><h3>Shaxsiy ish</h3><p>Ko‘rish uchun bos. Boshqalar ko‘rmasin!</p></div>`)+`</div></div>`;
}
function nightPanel(){
  const p=R.players[pid];let body;
  if(!p)body=`<p>Tomoshabin rejimi. Shahar uxlayapti...</p>`;
  else if(p.out)body=`<p>Sen o‘yindan chiqding. Tomosha qilishda davom et.</p>`;
  else if(!my)body=`<p class='sub'>Rol yuklanmoqda...</p>`;
  else if(my.role==='town')body=`<p>Shahar uxlayapti. Ko‘zingni yum va jim tur. Ertalab hamma bilan birga muhokama qilasan.</p>`;
  else{
    const T={mafia:'Kimni o‘ldirasan?',doc:'Kimni qutqarasan?',cop:'Kimni tekshirasan?'};
    let t=alive();
    if(my.role==='mafia')t=t.filter(i=>i!==pid&&!(my.mates||[]).includes(i));
    if(my.role==='cop')t=t.filter(i=>i!==pid);
    body=`<p>${T[my.role]} Vaqt tugaguncha tanlovingni o‘zgartirsang bo‘ladi.</p><div class='tg'>`+t.map(i=>`<button class='${PK&&PK.rd===R.round&&PK.t===i?'sel':'ghost'}' data-a='act' data-i='${i}'>${esc(R.players[i].n)}${i===pid?' (sen)':''}</button>`).join('')+`</div>`;
  }
  return `<div class='panel alert'><h2>Tun ${R.round}</h2>${body}${skipBtn()}</div>`;
}
function pcard(id,p,cnt,n){
  const me=id===pid,vt=R.phase==='vote',su=SU[n%4],rk=RK[n%RK.length],red=(n%4===1||n%4===2);let ctl='';
  if(!p.out&&vt){
    const mine=R.votes&&R.votes[pid]===id,iAm=R.players[pid]&&!R.players[pid].out;
    ctl=`<div class='cf'><span>Ovozlar: <b>${cnt[id]||0}</b></span>`+(iAm&&!me?`<button class='sm ${mine?'sel':''}' data-a='vote' data-i='${id}'>${mine?'Ovoz berildi':'Ovoz berish'}</button>`:'')+`</div>`;
  }
  const rl=p.role&&ROLES[p.role]?`<span class='rb'>${ROLES[p.role][2]} ${ROLES[p.role][0]}</span>`:'';
  return `<div class='pc${p.out?' out':''}${me?' me':''}${red?' red':''}' style='--i:${n}'><div class='cn'>${rk}<br>${su}</div><div class='cn b'>${rk}<br>${su}</div><div class='nm'>${esc(p.n)}${me?' (sen)':''}</div><div class='st'>${p.out?'Chetlatilgan':'Tirik'}${p.bot?' · bot':''}</div>${rl}${p.out?'<div class=stamp>O‘LDI</div>':''}${ctl}</div>`;
}
function render(){
  const a=$('#app'),E=err?`<p class='msg'>${esc(err)}</p>`:'';
  if(!ready){a.innerHTML=`<div class='panel alert'><h2>Firebase ulanmagan</h2><p>Faylning boshidagi <b>FB</b> sozlamasiga Firebase ma’lumotlarini yozing.</p></div>`;return}
  document.body.classList.toggle('day',!!(R&&(R.phase==='day'||R.phase==='vote')));
  if(code&&!R){a.innerHTML=`<div class='panel'><h2>Yuklanmoqda</h2></div>`;return}
  if(!code||!R){a.innerHTML=`<div class='panel'><h2>Mafia — onlayn</h2><p class='sub'>Har kim o‘z telefonidan kiradi va rolini faqat o‘zi ko‘radi. Kamida 5 o‘yinchi kerak, yetmasa botlar qo‘shiladi.</p>${E}
  <label for='nm'>Ismingiz</label><input id='nm' maxlength='20' value='${esc(NAME)}'>
  <div class='row' style='margin-top:14px'><button data-a='create'>Yangi xona yaratish</button></div></div>
  <div class='panel'><h2>Xonaga qo‘shilish</h2><label for='cd'>Xona kodi (4 harf)</label><input id='cd' maxlength='4' autocapitalize='characters' value='${esc(QC)}'><p class='sub' style='margin-top:6px'>O‘yin boshlangan bo‘lsa, tomoshabin sifatida kirasan.</p><div class='row' style='margin-top:14px'><button data-a='join'>Qo‘shilish</button></div></div>`;fx('home');return}
  const ids=Object.keys(R.players||{}),host=R.host===pid;
  if(R.phase==='lobby'){
    const n=Math.max(5,ids.length),m=Math.max(1,Math.floor(n/3));
    a.innerHTML=`<div class='panel'><h2>Xona kodi</h2><div class='code'>${esc(code)}</div><div class='row' style='margin-top:8px'><button class='sm' data-a='share'>Ulashish</button><button class='ghost sm' data-a='copy'>Havolani nusxalash</button></div></div>
    <div class='panel'><h2>O‘yinchilar (${ids.length})</h2>${ids.map((i,k)=>`<div class='prow' style='--i:${k}'><span>${esc(R.players[i].n)}${R.players[i].bot?' · bot':''}${i===R.host?' (xost)':''}${i===pid?' (sen)':''}</span>${host&&i!==pid?`<button class='sm ghost' data-a='rm' data-i='${i}'>Olib tashlash</button>`:''}</div>`).join('')}${E}
    <p class='sub' style='margin-top:10px'>Rollar: ${m} mafiya, 1 komissar, 1 shifokor, qolganlari tinch aholi. Tunda mafiya, shifokor va komissar yashirin harakat qiladi. Kunduzi muhokama (2 daqiqa) va ovoz berish (1 daqiqa), eng ko‘p ovoz olgan chetlatiladi.</p>
    ${host?`<div class='row' style='margin-top:10px'><button class='ghost' data-a='addbot'>+ Bot qo‘shish</button></div><div class='row' style='margin-top:14px'><button data-a='start'>O‘yinni boshlash</button></div>`:`<p class='sub' style='margin-top:10px'>Xost o‘yinni boshlashini kuting...</p>`}
    <div class='row' style='margin-top:14px'><button class='ghost sm' data-a='leave'>Chiqish</button></div></div>`;
    fx('lobby');return;
  }
  const al=alive(),ph=R.phase,cnt=voteCounts(),mp=R.players[pid];
  const head=`<div class='status'><span>Xona ${esc(code)}</span><span>${ph==='night'||ph==='intro'?'Tun':'Kun'} ${R.round}</span><span>Tirik: ${al.length}</span><span>Mafiya: ${R.nm}</span></div>`;
  const msg=R.msg?news(R.msg):'';
  let pp='';
  if(ph==='intro')pp=`<div class='panel alert'><h2>Shahar uxlashga yotadi</h2><p>Hamma o‘z rolini oladi. Rolingni ochib ko‘r, lekin boshqalarga ko‘rsatma. Shaharda <b>${R.nm}</b> nafar mafiya bor.</p>${skipBtn()}</div>`;
  else if(ph==='night')pp=nightPanel();
  else if(ph==='day')pp=`<div class='panel'><h2>Kun ${R.round}: muhokama</h2>${msg}<p class='sub'>Chatda yoki ovoz chiqarib gaplashing: kim mafiya? Vaqt tugagach ovoz beriladi.</p>${skipBtn()}</div>`;
  else if(ph==='vote'){const nv=al.filter(i=>R.votes&&R.votes[i]).length;pp=`<div class='panel alert'><h2>Ovoz berish (1 daqiqa)</h2>${msg}<p class='sub'>Kimni chetlatish kerak deb o‘ylasang, uning kartasidagi “Ovoz berish” tugmasini bos. Ovoz berganlar: ${nv}/${al.length}.</p>${mp&&!mp.out?`<div class='row' style='margin-top:10px'><button class='sm ${R.votes&&R.votes[pid]==='skip'?'sel':'ghost'}' data-a='vote' data-i='skip'>${R.votes&&R.votes[pid]==='skip'?'Hech kim (tanlandi)':'Hech kimni chetlatmaslik'}</button></div>`:''}${skipBtn()}</div>`}
  else{const w=R.winner==='mafia';pp=`<div class='panel ${w?'alert':''}'><h2>${w?'MAFIYA G‘ALABA QILDI':'SHAHAR G‘ALABA QILDI'}</h2>${news(w?'Mafiya shaharni qo‘lga oldi!':'Shahar mafiyani yengdi!')}<p class='sub'>${esc(R.msg||'')}</p><p style='margin-top:10px'>Hamma rollar:</p>${ids.map(i=>`<div class='prow'><span>${esc(R.players[i].n)}</span><b>${R.players[i].role&&ROLES[R.players[i].role]?ROLES[R.players[i].role][2]+' '+ROLES[R.players[i].role][0]:''}</b></div>`).join('')}${host?`<div class='row' style='margin-top:12px'><button data-a='again'>Yangi o‘yin (lobbiga qaytish)</button></div>`:''}</div>`}
  const lg=Object.values(R.log||{}).sort((x,y)=>y.ts-x.ts).slice(0,10);
  const lgp=lg.length?`<div class='panel'><h2>Voqealar tarixi</h2>${lg.map(x=>`<div class='lg'>${esc(x.t)}</div>`).join('')}</div>`:'';
  a.innerHTML=head+pp+(mp?roleCard():'<div class=panel><p style=margin:0>Tomoshabin rejimi: o‘yinni kuzatasan.</p></div>')+`<div class='grid'>${ids.map((i,k)=>pcard(i,R.players[i],cnt,k)).join('')}</div>`+lgp+`<div class='row' style='margin-top:22px'><button class='ghost sm' data-a='leave'>Xonadan chiqish</button></div>`;
  fx(ph+R.round);botTick();
}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-a]');if(!b)return;
  const a=b.dataset.a,i=b.dataset.i;
  if(a==='snd'){SND=!SND;ls('mf_snd',SND?'1':'0');ac();if(MG)MG.gain.value=SND?1:0;if(SND)ambient();sndLabel();snd('open')}
  else if(a==='chat'){chatOpen=!chatOpen;$('#chat').classList.toggle('open',chatOpen);if(chatOpen){unread=0;badge();$('#ci').focus()}}
  else if(a==='say')say();
  else if(a==='rx'){if(ref&&canChat())ref.child('rx').push({e:b.dataset.e,n:myName(),ts:now()})}
  else if(a==='create')create();
  else if(a==='join')join();
  else if(a==='start')startGame();
  else if(a==='share'){const u=link(),t='Mafia o‘yiniga qo‘shil! Kod: '+code;if(navigator.share)navigator.share({title:'Mafia',text:t,url:u}).catch(()=>{});else window.open('https://t.me/share/url?url='+encodeURIComponent(u)+'&text='+encodeURIComponent(t),'_blank')}
  else if(a==='copy'){try{navigator.clipboard.writeText(link()).then(()=>toast('Havola nusxalandi'))}catch(x){toast(link())}}
  else if(a==='addbot')addBot();
  else if(a==='rm'){const p=R.players[i];if(p&&(p.bot||confirm(p.n+' xonadan chiqarilsinmi?')))ref.child('players/'+i).remove()}
  else if(a==='leave'){if(confirm('Xonadan chiqasizmi?')){leave();render()}}
  else if(a==='show'){SHOW=!SHOW;snd('open');render()}
  else if(a==='act'){if(!R||R.phase!=='night')return;const p=R.players[pid];if(!p||p.out||!my)return;PK={rd:R.round,t:i};sref.child('a/'+pid).set({t:i,rd:R.round});snd('vote');render()}
  else if(a==='vote'){if(!R||R.phase!=='vote')return;const p=R.players[pid];if(!p||p.out)return;const r=ref.child('votes/'+pid);(R.votes&&R.votes[pid]===i)?r.remove():r.set(i);snd('vote')}
  else if(a==='nxt')advance();
  else if(a==='again'){const p={};Object.keys(R.players).forEach(k=>p[k]=R.players[k].bot?{n:R.players[k].n,bot:true}:{n:R.players[k].n});sref.remove();SD={};ref.set({host:R.host,phase:'lobby',round:1,players:p,t:Date.now()})}
});
const sc0=ls('mf_code');
if(ready&&sc0){db.ref('rooms/M'+sc0).get().then(s=>{if(s.exists())listen(sc0);else{ls('mf_code',null);render()}}).catch(render)}else render();
