/* ===== CALCIO: motore di pixel-calcio-arcade dentro Cronache (ui type 'calcio') ===== */
(function(){
const SKIN=['#f1c9a5','#e0a97c','#c88a60','#a56b43','#6e4529'],HAIR=['#2a1e16','#5a3a22','#c9a24a','#b0302a','#d8d8d8','#1a1a28'];
const hex=n=>'#'+('000000'+(n>>>0).toString(16)).slice(-6);
const HB={held:{a:false,b:false}};
function bind(id,k){const el=document.getElementById(id);if(!el||el.__cb)return;el.__cb=1;
 const dn=()=>{HB.held[k]=true},up=()=>{HB.held[k]=false};
 el.addEventListener('touchstart',dn,{passive:true});el.addEventListener('touchend',up);el.addEventListener('touchcancel',up);
 el.addEventListener('mousedown',dn);addEventListener('mouseup',up)}
addEventListener('keydown',e=>{if(e.key==='z'||e.key===' '||e.key==='Enter')HB.held.a=true;if(e.key==='x')HB.held.b=true;if(e.key==='Shift')HB.held.s=true});
addEventListener('keyup',e=>{if(e.key==='z'||e.key===' '||e.key==='Enter')HB.held.a=false;if(e.key==='x')HB.held.b=false;if(e.key==='Shift')HB.held.s=false});
function mkTeam(o,seed){return PCA.makeTeam({id:o.id,name:o.name,short:o.short,colors:o.colors,pattern:o.pattern||'plain',stars:o.stars||3},seed)}
window.calcioNew=function(opt,res){bind('ba','a');bind('bb','b');
 const home=mkTeam(opt.home,opt.seed||7),away=opt.away.id&&PCA.TEAMS.find(t=>t.id===opt.away.id&&!opt.away.name)?PCA.TEAMS.find(t=>t.id===opt.away.id):mkTeam(opt.away,(opt.seed||7)+3);
 if(opt.names&&opt.names.length)opt.names.forEach((n,i)=>{if(home.players[i]&&n)home.players[i].name=n});
 const sim=new PCA.MatchSim({home,away,pitch:PCA.PITCHES[opt.pitch||'stadio'],difficulty:opt.diff||'normale',durationSec:opt.sec||75,powerUps:false,goldenGoal:!!opt.golden,humanTeam:0,seed:opt.seed||7,specials:false});
 return {type:'calcio',res,sim,home,away,cam:{x:420,y:240},t:0,end:0,msg:'',msgT:0,lastScore:[0,0],opt,paused:false,fwd:0}};
function inp(){const j=IN.joy,h=IN.held;let x=(h.right?1:0)-(h.left?1:0)+j.x,y=(h.down?1:0)-(h.up?1:0)+j.y;const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}
 return {mx:x,my:y,shoot:HB.held.a,pass:HB.held.b,sprint:l>.92||!!HB.held.s}}
window.calcioUpdate=function(u,dt){const s=u.sim;u.t+=dt;IN.pressed.clear();
 if(IN.tap&&IN.tap.x>W-34&&IN.tap.y<16){IN.tap=null;u.paused=true;ask('Partita in pausa',['Riprendi','Abbandona (sconfitta)']).then(c=>{u.paused=false;if(c===1){const i=ui.indexOf(u);if(i>=0)ui.splice(i,1);u.res({win:false,score:[s.score[0],s.score[1]],forfeit:true,scorers:s.scorers})}})}
 IN.tap=null;if(u.paused)return;
 if(s.phase==='end'){u.end+=dt;if(u.end>2.2){const i=ui.indexOf(u);if(i>=0)ui.splice(i,1);u.res({win:s.score[0]>s.score[1],draw:s.score[0]===s.score[1],score:[s.score[0],s.score[1]],stats:s.stats,scorers:s.scorers});return}}
 else{const n=Math.max(1,Math.round(dt*60/2));for(let k=0;k<2;k++)s.update(dt/2,inp())}
 for(const e of s.events)if(e.type==='goal'){u.msg=(e.team===0?'GOL! ':'GOL avversario ')+(e.scorer||'');u.msgT=2.2}
 s.events.length=0;
 if(s.score[0]!==u.lastScore[0]||s.score[1]!==u.lastScore[1]){u.lastScore=[s.score[0],s.score[1]];if(!u.msgT){u.msg='GOL!';u.msgT=2.2}}
 if(u.msgT>0)u.msgT-=dt;
 const b=s.ball;u.cam.x+=(b.x-u.cam.x)*Math.min(1,dt*5);u.cam.y+=(b.y-u.cam.y)*Math.min(1,dt*5)};
window.calcioDraw=function(u){const s=u.sim,sc=.62,vw=W/sc,vh=(H-14)/sc;
 const cx=Math.max(vw/2-20,Math.min(s.W-vw/2+20,u.cam.x)),cy=Math.max(vh/2,Math.min(s.H-vh/2,u.cam.y));
 const ox=W/2-cx*sc,oy=14+(H-14)/2-cy*sc,X=x=>ox+x*sc,Y=y=>oy+y*sc;
 ctx.fillStyle='#0b2a14';ctx.fillRect(0,0,W,H);
 ctx.save();ctx.beginPath();ctx.rect(0,14,W,H-14);ctx.clip();
 for(let i=0;i<14;i++){ctx.fillStyle=i%2?'#2f8a3a':'#38993f';ctx.fillRect(X(i*60),Y(0),60*sc+1,s.H*sc)}
 ctx.strokeStyle='rgba(255,255,255,.85)';ctx.lineWidth=1.2;ctx.strokeRect(X(0),Y(0),s.W*sc,s.H*sc);
 ctx.beginPath();ctx.moveTo(X(s.W/2),Y(0));ctx.lineTo(X(s.W/2),Y(s.H));ctx.stroke();ctx.beginPath();ctx.arc(X(s.W/2),Y(s.H/2),55*sc,0,7);ctx.stroke();
 const gt=s.goalTop,gb=s.goalBottom;
 ctx.strokeRect(X(0),Y(gt-60),110*sc,(gb-gt+120)*sc);ctx.strokeRect(X(s.W-110),Y(gt-60),110*sc,(gb-gt+120)*sc);
 ctx.fillStyle='rgba(255,255,255,.35)';ctx.fillRect(X(-22),Y(gt),22*sc,(gb-gt)*sc);ctx.fillRect(X(s.W),Y(gt),22*sc,(gb-gt)*sc);
 ctx.strokeStyle='#fff';ctx.strokeRect(X(-22),Y(gt),22*sc,(gb-gt)*sc);ctx.strokeRect(X(s.W),Y(gt),22*sc,(gb-gt)*sc);
 const ps=s.players.slice().sort((a,b)=>a.y-b.y),hum=s.humanTeam===null?null:s.teams[s.humanTeam][s.humanIdx];
 for(const p of ps){if(p.out>0)continue;const T=p.team===0?u.home:u.away,col=T.colors,x=X(p.x),y=Y(p.y);
  ctx.fillStyle='rgba(0,0,0,.28)';ctx.beginPath();ctx.ellipse(x,y+3.5,4.2,1.9,0,0,7);ctx.fill();
  const lk=p.def.look||{},sk=SKIN[lk.skin%5]||SKIN[1],hr=HAIR[lk.hair%6]||HAIR[0];
  const sl=Math.sin(p.runPhase*1.2)*1.6,down=p.state==='slide'||p.state==='dive';
  const shirt=p.isGK?col.gk:col.shirt;
  if(down){ctx.save();ctx.translate(x,y);ctx.rotate(p.facing>1.57||p.facing<-1.57?Math.PI/2:-Math.PI/2);ctx.fillStyle=hex(shirt);ctx.fillRect(-2.5,-3,5,6);ctx.fillStyle=sk;ctx.fillRect(-2,-5.5,4,3);ctx.restore();continue}
  ctx.fillStyle=hex(col.socks);ctx.fillRect(x-2.4,y+1+sl*.3,1.7,3);ctx.fillRect(x+.7,y+1-sl*.3,1.7,3);
  ctx.fillStyle=hex(col.shorts);ctx.fillRect(x-2.5,y-.5,5,2.2);
  ctx.fillStyle=hex(shirt);ctx.fillRect(x-3,y-4,6,4.2);
  if(!p.isGK&&T.pattern!=='plain'){ctx.fillStyle=hex(col.shirt2);if(T.pattern==='stripes')for(let k=-2;k<=2;k+=2)ctx.fillRect(x+k-.5,y-4,1,4.2);else if(T.pattern==='hoops'){ctx.fillRect(x-3,y-3,6,1);ctx.fillRect(x-3,y-1,6,1)}else if(T.pattern==='half')ctx.fillRect(x,y-4,3,4.2);else{ctx.fillRect(x-3,y-3,2,1);ctx.fillRect(x-1,y-2,2,1);ctx.fillRect(x+1,y-1,2,1)}}
  ctx.fillStyle=sk;ctx.fillRect(x-2,y-7,4,3.4);ctx.fillStyle=hr;ctx.fillRect(x-2.2,y-7.6,4.4,1.7);
  if(hum&&p===hum){ctx.fillStyle='#ffd23a';ctx.beginPath();ctx.moveTo(x,y-11);ctx.lineTo(x-3,y-14.5);ctx.lineTo(x+3,y-14.5);ctx.fill()}}
 const b=s.ball,bx=X(b.x),by=Y(b.y),bz=(b.z||0)*sc*.9;
 ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(bx,by+1.5,2.6,1.3,0,0,7);ctx.fill();
 ctx.fillStyle=b.fire?'#ff9a2e':'#fff';ctx.beginPath();ctx.arc(bx,by-bz,2.6,0,7);ctx.fill();ctx.strokeStyle='#222';ctx.lineWidth=.6;ctx.stroke();
 ctx.restore();
 ctx.fillStyle='rgba(8,10,20,.9)';ctx.fillRect(0,0,W,14);
 txt(u.home.short+' '+s.score[0]+' - '+s.score[1]+' '+u.away.short,W/2,10,'#fff',9,'center',true);
 const tl=Math.max(0,Math.ceil(s.timeLeft));txt(Math.floor(tl/60)+':'+('0'+(tl%60)).slice(-2),6,10,'#ffd98a',8,'left',true);txt('⏸',W-8,10,'#ffd98a',9,'right',true);
 if(u.msgT>0)txt(u.msg,W/2,H/2-6,'#ffe27a',16,'center',true);
 else if(s.phase==='kickoff'&&u.t<2.5)txt('CALCIO D\'INIZIO',W/2,H/2-6,'#fff',12,'center',true);
 if(s.phase==='end')txt(s.score[0]>s.score[1]?'VITTORIA!':s.score[0]<s.score[1]?'SCONFITTA':'PAREGGIO',W/2,H/2-6,'#ffe27a',16,'center',true);
 if(u.t<5)txt('A = tira   B = passa   (tieni premuto per caricare)',W/2,H-6,'#e8dcc0',7.5,'center',true)};
/* partita(opt): Promise con l'esito */
window.partita=function(opt){return new Promise(res=>{ui.push(calcioNew(opt,res))})};
})();
