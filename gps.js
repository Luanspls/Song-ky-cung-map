{ // Định vị GPS, bám dòng sông và báo trước chỗ nguy hiểm. Dùng các hàm mà app.js đưa ra qua KC.
const $=i=>document.getElementById(i),{S,R,n,f1,RC,RT_,RN,KX,KY}=KC,L=R.ll,ds=R.s[1];
const G={on:false,sim:false,watch:null,timer:null,fix:null,sn:null,dir:1,known:false,v:0,last:0,hist:[],follow:true,seen:{},top:null,ack:{},rep:0,lost:false,wl:null};
let T=[];try{T=JSON.parse(localStorage.getItem('kycung-track')||'[]')}catch(e){}
const saveT=()=>{try{localStorage.setItem('kycung-track',JSON.stringify(T.slice(-6000)))}catch(e){}};
const dist=(a,b)=>Math.hypot((a.lon-b.lon)*KX,(a.lat-b.lat)*KY); // km

/* Chiếu điểm lên dòng sông. Có vị trí trước thì ưu tiên chỗ gần theo dòng, tránh nhảy qua khúc uốn bên cạnh. */
function snapR(p,prev){let b=null;for(let i=0;i<n-1;i++){const ax=L[i][0]*KX,ay=L[i][1]*KY,bx=L[i+1][0]*KX-ax,by=L[i+1][1]*KY-ay,px=p.lon*KX-ax,py=p.lat*KY-ay,t=Math.max(0,Math.min(1,(px*bx+py*by)/(bx*bx+by*by||1))),d=Math.hypot(px-t*bx,py-t*by),s=R.s[i]+t*(R.s[i+1]-R.s[i]),c=d+(prev==null?0:Math.min(1.5,Math.abs(s-prev)*.05));if(!b||c<b.c)b={c,d,s,i:t>.5?i+1:i}}return b}

/* Chỗ nguy hiểm phía trước theo chiều đi */
function scan(s,dir,max=15){const i0=G.sn.i,act=KC.calc(i0,S.m).w.filter(w=>w.l>2),had=new Set(act.map(w=>w.t)),out=[];
 for(let i=i0+dir;i>=0&&i<n;i+=dir){const d=(R.s[i]-s)*dir;if(d>max)break;if(d<0)continue;const past=KC.DAMS.filter(q=>(q.k-s)*dir<0).map(q=>q.t.toLowerCase());for(const w of KC.calc(i,S.m).w)if(w.l>2&&!had.has(w.t)&&!past.some(q=>w.t.toLowerCase().includes(q))){had.add(w.t);out.push({t:w.t,d:w.d,l:w.l,km:d,s:R.s[i]})}}return{act,out}}

/* Âm thanh, rung, giọng nói. iPhone chỉ cho phát tiếng sau một cú chạm, và tắt tiếng mỗi khi ứng dụng xuống nền. */
let alarmH='';let ac=null,stale=false,primed=false,sayT=0,sayU=null;
const voices=()=>{try{return speechSynthesis.getVoices()}catch(e){return[]}},voice=()=>voices().find(v=>/^vi/i.test(v.lang))||null;
function audio(){ // chỉ gọi trong lúc người dùng chạm
 try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){} // vẫn kêu khi iPhone gạt im lặng
 try{if(ac&&(stale||ac.state==='closed')){const o=ac;ac=null;o.close?.().catch?.(()=>{})}stale=false;ac??=new(window.AudioContext||window.webkitAudioContext)();if(ac.state!=='running')ac.resume()?.catch?.(()=>{});const b=ac.createBufferSource();b.buffer=ac.createBuffer(1,1,22050);b.connect(ac.destination);b.start(0)}catch(e){}
 if(!primed&&S.voi)try{speechSynthesis.resume();const u=new SpeechSynthesisUtterance(' ');u.volume=0;speechSynthesis.speak(u);primed=true}catch(e){}
 G.mute=false}
function beep(l){if(!S.snd)return;try{navigator.vibrate?.(l>3?[400,120,400,120,700]:[250,120,250])}catch(e){}if(!ac)return;try{if(ac.state!=='running')ac.resume()?.catch?.(()=>{});const t=ac.currentTime+.03;for(let j=0;j<(l>3?5:2);j++){const o=ac.createOscillator(),g=ac.createGain();o.type='square';o.frequency.value=l>3?(j%2?1250:900):880;g.gain.setValueAtTime(.0001,t+j*.28);g.gain.exponentialRampToValueAtTime(.35,t+j*.28+.02);g.gain.exponentialRampToValueAtTime(.0001,t+j*.28+.23);o.connect(g);g.connect(ac.destination);o.start(t+j*.28);o.stop(t+j*.28+.25)}}catch(e){}}
function say(t){if(!S.voi)return;const v=voice();if(!v&&(voices().length||!KC.IOS))return;clearTimeout(sayT);try{const u=sayU=new SpeechSynthesisUtterance(t);if(v)u.voice=v;u.lang=v?v.lang:'vi-VN';u.rate=.98;speechSynthesis.cancel();sayT=setTimeout(()=>{try{speechSynthesis.resume();speechSynthesis.speak(u)}catch(e){}},S.snd?900:120)}catch(e){}}
const short=d=>{const p=d.split('. ');let o='';for(const x of p){if((o+x).length>150)break;o+=(o?'. ':'')+x}return o||p[0].slice(0,150)};
const dtx=k=>k<1?Math.round(k*1000/50)*50+' m':f1(k)+' km';

function alarms(){const s=G.sn.s,{act,out}=scan(s,G.dir),c=act.map(w=>({t:w.t,d:w.d,l:w.l,km:0,g:3}));
 for(const o of out){const eta=G.v>.2?o.km*1000/G.v/60:99;if(o.km<=S.warn||eta<=8)c.push({...o,g:o.km<=.5?2:1})}
 for(const x of c){const e=G.seen[x.t]??={g:0};e.s=s}for(const k in G.seen)if(Math.abs(G.seen[k].s-s)>1.5){delete G.seen[k];delete G.ack[k]}
 c.sort((a,b)=>b.l-a.l||a.km-b.km);
 const fresh=c.filter(x=>x.g>G.seen[x.t].g),now=Date.now();
 // ưu tiên: điều mới phát sinh, sau đó là mức Không đi chưa được xác nhận
 let x=fresh[0];if(x&&c.some(q=>q.l>x.l&&!G.ack[q.t]))x=null; // không để điều nhẹ hơn che mất cảnh báo nặng
 for(const y of c)G.seen[y.t].g=Math.max(G.seen[y.t].g,y.g);
 if(x){delete G.ack[x.t];G.top=x;G.rep=now;beep(x.l);say((x.l>3?'Nguy hiểm. ':'Chú ý. ')+(x.g===3?'Đang ở khu vực: ':'Còn '+(x.km<1?Math.max(50,Math.round(x.km*20)*50)+' mét':f1(x.km)+' ki lô mét')+' tới: ')+x.t+'. '+short(x.d))}
 else{const y=c.find(q=>!G.ack[q.t]&&(q.l>3||q.t===G.top?.t))||c.find(q=>!G.ack[q.t])||null;G.top=y;if(y&&y.l>3&&y.g>1&&now-G.rep>15000){G.rep=now;beep(4)}}
 banner();next(act,out)}
function banner(){const x=G.top,e=$('alarm');if(!x||!G.on){e.hidden=true;alarmH='';return}e.hidden=false;e.classList.toggle('hot',x.l>3);e.style.setProperty('--c',RC[x.l]);e.style.setProperty('--t',RT_[x.l]);const m=x.km<1;
 const t=`<div class="n">${x.g===3?'Tại đây':m?Math.max(50,Math.round(x.km*20)*50):f1(x.km)}<small>${x.g===3?'':(m?'mét':'km')}</small></div><div><b>${KC.esc(x.t)}</b><p>${KC.esc(short(x.d))}</p></div><button id="aOk">Đã rõ</button>`;if(t===alarmH)return;e.innerHTML=alarmH=t;if(x.g===3)e.querySelector('.n').style.fontSize='17px'}
$('alarm').onclick=e=>{if(e.target.id==='aOk'&&G.top){G.ack[G.top.t]=1;G.top=null;try{speechSynthesis.cancel()}catch(x){}banner()}};
function next(act,out){if(S.tab!=='nav')return;$('gNext').innerHTML=(act.length||out.length)?[...act.map(w=>({...w,km:0})),...out.slice(0,6)].map(o=>`<li style="--c:${RC[o.l]}"><i></i><span><b>${o.km?dtx(o.km)+(G.v>.2?', khoảng '+Math.max(1,Math.round(o.km*1000/G.v/60))+' phút':''):'Tại đây'}: ${KC.esc(o.t)}</b><br>${KC.esc(short(o.d))}</span></li>`).join(''):'<li><span></span><span>Không có chỗ mức Nguy hiểm trong 15 km tới.</span></li>'}

/* Nhận một điểm định vị */
function fix(p){const now=p.t||Date.now();
 if(G.fix&&!p.manual){const dt=(now-G.fix.t)/1000,d=dist(p,G.fix)*1000;if(!p.sim&&dt>0&&d/dt>30&&d>200){if((G.skip=(G.skip||0)+1)<4)return;G.hist=[];G.known=false}G.skip=0;const v=d/(dt||1)>30&&!p.sim?0:p.speed!=null&&p.speed>=0?p.speed:dt>0?d/dt:0;G.v=G.v*.6+v*.4}else G.v=p.speed||0;
 G.fix={...p,t:now};G.last=Date.now();G.lost=false;G.sn=snapR(p,G.sn&&!p.manual?G.sn.s:null);
 G.hist.push({t:now,s:G.sn.s});while(G.hist.length>2&&now-G.hist[0].t>90000)G.hist.shift();G.far=G.sn.d>25;const m=G.sn.s-G.hist[0].s;if(Math.abs(m)>.06){const d=Math.sign(m);if(d!==G.dir||!G.known){G.dir=d;G.known=true;G.seen={}}}
 G.river=G.sn.d*1000<=600+(p.acc||0);
 if(!p.sim&&!p.manual){const q=T[T.length-1];if(!q||(now-q[2]>4000&&dist(p,{lat:q[0],lon:q[1]})>.015)){T.push([+p.lat.toFixed(6),+p.lon.toFixed(6),now]);if(T.length%8===0)saveT()}}
 if(G.far){G.top=null;KC.setMe(null);banner();KC.hud();nav();return}
 const k0=S.k;S.k=G.sn.i;KC.setMe({lat:p.lat,lon:p.lon,acc:p.acc||0,dir:G.dir});
 if(G.follow&&S.view==='map'){const q=KC.meV(p);if(G.first||KC.dist()>60){G.first=false;KC.near(S.k,q,16)}else KC.slide(q)}
 if(k0!==S.k){KC.prof();if(S.tab==='here')KC.here()}
 if(G.river&&(p.acc||0)<=150)alarms();else{G.top=null;banner();$('gNext').innerHTML=''}
 KC.hud();nav()}

/* Dòng tóm tắt trên bảng kéo */
KC.setHud(h=>{if(G.on&&G.mute)return`<div class="l" style="--c:#d99a00;--t:#231a00">Còi<small>tắt</small></div><div><b>Chạm màn hình để bật lại còi</b><span>Điện thoại đã tắt tiếng khi ứng dụng chạy nền</span></div>`;if(!G.on||!G.fix)return G.on?`<div class="l" style="--c:#1667c5;--t:#fff">GPS</div><div><b>Đang tìm vệ tinh</b><span>Ra chỗ thoáng, chờ tối đa một phút</span></div>`:null;
 const p=G.fix,al=G.lost||(p.acc||0)>150;if(al)return`<div class="l" style="--c:#9c1137;--t:#fff">!</div><div><b>${G.lost?'Mất tín hiệu GPS':'Tín hiệu GPS yếu'}</b><span>${G.lost?'Vị trí cuối: km '+f1(G.sn.s):KC.IOS&&p.acc>900?'Bật Vị trí chính xác cho Trang web Safari trong Cài đặt':'Sai số '+Math.round(p.acc)+' m, tạm ngừng cảnh báo'}</span></div>`;
 if(!G.river||G.far)return`<div class="l" style="--c:#5b6f68;--t:#fff">${f1(G.v*3.6,0)}<small>km/h</small></div><div><b>Không ở trên sông</b><span>Cách dòng Kỳ Cùng ${dtx(G.sn.d)}, gần km ${f1(G.sn.s)}</span></div>`;
 const o=scan(G.sn.s,G.dir).out[0];return`<div class="l" style="--c:${RC[h.l]};--t:${RT_[h.l]}">${f1(G.v*3.6)}<small>km/h</small></div><div><b>Km ${f1(G.sn.s)}, ${RN[h.l].toLowerCase()}${G.sim?' (chạy thử)':''}</b><span>${o?'Còn '+dtx(o.km)+': '+KC.esc(o.t):(G.dir>0?'Đang xuôi dòng':'Đang ngược dòng')}</span></div>`});

/* Bật, tắt */
const msg=t=>$('gMsg').textContent=t;
async function wake(){try{G.wl=await navigator.wakeLock.request('screen');G.noWake=false}catch(e){G.wl=null;if(!document.hidden)G.noWake=true}nav()}
const live=()=>G.on&&!G.sim&&G.watch!=null;
/* Xuống nền rồi quay lại: iPhone ngừng định vị, nhả khóa màn hình và tắt tiếng, nên phải bật lại cả ba. */
let hidAt=0;function hide(){hidAt=Date.now();stale=true;primed=false;saveT()}
function back(){if(!G.on||!hidAt)return;hidAt=0;if(live()){G.last=Date.now();watch();wake()}if(!S.snd&&!S.voi)return;if(KC.IOS){G.mute=true;KC.hud()}else{stale=false;ac?.resume?.().catch?.(()=>{})}}
document.addEventListener('visibilitychange',()=>document.hidden?hide():back());addEventListener('pagehide',hide);addEventListener('pageshow',e=>{if(e.persisted)back()});
for(const t of['touchend','click'])document.addEventListener(t,()=>{if(!G.on)return;const m=G.mute;if(m||stale||!ac||ac.state!=='running')audio();if(live()&&(!G.wl||G.wl.released)&&!G.noWake)wake();if(m){KC.hud();setTimeout(()=>{if(G.on&&S.snd&&ac&&ac.state!=='running'&&(G.tries=(G.tries||0)+1)<4){G.mute=true;KC.hud()}else G.tries=0},600)}},{capture:true,passive:true});
const btn=()=>{$('gOn').textContent=G.on&&!G.sim?'Tắt GPS':'Bật GPS';$('gSim').textContent=G.sim?'Dừng chạy thử':'Chạy thử không cần GPS';$('fGps').dataset.s=G.on?(G.follow?'on':'free'):''};
function reset(){KC.stop();hidAt=0;Object.assign(G,{mute:false,noWake:false,fix:null,sn:null,dir:1,known:false,v:0,hist:[],seen:{},ack:{},top:null,follow:true,first:true,lost:false,last:Date.now()})}
function off(){if(G.watch!=null)navigator.geolocation.clearWatch(G.watch);clearInterval(G.timer);G.watch=G.timer=null;G.on=G.sim=G.mute=false;G.top=null;clearTimeout(sayT);try{if(navigator.audioSession)navigator.audioSession.type='auto'}catch(e){}try{G.wl?.release()}catch(e){}G.wl=null;try{speechSynthesis.cancel()}catch(e){}saveT();KC.setMe(null);banner();btn();KC.hud();nav()}
const WHY=window.claude?'Khung xem của Claude không cho trang dùng GPS. Hãy dùng bản cài lên điện thoại, chạy từ địa chỉ web của bạn. Ở đây bạn vẫn chạy thử được, hoặc dán tọa độ ở cuối mục này.':KC.IOS?'iPhone đang chặn vị trí. Mở Cài đặt, vào Quyền riêng tư và bảo mật, Dịch vụ định vị: bật lên, chọn Trang web Safari, đặt Khi dùng ứng dụng và bật Vị trí chính xác. Nếu mở từ biểu tượng trên màn hình chính vẫn bị chặn, hãy mở địa chỉ này trong Safari.':'Chưa được phép dùng vị trí. Mở cài đặt trình duyệt, cho phép trang này dùng Vị trí rồi bật lại.';
function watch(){if(G.watch!=null)navigator.geolocation.clearWatch(G.watch);G.rw=Date.now();
 G.watch=navigator.geolocation.watchPosition(q=>{const t=Math.abs(q.timestamp-Date.now())<36e5?q.timestamp:Date.now();fix({lat:q.coords.latitude,lon:q.coords.longitude,acc:q.coords.accuracy,speed:q.coords.speed,t})},e=>{if(e.code===1){off();fail(WHY)}else if(!G.fix)KC.hud()},{enableHighAccuracy:true,maximumAge:1000,timeout:30000})}
function start(){if(G.on)off();audio();if(!('geolocation'in navigator)||!isSecureContext){fail(isSecureContext?'Trình duyệt này không có GPS.':'GPS chỉ chạy khi trang mở bằng https. Hãy cài trang lên máy chủ có chứng chỉ https.');return}
 $('gNote').textContent='Đang bật. Đặt điện thoại ở chỗ thoáng, trong túi chống nước, để màn hình luôn sáng.';$('gNote').style.color='';
 reset();G.on=true;btn();KC.hud();msg('');wake();if(S.view!=='map')KC.view('map');
 watch();
 G.timer=setInterval(()=>{if(document.hidden)return;if(G.fix&&Date.now()-G.last>12000&&Date.now()-G.rw>15000)watch();if(G.fix&&!G.lost&&Date.now()-G.last>20000){G.lost=true;G.top=null;banner();beep(3);say('Mất tín hiệu GPS');KC.hud()}},2000)}
function fail(t){$('gNote').textContent=t;$('gNote').style.color='var(--acc)';KC.tab('nav');KC.snap('half');btn()}
function sim(){if(G.sim){off();return}if(G.on)off();audio();let s=R.s[S.k];const v=KC.BOATS[S.boat].go+.4,X=20,end=R.s[KC.VN];if(s>=end-.5)s=0;reset();G.on=G.sim=true;btn();if(S.view!=='map')KC.view('map');KC.snap('peek');
 const step=()=>{s+=v*X*.5/1000;if(s>=end){off();return}const i=Math.min(n-2,Math.floor(s/ds)),t=(s-R.s[i])/ds,j=()=>(Math.random()-.5)*.00012;fix({lat:L[i][1]+(L[i+1][1]-L[i][1])*t+j(),lon:L[i][0]+(L[i+1][0]-L[i][0])*t+j(),acc:9,speed:v,t:Date.now(),sim:true})};step();G.timer=setInterval(step,500)}
$('gOn').onclick=()=>G.on&&!G.sim?off():start();$('gSim').onclick=sim;
$('fGps').onclick=()=>{if(!G.on)start();else if(G.fix&&!G.far){G.follow=true;btn();KC.near(S.k,KC.meV(G.fix),16)}};
KC.unfollow=()=>{if(G.on){G.follow=false;btn()}};KC.onGrab(KC.unfollow);

/* Mục Dẫn đường */
const here=()=>G.fix&&!G.sim?{la:G.fix.lat,lo:G.fix.lon,g:true}:{la:L[S.k][1],lo:L[S.k][0]};
function nav(){if(S.tab!=='nav')return;const p=G.fix,h=here();if(G.on&&G.noWake&&!G.sim){$('gNote').textContent='Máy này không tự giữ màn hình sáng được. Vào Cài đặt, Màn hình và độ sáng, Tự động khóa, chọn Không, vì khi khóa màn hình sẽ ngừng định vị và cảnh báo.';$('gNote').style.color='var(--acc)'}
 $('gFig').innerHTML=p?[[f1(G.v*3.6)+' km/h','tốc độ thuyền'],['Km '+f1(G.sn.s),'vị trí trên sông'],['± '+Math.round(p.acc||0)+' m','sai số GPS'],[G.known?(G.dir>0?'Xuôi':'Ngược'):'Chưa rõ','chiều đi'],[Math.round(G.sn.d*1000)+' m','cách tim sông bản đồ'],[(R.names[R.adm[S.k][0]]||R.names[R.adm[S.k][2]]||'Trung Quốc').replace(/^(Xã|Phường) /,''),'xã, phường']].map(x=>`<div><strong>${x[0]}</strong>${x[1]}</div>`).join(''):'';
 if(!p)$('gNext').innerHTML='<li><span></span><span>Bật GPS hoặc chạy thử để xem.</span></li>';
 $('sos').textContent=(h.g?'Vị trí của bạn: ':'Chưa có GPS. Km đang chọn: ')+h.la.toFixed(5)+', '+h.lo.toFixed(5);
 let km=0;for(let i=1;i<T.length;i++)if(T[i][2]-T[i-1][2]<6e5)km+=dist({lat:T[i][0],lon:T[i][1]},{lat:T[i-1][0],lon:T[i-1][1]});
 $('trk').textContent=T.length?`${f1(km)} km, ${T.length} điểm, lưu trong điện thoại này.`:'Chưa có. Ứng dụng tự ghi khi GPS bật.';$('pinB').textContent=h.g?'Ghim vị trí GPS':'Ghim km đang chọn'}
KC.nav=()=>{nav();pins();sets()};
if(KC.IOS&&!window.claude&&!navigator.standalone){$('inst').hidden=false;$('inst').innerHTML='<b>Cài lên iPhone.</b> Trong Safari, bấm nút Chia sẻ rồi chọn “Thêm vào MH chính”. Cài xong hãy ghim điểm và ghi hành trình trong ứng dụng đã cài, vì Safari có thể tự xóa dữ liệu của trang lâu ngày không mở.'}
try{navigator.storage?.persist?.().catch(()=>{})}catch(e){}
if(!navigator.vibrate)$('sndL').textContent='Tiếng còi (máy này không rung được từ trang web)';
$('hear').onclick=()=>{audio();const s=S.snd;S.snd=true;beep(4);S.snd=s;if(S.voi)setTimeout(()=>say('Chú ý. Đây là giọng đọc cảnh báo'),700)};
function pins(){$('pinL').innerHTML=S.pins.map((p,i)=>`<li style="display:flex;align-items:center;gap:10px"><span style="flex:1">Km ${f1(p.k)}: ${KC.esc(p.t)}</span><button class="btn" data-del="${i}" aria-label="Xóa điểm ghim ${KC.esc(p.t)}">Xóa</button></li>`).join('')}
const redo=()=>{KC.levels();KC.colorRiver();KC.prof();KC.hud();KC.drawPins();KC.store();pins()};
$('pinB').onclick=()=>{const h=here(),q=snapR({lat:h.la,lon:h.lo},G.sn?.s);S.pins.push({t:$('pinT').value,la:h.la,lo:h.lo,k:q.s,z:R.z[q.i]});redo();msg('Đã ghim '+$('pinT').value.toLowerCase()+' ở km '+f1(q.s)+'.')};
$('pinL').onclick=e=>{const d=e.target.dataset.del;if(d!=null){S.pins.splice(+d,1);redo()}};
$('trkC').onclick=()=>{if($('trkC').dataset.y){T=[];saveT();delete $('trkC').dataset.y;$('trkC').textContent='Xóa hành trình';nav()}else{$('trkC').dataset.y=1;$('trkC').textContent='Chạm lần nữa để xóa'}};
$('trkS').onclick=async()=>{const x=`<?xml version="1.0" encoding="UTF-8"?>\n<gpx version="1.1" creator="Song Ky Cung 3D" xmlns="http://www.topografix.com/GPX/1/1">\n${S.pins.map(p=>`<wpt lat="${p.la}" lon="${p.lo}"><name>${KC.esc(p.t)}</name></wpt>`).join('\n')}\n<trk><name>Hành trình sông Kỳ Cùng</name><trkseg>${T.map(q=>`<trkpt lat="${q[0]}" lon="${q[1]}"><time>${new Date(q[2]).toISOString()}</time></trkpt>`).join('')}</trkseg></trk>\n</gpx>`;try{if(await KC.saveFile('hanh-trinh-ky-cung.gpx',x)===false)return;msg('Đã xuất hành trình và các điểm ghim.')}catch(e){msg('Chưa xuất được tệp.')}};
$('sosC').onclick=async()=>{const h=here(),t=`Cần cứu nạn trên sông Kỳ Cùng, Lạng Sơn. Tọa độ ${h.la.toFixed(5)}, ${h.lo.toFixed(5)} (km ${f1(R.s[S.k])}). https://maps.google.com/?q=${h.la.toFixed(5)},${h.lo.toFixed(5)}`;try{await navigator.clipboard.writeText(t);msg('Đã chép tọa độ. Dán vào tin nhắn để gửi.')}catch(e){msg(t)}};
$('manB').onclick=()=>{const m=$('man').value.match(/(-?\d{1,3}[.,]\d+)[^\d-]+(-?\d{1,3}[.,]\d+)/);if(!m){msg('Chưa đọc được. Nhập dạng 21.8505, 106.7580.');return}let a=+m[1].replace(',','.'),b=+m[2].replace(',','.');if(a>90)[a,b]=[b,a];if(a<20.8||a>23||b<105.5||b>108){msg('Tọa độ này nằm ngoài vùng sông Kỳ Cùng.');return}
 if(G.on)off();audio();reset();G.on=true;fix({lat:a,lon:b,acc:0,manual:true});msg(G.river?'Vị trí ở km '+f1(G.sn.s)+'.':'Điểm này cách sông '+dtx(G.sn.d)+'.');KC.snap('half')};
function sets(){$('warn').value=S.warn;$('warnv').textContent=f1(S.warn)+' km';$('oSnd').checked=S.snd;$('oVoi').checked=S.voi;$('voiN').textContent=voice()||(KC.IOS&&!voices().length)?'':'Máy này chưa có giọng đọc tiếng Việt, ứng dụng chỉ dùng còi, rung và chữ lớn.'}
$('warn').oninput=e=>{S.warn=+e.target.value;$('warnv').textContent=f1(S.warn)+' km';G.seen={};KC.store()};$('oSnd').onchange=e=>{S.snd=e.target.checked;audio();if(S.snd)beep(3);KC.store()};$('oVoi').onchange=e=>{S.voi=e.target.checked;audio();if(S.voi)say('Đã bật giọng nói cảnh báo');KC.store()};
try{speechSynthesis.onvoiceschanged=sets}catch(e){}setTimeout(sets,1500);
addEventListener('pagehide',saveT);sets();btn();if(S.tab==='nav')KC.nav();
KC.G=G;KC.fix=fix;
}
