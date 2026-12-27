{ // Sông Kỳ Cùng 3D. Dữ liệu nền ở data.js (hằng RIVER).
const $=i=>document.getElementById(i), R=RIVER, n=R.s.length, clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
const f1=(x,d=1)=>x.toLocaleString('vi-VN',{minimumFractionDigits:d,maximumFractionDigits:d});
const css=v=>getComputedStyle(document.documentElement).getPropertyValue(v).trim();
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const RC=['','#1b8f73','#d99a00','#e0561f','#9c1137'], RT_=['#fff','#fff','#231a00','#fff','#fff'], RN=['','Ít rủi ro','Cần chú ý','Nguy hiểm','Không đi'];

/* ---------- Dữ liệu tra cứu ---------- */
const BOATS={be:{n:'Bè mảng tre, luồng',draft:.2,vmax:.9,go:.4},cheo:{n:'Thuyền chèo tay',draft:.3,vmax:1.2,go:.9},sup:{n:'Kayak, ván SUP',draft:.15,vmax:1.4,go:1.2},may:{n:'Thuyền máy nhỏ',draft:.5,vmax:1.9,go:3},khach:{n:'Thuyền chở khách, chở hàng',draft:.8,vmax:2,go:2.6}};
const DAMS=[
 {k:44.3,u:1.5,n:'Đập Bản Lải',t:'Đập hồ thủy lợi Bản Lải',d:'Đập đất cao 47 m chặn ngang sông, mực nước dâng bình thường 303,1 m, chứa 65,61 triệu m³. Mùa lũ hồ xả làm nước hạ du lên rất nhanh.',a:'Lên bờ trước đập ít nhất 1 km, vận chuyển đường bộ qua đập.'},
 {k:112,u:3,n:'Thủy điện Khánh Khê',t:'Đập thủy điện Khánh Khê',d:'Đập trên sông ở xã Khánh Khê, ngay đầu đoạn lòng sông hạ hơn 30 m trong khoảng 10 km theo mô hình độ cao.',a:'Không qua đập. Dừng ở lòng hồ phía trên, đi đường bộ qua cả đoạn dốc phía dưới.',est:1},
 {k:135,u:4,n:'Thủy điện Bản Nhùng',t:'Đập thủy điện Bản Nhùng (Kỳ Cùng 6)',d:'Nhà máy 13 MW, chặn dòng từ 15/11/2023. Dưới chân cửa xả lòng sông sụt sạt nặng, đất đá dồn đống ở bờ trái.',a:'Không qua đập. Phía hạ lưu tránh xa bờ trái và luồng nước cửa xả.',est:1},
 {k:200,u:8,n:'Công trường Tràng Định 2',t:'Công trường thủy điện Tràng Định 2',d:'Đê quai chắn gần nửa lòng sông, dòng chính dồn sang bờ đối diện và chảy nhanh hơn, bờ đang sạt. Dự kiến phát điện 6/2027.',a:'Không đi qua công trường. Hỏi UBND xã Quốc Việt về luồng còn thông.',est:1}];
const RES=[[22.6,44.3,302],[99,112,243],[125,135,0]];
const CONF=[{k:172.5,n:'Sông Bắc Giang',d:'Sông Bắc Giang (114 km, lưu vực 2.670 km²) đổ vào ở Cốc Bao. Phía trên có thủy điện Thác Xăng 20 MW, khi xả nước dồn về đây.'},{k:178.1,n:'Sông Bắc Khê',d:'Sông Bắc Khê (54 km, lưu vực 801 km²) đổ vào ở Khỏn Cà. Đập Bắc Khê 1 phía trên từng vỡ khoảng 5 m ngày 7/10/2025.'}];
const BRIDGES=[{k:89.2,n:'Cầu Mai Pha'},{k:94.6,n:'Cầu Đông Kinh'},{k:95.3,n:'Cầu Kỳ Cùng'}];
const PLACES=[{k:0,n:'Bắc Xa (đầu nguồn)'},{k:21,n:'Đuôi hồ Bản Lải'},{k:44.3,n:'Đập Bản Lải'},{k:46,n:'Dưới đập Bản Lải'},{k:63.8,n:'Lộc Bình'},{k:89.2,n:'Cầu Mai Pha'},{k:95.3,n:'Lạng Sơn, cầu Kỳ Cùng'},{k:101.5,n:'Khánh Khê, đầu hồ'},{k:118,n:'Điềm He'},{k:146.2,n:'Na Sầm'},{k:172.5,n:'Ngã ba sông Bắc Giang'},{k:177.7,n:'Thất Khê'},{k:189.5,n:'Quốc Việt'},{k:210.5,n:'Gần biên giới'}];
const REACH=[[0,22.6,'Thượng nguồn Kiên Mộc','Lòng suối hẹp, nhiều khúc gấp, nước cạn phần lớn năm.'],[22.6,44.3,'Lòng hồ Bản Lải','Mặt nước rộng và sâu, gió và sóng hồ, nhiều gốc cây ngập.'],[44.3,77,'Thung lũng Lộc Bình','Sông uốn khúc giữa đồng ruộng, bãi bồi xen lạch nông.'],[77,104,'Lòng chảo Lạng Sơn','Qua nội thị, nhiều cầu, bờ kè, lũ dồn nhanh.'],[104,118,'Hẻm Khánh Khê','Sông cắt qua núi đá, đoạn dốc nhất của cả tuyến.'],[118,147,'Điềm He, Na Sầm','Dòng quay lên hướng bắc, có đập Bản Nhùng.'],[147,172,'Văn Lãng, Tràng Định','Thung lũng hẹp, khúc cua liên tục.'],[172,190,'Vùng Thất Khê','Nhận hai sông nhánh lớn, nước tăng gần gấp đôi.'],[190,214.2,'Quốc Việt, ra biên giới','Khúc quanh hình cung sang đông, có công trường đập.'],[214.2,257,'Bên Trung Quốc','Chảy tới Long Châu, hợp lưu với sông Bằng Giang.']];
const COM={'Xã Kiên Mộc':['Đình Lập','Bắc Xa, phần còn lại của Bính Xá và Kiên Mộc'],'Xã Khuất Xá':['Lộc Bình','Tam Gia, Khuất Xá'],'Xã Lợi Bác':['Lộc Bình','Sàn Viên, Lợi Bác'],'Xã Na Dương':['Lộc Bình','thị trấn Na Dương, Đông Quan, Tú Đoạn'],'Xã Lộc Bình':['Lộc Bình','thị trấn Lộc Bình, Khánh Xuân, Đồng Bục, Hữu Khánh'],'Xã Thống Nhất':['Lộc Bình','Minh Hiệp, Hữu Lân, Thống Nhất'],'Phường Kỳ Lừa':['Cao Lộc và TP Lạng Sơn','phường Hoàng Văn Thụ, thị trấn Cao Lộc, Hợp Thành, Tân Liên, Gia Cát'],'Phường Đông Kinh':['TP Lạng Sơn','phường Vĩnh Trại, phường Đông Kinh, Yên Trạch, Mai Pha'],'Phường Lương Văn Tri':['TP Lạng Sơn','phường Chi Lăng, Quảng Lạc'],'Phường Tam Thanh':['TP Lạng Sơn','phường Tam Thanh, Hoàng Đồng'],'Xã Khánh Khê':['Văn Quan và Cao Lộc','Xuân Long, Bình Trung, Khánh Khê'],'Xã Điềm He':['Văn Quan','Trấn Ninh, Liên Hội, Điềm He'],'Xã Hoàng Văn Thụ':['Văn Lãng','Hồng Thái, Hoàng Văn Thụ, Tân Mỹ, Nhạc Kỳ, Tân Thanh'],'Xã Na Sầm':['Văn Lãng','thị trấn Na Sầm, Hoàng Việt, Bắc Hùng'],'Xã Văn Lãng':['Văn Lãng','Bắc Việt, Bắc La, Tân Tác, Thành Hòa'],'Xã Tràng Định':['Tràng Định','Đề Thám, Hùng Sơn, Hùng Việt'],'Xã Thất Khê':['Tràng Định','Chi Lăng, Chí Minh, thị trấn Thất Khê'],'Xã Kháng Chiến':['Tràng Định','Trung Thành, Tân Minh, Kháng Chiến'],'Xã Quốc Việt':['Tràng Định','Đào Viên, Quốc Việt']};
const idx=k=>{let i=0;while(i<n-1&&R.s[i+1]<=k)i++;return i};
const VN=idx(214.1);

/* ---------- Trạng thái ---------- */
const IOS=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const S={k:idx(95.3),m:new Date().getMonth(),boat:'cheo',draft:.3,vmax:1.2,scen:'tb',H:null,rel:false,view:'map',tab:'here',cm:'r',bm:'new',ex:5,a:4,b:6,sel:null,flat:false,rt:false,warn:2,snd:true,voi:true,pins:[]};
try{Object.assign(S,JSON.parse(localStorage.getItem('kycung')||'{}'))}catch(e){}
Object.assign(S,window.claude?.hot?.data||{}); S.sel=null;if(!Array.isArray(S.pins))S.pins=[];if(S.view!=='bed')S.view='map';
const store=()=>{try{localStorage.setItem('kycung',JSON.stringify(S))}catch(e){}};
window.claude?.hot?.snapshot?.(()=>S);

/* ---------- Thủy văn ước tính ---------- */
const P=[35.4,33.3,50.3,91.1,159.4,191.3,236,227.6,141.8,78.9,41.4,24.2];
const FR=(()=>{const r=P.map((p,i)=>.5*p+.3*P[(i+11)%12]+.2*P[(i+10)%12]),w=i=>i>4&&i<9,sw=r.reduce((a,x,i)=>a+(w(i)?x:0),0),sd=r.reduce((a,x)=>a+x,0)-sw;return r.map((x,i)=>w(i)?x/sw*.725:x/sd*.275)})();
const resAt=k=>RES.find(r=>k>=r[0]&&k<=r[1]);
function hyd(i,m,mult){
 const A=R.A[i],M=A<1300?20:A<3000?18.5:17,Q=A*M/1000*12*FR[m]*mult,wb=5*A**.39,Qb=.9*A**.75,s=R.sl[i]/1e4;
 let w=wb*clamp((Q/Qb)**.2,.3,1.3),d=(Q*.04/(w*Math.sqrt(s)))**.6,v=Q/(w*d);
 const rs=resAt(R.s[i]);
 if(rs){d=Math.max(d,rs[2]===302?302-R.z[i]+1:1.5+9*(R.s[i]-rs[0])/(rs[1]-rs[0]));w=Math.max(w,wb*1.6);v=Math.max(.05,Q/(w*d))}
 return{Q,wide:w,wb,d,v,shoal:rs?d*.8:d*.65,deep:rs?d*1.2:d*1.45*(1+.25*Math.min(1,Math.abs(R.c[i])/2.4)),res:!!rs,unk:!!rs&&rs[2]!==302,s:R.sl[i]};
}
const mult=()=>({kho:.45,tb:1,mua:8})[S.scen];
function calc(i,m,now=true){
 const flood=now&&S.H>=252,h=hyd(i,m,flood?Math.max(8,mult()):mult()),k=R.s[i],w=[],add=(l,t,d)=>w.push({l,t,d}),rainy=m>4&&m<9;
 if(k>214.2)add(4,'Ngoài lãnh thổ Việt Nam','Đoạn này chỉ để tham khảo địa lý.');
 else if(k>210.5)add(3,'Khu vực biên giới','Liên hệ đồn biên phòng trước khi vào. Dừng trước mốc biên giới.');
 if(now&&S.H>=254)add(4,'Nước trên báo động II','Không đưa phương tiện nào xuống sông.');
 else if(flood)add(3,'Nước trên báo động I','Chỉ di chuyển khi bắt buộc và có lực lượng cứu hộ.');
 if(now&&S.rel)add(k>43.5?4:3,'Hồ đang xả lũ','Rời mặt nước ngay, kéo thuyền lên cao và buộc chắc.');
 for(const d of DAMS){const x=Math.abs(k-d.k);if(x<=1)add(4,d.t,d.a+' '+d.d);else if(x<=d.u)add(3,(d.est?'Gần ':'Sát ')+d.t.replace('Đập ','đập ').replace('Công trường','công trường'),(d.est?'Vị trí đập trên mô hình là ước tính. ':'')+d.a)}
 if(Math.abs(k-130.5)<1.2)add(3,'Cầu dân sinh chìm dưới nước','Cầu xóm Thống Nhất, thôn Song Giang bị hồ Bản Nhùng nhấn chìm từ 25/11/2023. Đi giữa mặt hồ, tránh trục cầu cũ.');
 if(!h.res){
  if(h.shoal<S.draft)add(3,'Cạn hơn mớn nước','Chỗ cạn ước khoảng '+f1(h.shoal)+' m, thuyền chìm '+f1(S.draft,2)+' m. Phải xuống kéo hoặc khiêng qua ngưỡng.');
  else if(h.shoal<S.draft*1.6)add(2,'Dễ chạm đáy','Chỗ cạn ước khoảng '+f1(h.shoal)+' m. Bám lạch sâu, nhấc máy và bánh lái khi qua bãi.');
 }
 const vt=h.v*1.4;
 if(vt>S.vmax)add(3,'Nước chảy quá sức thuyền','Giữa dòng ước '+f1(vt)+' m/s, giới hạn bạn đặt là '+f1(S.vmax)+' m/s.');
 else if(vt>S.vmax*.75)add(2,'Nước chảy nhanh','Giữa dòng ước '+f1(vt)+' m/s. Giữ mũi thuyền xuôi dòng, không quay ngang.');
 if(h.s>22&&!h.res)add(3,'Đoạn dốc, dễ có ghềnh đá','Lòng sông hạ khoảng '+f1(h.s/10)+' m mỗi km. Dừng lại, lên bờ quan sát trước khi qua.');
 else if(h.s>12&&!h.res)add(2,'Lòng sông dốc','Hạ khoảng '+f1(h.s/10)+' m mỗi km, có thể gặp ngưỡng đá và nước xoáy.');
 if(Math.abs(R.c[i])>2.7)add(S.scen==='mua'||flood?3:2,'Khúc cua gấp','Nước ép vào '+(R.c[i]>0?'bờ phải':'bờ trái')+', dễ xoáy và sạt. Vào cua từ phía '+(R.c[i]>0?'bờ trái':'bờ phải')+'.');
 for(const c of CONF)if(Math.abs(k-c.k)<1.3)add(rainy?3:2,'Ngã ba '+c.n.replace('Sông','sông'),c.d+' Nước hai dòng va nhau tạo xoáy và cồn cát ngầm.');
 for(const b of BRIDGES)if(Math.abs(k-b.k)<.35)add(2,b.n,'Nước dồn quanh trụ, rác và cành cây mắc lại. Chọn khoang giữa, giữ thẳng lái.');
 for(const p of S.pins)if(Math.abs(k-p.k)<.35)add(3,p.t+' (bạn đã ghim)','Điểm bạn tự ghim ở km '+f1(p.k)+'. Đi chậm, tránh xa.');
 if(S.scen==='mua')add(3,'Mưa lớn, nước đang lên','Lũ miền núi lên trong vài giờ, mang theo gỗ trôi.');
 else if(rainy)add(2,'Mùa lũ, tháng 6 đến 9','Nước có thể dâng đột ngột sau mưa đầu nguồn. Không neo hoặc ngủ trên bãi thấp.');
 if(h.res&&!w.some(x=>x.l>2))add(1,'Mặt nước hồ, chảy chậm','Coi chừng gió, sóng và gốc cây ngập sát bờ.');
 w.sort((a,b)=>b.l-a.l);h.w=w;h.l=w.length?w[0].l:1;return h;
}

/* ---------- Three.js ---------- */
const KX=Math.cos(22*Math.PI/180)*111.32,KY=110.7,LO=106.87,LA=21.97;
const X=lon=>(lon-LO)*KX,Zz=lat=>-(lat-LA)*KY;
const bin=atob(R.dem),D=new Float32Array(R.NX*R.NY);for(let i=0;i<D.length;i++)D[i]=(bin.charCodeAt(2*i)|bin.charCodeAt(2*i+1)<<8)/10;
const hAt=(lon,lat)=>{const x=clamp((lon-R.W)/(R.E-R.W)*(R.NX-1),0,R.NX-1.001),y=clamp((R.N-lat)/(R.N-R.S)*(R.NY-1),0,R.NY-1.001),i=x|0,j=y|0,a=x-i,b=y-j,o=j*R.NX+i;return(D[o]*(1-a)+D[o+1]*a)*(1-b)+(D[o+R.NX]*(1-a)+D[o+R.NX+1]*a)*b};
const ren=new THREE.WebGLRenderer({canvas:$('gl'),antialias:true,alpha:true});ren.setPixelRatio(Math.min(devicePixelRatio,1.8));
const map=new THREE.Scene(),bed=new THREE.Scene(),cam=new THREE.PerspectiveCamera(38,1,.5,1400),cam2=new THREE.PerspectiveCamera(42,1,.5,900);
const ctl=new THREE.OrbitControls(cam,$('gl')),ctl2=new THREE.OrbitControls(cam2,$('gl'));
for(const c of[ctl,ctl2]){c.enableDamping=!still;c.dampingFactor=.12;c.maxPolarAngle=1.45;c.addEventListener('change',()=>dirty=true)}
ctl.mouseButtons={LEFT:THREE.MOUSE.PAN,MIDDLE:THREE.MOUSE.DOLLY,RIGHT:THREE.MOUSE.ROTATE};ctl.touches={ONE:THREE.TOUCH.PAN,TWO:THREE.TOUCH.DOLLY_ROTATE};ctl.screenSpacePanning=false;ctl.panSpeed=1.15;ctl.rotateSpeed=.7;ctl.maxPolarAngle=1.3;
let wf=1;ctl.addEventListener('change',()=>{if(!boat)return;place();const f=clamp(cam.position.distanceTo(ctl.target)/75,.16,1);if(Math.abs(f/wf-1)>.12){wf=f;for(const m of damM)m.scale.setScalar(clamp(f*1.3,.3,1));pg.children.forEach(m=>m.scale.setScalar(clamp(f*1.3,.35,1)));widen(riv,f);widen(edge,f);foam.material.size=.42*Math.sqrt(f)*f**.3}});ctl.minDistance=3;ctl.maxDistance=520;ctl2.minDistance=18;ctl2.maxDistance=130;ctl2.enabled=false;
let dirty=true,boat=null,me=null;
for(const s of[map,bed]){const h=new THREE.HemisphereLight(0xf4fbff,0x6b6a4c,.72),d=new THREE.DirectionalLight(0xfff3dc,.75);d.position.set(-60,75,-45);s.add(h,d)}
const G=new THREE.Group();map.add(G);G.scale.y=S.ex/1000;
// địa hình + chân đế
const tg=new THREE.BufferGeometry(),NX=R.NX,NY=R.NY,pos=new Float32Array(NX*NY*3),tcol=new Float32Array(NX*NY*3),ind=[];
for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){const o=(j*NX+i)*3;pos[o]=X(R.W+(R.E-R.W)*i/(NX-1));pos[o+1]=D[j*NX+i];pos[o+2]=Zz(R.N-(R.N-R.S)*j/(NY-1));if(i<NX-1&&j<NY-1){const a=j*NX+i;ind.push(a,a+NX,a+1,a+1,a+NX,a+NX+1)}}
tg.setAttribute('position',new THREE.BufferAttribute(pos,3));tg.setAttribute('color',new THREE.BufferAttribute(tcol,3));tg.setIndex(ind);
const terr=new THREE.Mesh(tg,new THREE.MeshLambertMaterial({vertexColors:true}));G.add(terr);
{const e=[];for(let i=0;i<NX;i++)e.push(i);for(let j=1;j<NY;j++)e.push(j*NX+NX-1);for(let i=NX-2;i>=0;i--)e.push((NY-1)*NX+i);for(let j=NY-2;j>=0;j--)e.push(j*NX);
const p=[],q=[];e.forEach((v,i)=>{p.push(pos[v*3],pos[v*3+1],pos[v*3+2],pos[v*3],-900,pos[v*3+2]);if(i){const a=2*i-2;q.push(a,a+1,a+2,a+2,a+1,a+3)}});const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(q);G.add(new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:0x6d5a43,side:THREE.DoubleSide})))}
function normals(){// pháp tuyến theo độ phóng đại đang chọn
 const e=S.ex/1000,N=new Float32Array(NX*NY*3),dx=pos[3]-pos[0],dz=pos[NX*3+2]-pos[2];
 for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){const a=D[j*NX+Math.min(NX-1,i+1)]-D[j*NX+Math.max(0,i-1)],b=D[Math.min(NY-1,j+1)*NX+i]-D[Math.max(0,j-1)*NX+i],o=(j*NX+i)*3;N[o]=-a*e/(2*dx);N[o+1]=1/e*e*1;N[o+2]=-b*e/(2*dz);const l=Math.hypot(N[o],N[o+1],N[o+2]);N[o]/=l;N[o+1]=N[o+1]/l*e;N[o+2]/=l}
 tg.setAttribute('normal',new THREE.BufferAttribute(N,3));dirty=true}
const mixc=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
function tint(){const wet=[.45,.4,.5,.7,.85,1,1,1,.9,.75,.55,.45][S.m],lo=mixc([.74,.70,.50],[.47,.60,.36],wet),mi=mixc([.54,.56,.37],[.24,.42,.27],wet),hi=[.40,.46,.34],top=[.74,.73,.69];
 for(let i=0;i<D.length;i++){const z=D[i];let c=z<300?mixc(lo,mi,clamp((z-110)/190,0,1)):z<750?mixc(mi,hi,(z-300)/450):mixc(hi,top,clamp((z-750)/450,0,1));tcol[i*3]=c[0];tcol[i*3+1]=c[1];tcol[i*3+2]=c[2]}tg.attributes.color.needsUpdate=true;dirty=true}
// dải sông
function ribbon(ll,zf,wf,mat){const p=[],q=[],m=ll.length;for(let i=0;i<m;i++){const a=ll[Math.max(0,i-1)],b=ll[Math.min(m-1,i+1)];let tx=X(b[0])-X(a[0]),tz=Zz(b[1])-Zz(a[1]),l=Math.hypot(tx,tz)||1;tx/=l;tz/=l;const w=wf(i),y=zf(i),x=X(ll[i][0]),z=Zz(ll[i][1]);p.push(x-tz*w,y,z+tx*w,x+tz*w,y,z-tx*w);if(i){const o=2*i-2;q.push(o,o+1,o+2,o+2,o+1,o+3)}}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(q);const me=new THREE.Mesh(g,mat);G.add(me);return me}
function widen(me,f){const a=me.geometry.attributes.position,b=me.userData.p??=a.array.slice();for(let i=0;i<a.count;i+=2){const o=i*3,x=(b[o]+b[o+3])/2,z=(b[o+2]+b[o+5])/2;for(const j of[o,o+3]){a.array[j]=x+(b[j]-x)*f;a.array[j+2]=z+(b[j+2]-z)*f}}a.needsUpdate=true}
const lift=14,riv=ribbon(R.ll,i=>R.z[i]+lift,i=>.28+.27*Math.sqrt(R.A[i]/6660),new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide}));
const edge=ribbon(R.ll,i=>R.z[i]+lift-4,i=>.44+.29*Math.sqrt(R.A[i]/6660),new THREE.MeshBasicMaterial({color:0xffffff,side:THREE.DoubleSide}));
const rcol=new Float32Array(n*6);riv.geometry.setAttribute('color',new THREE.BufferAttribute(rcol,3));
const dens=(l,st=.6)=>{const o=[l[0]];for(let i=1;i<l.length;i++){const a=l[i-1],b=l[i],d=Math.hypot((b[0]-a[0])*KX,(b[1]-a[1])*KY),m=Math.max(1,Math.ceil(d/st));for(let j=1;j<=m;j++)o.push([a[0]+(b[0]-a[0])*j/m,a[1]+(b[1]-a[1])*j/m])}return o};
const wmat=new THREE.MeshBasicMaterial({color:0x2f86a8,side:THREE.DoubleSide});
for(const t of[R.bg,R.bk,[...R.head,R.ll[0]]]){const l=dens(t);ribbon(l,i=>hAt(...l[i])+22,()=>t.length===R.head.length+1?.13:.24,wmat)}
// ranh giới
const lines={new:new THREE.Group(),old:new THREE.Group()},hl=new THREE.Group();G.add(lines.new,lines.old,hl);
const drape=(r,dy)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(dens(r,.9).flatMap(([a,b])=>[X(a),hAt(a,b)+dy,Zz(b)]),3));return g};
const ml=new THREE.LineBasicMaterial({color:0x8e2413}),mo=new THREE.LineBasicMaterial({color:0x5d3a06}),mp=new THREE.LineBasicMaterial({color:0x111111});
for(const k in R.polys)for(const r of R.polys[k])lines.new.add(new THREE.Line(drape(r,28),ml));
for(const k in R.old)for(const r of R.old[k])lines.old.add(new THREE.Line(drape(r,28),mo));
for(const r of R.prov)G.add(new THREE.Line(drape(r,34),mp));
function high(name){hl.clear();S.sel=name;if(name&&R.polys[name])for(const r of R.polys[name]){const l=dens(r,.6);hl.add(ribbon(l,i=>hAt(...l[i])+40,()=>.22,new THREE.MeshBasicMaterial({color:0xc9341d,side:THREE.DoubleSide})))}dirty=true}
// thuyền
const M=(c,o={})=>new THREE.MeshLambertMaterial({color:c,side:THREE.DoubleSide,...o});
function hull(L,B,H){const p=[],q=[],a=18,b=8;for(let i=0;i<=a;i++)for(let j=0;j<=b;j++){const u=i/a*2-1,v=j/b*2-1,w=B/2*Math.pow(1-Math.abs(u)**2.6,.75)+.02*B;p.push(v*w,H*(v*v*.8+.2*v**6)+H*.7*u**4,u*L/2)}for(let i=0;i<a;i++)for(let j=0;j<b;j++){const o=i*(b+1)+j;q.push(o,o+1,o+b+1,o+1,o+b+2,o+b+1)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(q);g.computeVertexNormals();return g}
function boatMesh(t){const g=new THREE.Group();
 if(t==='be'){for(let i=0;i<7;i++){const c=new THREE.Mesh(new THREE.CylinderGeometry(.07,.07,1.6,8),M(i%2?0xc9a24f:0xb58d3c));c.rotation.x=Math.PI/2;c.position.set((i-3)*.14,.05,(i%2)*.04);g.add(c)}for(const z of[-.55,.55]){const c=new THREE.Mesh(new THREE.BoxGeometry(1,.05,.07),M(0x6d4a1e));c.position.set(0,.14,z);g.add(c)}}
 else{const B={sup:[1.5,.36,.12],cheo:[1.7,.55,.2],may:[1.7,.62,.26],khach:[2,.75,.3]}[t];g.add(new THREE.Mesh(hull(...B),M(t==='sup'?0xd63a22:0x7a3f1d)));
  {const v=[],q=[];for(let i=0;i<=18;i++){const u=i/9-1,w=B[1]/2*Math.pow(1-Math.abs(u)**2.6,.75)*.86+.01,y=B[2]*.62+B[2]*.68*u**4;v.push(-w,y,u*B[0]/2,w,y,u*B[0]/2);if(i){const o=2*i-2;q.push(o,o+2,o+1,o+1,o+2,o+3)}}const k=new THREE.BufferGeometry();k.setAttribute('position',new THREE.Float32BufferAttribute(v,3));k.setIndex(q);k.computeVertexNormals();g.add(new THREE.Mesh(k,M(t==='sup'?0xf2e6cf:0xb98a4e)))}
  if(t==='khach'||t==='may'){const r=new THREE.Mesh(new THREE.CylinderGeometry(B[1]*.42,B[1]*.42,B[0]*(t==='khach'?.6:.35),14,1,true,-Math.PI/2,Math.PI),M(0x2f6fb0));r.rotation.x=Math.PI/2;r.rotation.y=Math.PI;r.position.y=B[2]+.05;r.rotation.set(Math.PI/2,Math.PI,0);g.add(r)}}
 const pb=new THREE.Mesh(new THREE.CylinderGeometry(.06,.1,.32,8),M(0xd63a22)),ph=new THREE.Mesh(new THREE.ConeGeometry(.17,.1,14),M(0xefe0b0));pb.position.set(0,.3,.45);ph.position.set(0,.52,.45);g.add(pb,ph);return g}
let boat2=null;const pg=new THREE.Group();map.add(pg);const pin=new THREE.Mesh(new THREE.TorusGeometry(1.5,.16,8,40),new THREE.MeshBasicMaterial({color:0xc9341d}));pin.rotation.x=Math.PI/2;map.add(pin);
// đập trên bản đồ
const damM=[];for(const d of DAMS){const i=idx(d.k),m=new THREE.Mesh(new THREE.BoxGeometry(1.9,1.3,.35),new THREE.MeshLambertMaterial({color:0x9c1137})),a=R.ll[i-1],b=R.ll[i+1];m.position.set(X(R.ll[i][0]),0,Zz(R.ll[i][1]));m.rotation.y=Math.atan2(X(b[0])-X(a[0]),Zz(b[1])-Zz(a[1]));m.userData.i=i;map.add(m);damM.push(m)}
// hạt trôi theo dòng
const NP=170,fg=new THREE.BufferGeometry(),fp=new Float32Array(NP*3),fo=Float32Array.from({length:NP},(_,i)=>i/NP*n);fg.setAttribute('position',new THREE.BufferAttribute(fp,3));const foam=new THREE.Points(fg,new THREE.PointsMaterial({color:0xffffff,size:.42,transparent:true,opacity:.95}));foam.frustumCulled=false;G.add(foam);

function colorRiver(){for(let i=0;i<n;i++){const h=calc(i,S.m);let c;
 if(S.cm==='r')c=new THREE.Color(RC[h.l]);else if(S.cm==='d'){const t=clamp(Math.log(h.deep/.3)/Math.log(20),0,1);c=new THREE.Color('#d8f0ee').lerp(new THREE.Color('#0b3f78'),t)}else c=new THREE.Color('#dff0ff').lerp(new THREE.Color('#7a0f5a'),clamp(h.v/2,0,1));
 if(S.rt){const[a,b]=rtSpan();if(i<a||i>b)c.lerp(new THREE.Color('#c9d2cd'),.82)}
 for(let j=0;j<2;j++)c.toArray(rcol,(i*2+j)*3)}riv.geometry.attributes.color.needsUpdate=true;dirty=true;
 $('key').innerHTML=S.view==='bed'?'':S.cm==='r'?RC.slice(1).map((c,i)=>`<span><i style="background:${c}"></i>${RN[i+1]}</span>`).join(''):S.cm==='d'?'<span><i style="background:#d8f0ee"></i>0,3 m</span><span><i style="background:#6b96b2"></i>1,3 m</span><span><i style="background:#0b3f78"></i>từ 6 m, lạch sâu ước tính</span>':'<span><i style="background:#dff0ff"></i>đứng</span><span><i style="background:#ad80ad"></i>1 m/s</span><span><i style="background:#7a0f5a"></i>từ 2 m/s, ước tính</span>'}

/* ---------- Nhãn ---------- */
const at=k=>R.ll[idx(k)],LB=[];
const lab=(t,ll,p,c,k,v)=>{const e=document.createElement(k==null?'span':'button');e.textContent=t;if(c)e.className=c;if(k!=null)e.onclick=()=>go(idx(k),true);$('lab').append(e);LB.push({e,x:X(ll[0]),z:Zz(ll[1]),y:hAt(...ll),p,v,w:0})};
lab('Nguồn: núi Bắc Xa 1.166 m',R.head[0],1,'',0);lab('Lạng Sơn',at(95.3),0,'',95.3);lab('Lộc Bình',at(63.8),3,'',63.8);lab('Na Sầm',at(146.2),3,'',146.2);lab('Thất Khê',at(177.7),2,'',177.7);lab('Long Châu, hợp lưu Bằng Giang',R.ll[n-1],1,'',256.6);lab('Điềm He',at(118),6,'',118);lab('Ra biên giới',at(214),4,'',214);
for(const d of DAMS)lab(d.n,at(d.k),5,'dam',d.k);lab('Sông Bắc Giang',R.bg[R.bg.length>>1],4,'trib',172.5);lab('Sông Bắc Khê',R.bk[4],4,'trib',178.1);
const cen=rs=>{const r=rs.reduce((a,b)=>a.length>b.length?a:b);const x=r.map(p=>p[0]),y=r.map(p=>p[1]);return[(Math.min(...x)+Math.max(...x))/2,(Math.min(...y)+Math.max(...y))/2]};
for(const k in R.polys)lab(k,cen(R.polys[k]),8,'new',null,'new');for(const k in R.old)lab(k,cen(R.old[k]),7,'old',null,'old');
const v3=new THREE.Vector3(),OV=[$('tools'),$('key'),$('alarm'),...$('fabs').children];
function labels(c,W,H){const vb=$('view').getBoundingClientRect(),put=OV.map(e=>e.getBoundingClientRect()).filter(q=>q.width).map(q=>[q.left-vb.left,q.top-vb.top,q.right-vb.left,q.bottom-vb.top]);if(me){v3.copy(boat.position).project(c);const x=(v3.x+1)/2*W,y=(1-v3.y)/2*H;put.push([x-34,y-30,x+34,y+26])}LB.sort((a,b)=>a.p-b.p);for(const l of LB){const e=l.e;if(S.view!=='map'||(l.v&&l.v!==S.bm)){e.style.visibility='hidden';continue}v3.set(l.x,l.y*S.ex/1000,l.z).project(c);if(!l.w){l.w=e.offsetWidth;l.h=e.offsetHeight}const x=(v3.x+1)/2*W-l.w/2,y=(1-v3.y)/2*H-l.h-8,off=v3.z>1||x<2||y<2||x+l.w>W-2||y+l.h>H-4-shH();if(off||put.some(q=>x<q[2]+4&&x+l.w>q[0]-4&&y<q[3]+2&&y+l.h>q[1]-2)){e.style.visibility='hidden';continue}put.push([x,y,x+l.w,y+l.h]);e.style.visibility='';e.style.transform=`translate(${x}px,${y}px)`}}

/* ---------- Khối lòng sông ---------- */
const BL=new THREE.Group();bed.add(BL);const BT=[];let bedInfo=null,water=null;
const seed=x=>{const s=Math.sin(x*127.1)*43758.5453;return s-Math.floor(s)};
function shape(i){const lo=calc(i,1,false),fl=hyd(i,7,8),h=calc(i,S.m),D0=Math.max(fl.deep,h.deep*1.15,1.2),p=.5+.26*clamp(R.c[i]/2.2,-1,1),hb=h.wb/2*(h.res?1.6:1);
 const f=t=>t<=0||t>=1?0:t<p?Math.sin(Math.PI/2*t/p):Math.sin(Math.PI/2*(1-t)/(1-p));
 return{h,lo,fl,D0,p,hb,bed:x=>D0*(1-Math.pow(f((x+hb)/(2*hb)),.75))}} // độ cao đáy so với chỗ sâu nhất, x<0 là bờ trái
function relief(i){let m=0;for(let a=0;a<12;a++){const r=1.5;m=Math.max(m,hAt(R.ll[i][0]+Math.cos(a/12*6.283)*r/KX,R.ll[i][1]+Math.sin(a/12*6.283)*r/KY)-R.z[i])}return m}
function buildBed(){
 BL.traverse(o=>{o.geometry?.dispose()});BL.clear();const i=S.k,q=shape(i),k=20/q.hb,ve=clamp(9/(q.D0*k),1,12),ky=k*ve,rel=clamp(relief(i),15,260),NXb=72,NZ=54,LZ=74,WX=76,c=clamp(R.c[i],-2.5,2.5),shift=z=>-c*((LZ/2-z)/LZ)**2*11,rock=q.h.s>12&&!q.h.res;
 const y=(xu,z)=>{const x=(xu-shift(z))/k,ax=Math.abs(x),no=(seed(Math.round(xu*2)+Math.round(z*2)*57)-.5);if(ax<q.hb){const bar=q.h.res?0:.12*q.D0*Math.sin(z*.17+S.k)*(1-ax/q.hb);return Math.max(0,q.bed(x)+bar+no*.05*q.D0)*ky}const o=(ax-q.hb)/q.hb;return q.D0*ky+.3+no*.25+Math.max(0,o-.15)**1.25*rel/260*19};
 const p=[],col=[],ix=[],C=new THREE.Color(),sand=new THREE.Color(0xc7a56a),mud=new THREE.Color(0x77603d),stone=new THREE.Color(0x8d8c86),grass=new THREE.Color(0x5e8d3c),wood=new THREE.Color(0x376b38);
 for(let a=0;a<=NZ;a++)for(let b=0;b<=NXb;b++){const x=(b/NXb-.5)*WX,z=(a/NZ-.5)*LZ,h=y(x,z);p.push(x,h,z);const t=h/(q.D0*ky);if(t<1)C.copy(rock?stone:mud).lerp(sand,clamp(t*1.3,0,1));else C.copy(grass).lerp(rel>110?stone:wood,clamp((t-1)*.55,0,.85));C.multiplyScalar(.92+.16*seed(a*91+b));col.push(C.r,C.g,C.b);if(a<NZ&&b<NXb){const o=a*(NXb+1)+b;ix.push(o,o+NXb+1,o+1,o+1,o+NXb+1,o+NXb+2)}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.setIndex(ix);g.computeVertexNormals();BL.add(new THREE.Mesh(g,new THREE.MeshLambertMaterial({vertexColors:true})));
 // mặt cắt phía trước và hai bên
 const z0=LZ/2,B0=-4,fp=[],fi=[],face=(pts,yb,mat)=>{const v=[],t=[];pts.forEach((a,j)=>{v.push(a[0],a[1],a[2],a[0],yb(a),a[2]);if(j){const o=2*j-2;t.push(o,o+1,o+2,o+2,o+1,o+3)}});const u=new THREE.BufferGeometry();u.setAttribute('position',new THREE.Float32BufferAttribute(v,3));u.setIndex(t);BL.add(new THREE.Mesh(u,mat))};
 const earth=new THREE.MeshBasicMaterial({color:0x6d5136,side:THREE.DoubleSide}),fr=[];for(let b=0;b<=NXb;b++){const x=(b/NXb-.5)*WX;fr.push([x,y(x,z0),z0+.01])}face(fr,()=>B0,earth);
 for(const s of[-1,1]){const l=[];for(let a=0;a<=NZ;a++){const z=(a/NZ-.5)*LZ;l.push([s*WX/2,y(s*WX/2,z),z])}face(l,()=>B0,earth)}
 const lv=q.h.deep*ky,wc=S.m>3&&S.m<10?0x9c7d4b:0x4b8f8a;
 const wg=new THREE.PlaneGeometry(WX,LZ,50,50);wg.rotateX(-Math.PI/2);water=new THREE.Mesh(wg,new THREE.MeshPhongMaterial({color:wc,transparent:true,opacity:.66,shininess:90,specular:0x99aaaa}));water.position.y=lv;BL.add(water);
 const wf=[];for(let b=0;b<=300;b++){const x=(b/300-.5)*WX,h=y(Math.round((x/WX+.5)*NXb)/NXb*WX-WX/2,z0);wf.push([x,h])}
 const under=fr.filter(a=>a[1]<lv);if(under.length>1)face(under.map(a=>[a[0],lv,z0+.05]),a=>{const e=fr.reduce((m,f)=>Math.abs(f[0]-a[0])<Math.abs(m[0]-a[0])?f:m);return e[1]},new THREE.MeshBasicMaterial({color:wc,transparent:true,opacity:.6,side:THREE.DoubleSide}));
 // các mốc nước trên mặt cắt
 for(const e of BT)e.e.remove();BT.length=0;const mark=(yy,t,cc)=>{const u=new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-WX/2,yy,z0+.1),new THREE.Vector3(WX/2,yy,z0+.1)]);BL.add(new THREE.Line(u,new THREE.LineBasicMaterial({color:cc})));const e=document.createElement('span');e.textContent=t;$('lab').append(e);BT.push({e,x:0,y:yy,z:z0+.1,side:BT.length%2?1:-1})};
 const tf=calc(i,1,false).deep*ky;mark(lv,q.h.unk?'Mặt hồ, độ sâu chưa rõ':`Tháng ${S.m+1}: ${f1(q.h.deep)} m`,0xffffff);if(Math.abs(tf-lv)>.6)mark(tf,`Tháng 2, cạn: ${f1(tf/ky)} m`,0xf4d27a);if(!q.h.res)mark(q.fl.deep*ky,`Lũ lớn: ${f1(q.fl.deep)} m`,0xff8f73);
 // tre ven bờ, đá
 const tr=new THREE.InstancedMesh(new THREE.ConeGeometry(.9,3.4,7),M(0x2f6a35),130),m4=new THREE.Matrix4();for(let t=0;t<130;t++){const sd=seed(t+7)>.5?1:-1,z=(seed(t+31)-.5)*LZ,x=shift(z)+sd*(20+2.5+seed(t+77)*15),s=.6+seed(t)*.9;m4.makeScale(s,s,s);m4.setPosition(clamp(x,-WX/2+1,WX/2-1),y(clamp(x,-37,37),z)+1.5*s,z);tr.setMatrixAt(t,m4)}BL.add(tr);
 if(rock){const rk=new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1,0),M(0x8a8a84),46);for(let t=0;t<46;t++){const z=(seed(t+3)-.5)*LZ*.92,x=shift(z)+(seed(t+13)-.5)*36,s=.5+seed(t+23)*1.5;m4.makeScale(s*1.2,s,s);m4.setPosition(x,y(x,z)+s*.35,z);rk.setMatrixAt(t,m4)}BL.add(rk)}
 // dòng chảy
 const ash=new THREE.Shape();ash.moveTo(0,3.2);ash.lineTo(1.7,.6);ash.lineTo(.6,.6);ash.lineTo(.6,-2.6);ash.lineTo(-.6,-2.6);ash.lineTo(-.6,.6);ash.lineTo(-1.7,.6);
 for(const z of[-20,-6,28]){const m=new THREE.Mesh(new THREE.ShapeGeometry(ash),new THREE.MeshBasicMaterial({color:0xffffff,side:THREE.DoubleSide,transparent:true,opacity:.85}));m.rotation.x=-Math.PI/2;m.position.set(shift(z)+(q.p*2-1)*q.hb*k,lv+.28,z);BL.add(m)}
 boat2=boatMesh(S.boat);const zb=14,tx=shift(zb)+(q.p*2-1)*q.hb*k,bs=5.5;boat2.scale.setScalar(bs);boat2.position.set(tx,lv-.3,zb);BL.add(boat2);
 bedInfo={ve,lv,q};dirty=true}
function bedLabels(W,H){for(const l of BT){v3.set(l.side*24,l.y,l.z).project(cam2);const w=l.e.offsetWidth;l.e.style.transform=`translate(${clamp((v3.x+1)/2*W-w/2,4,W-w-4)}px,${clamp((1-v3.y)/2*H-11,4,H-30-shH())}px)`;l.e.style.visibility=S.view==='bed'?'':'hidden'}
 // tránh chồng nhãn
 const v=BT.map(l=>l.e.getBoundingClientRect());for(let a=1;a<BT.length;a++)for(let b=0;b<a;b++)if(v[a].left<v[b].right&&v[a].right>v[b].left&&Math.abs(v[a].top-v[b].top)<22)BT[a].e.style.visibility='hidden'}

/* ---------- Máy quay ---------- */
let tween=null;
const Wd=()=>document.documentElement.classList.contains('wide'),shH=()=>Wd()?0:Math.min(sheet.h,($('app').clientHeight||700)*.56);
const pt=i=>new THREE.Vector3(X(R.ll[i][0]),R.z[i]*S.ex/1000,Zz(R.ll[i][1]));
function fit(a,b){// lùi máy quay tới khi thấy trọn đoạn sông từ trạm a đến b
 const box=new THREE.Box3();for(let i=a;i<=b;i++)box.expandByPoint(pt(i));const t=box.getCenter(new THREE.Vector3()),st=Math.max(1,(b-a)>>6),el=$('view'),H=el.clientHeight||400,c=cam.clone();
 const dir=(S.flat?new THREE.Vector3(0,1,.004):Wd()?new THREE.Vector3(.09,.86,.6):new THREE.Vector3(0,.93,.38)).normalize(),top=1-2*(Wd()?70:58)/H,bot=-1+2*(shH()+(Wd()?34:26))/H,rx=Wd()?.86:1-2*30/(el.clientWidth||390),rr=Wd()?.86:1-2*66/(el.clientWidth||390);let d=5;
 for(let g=0;g<2;g++){for(d=5;d<520;d*=1.04){c.position.copy(t).addScaledVector(dir,d);c.up.set(0,1,0);c.lookAt(t);c.updateMatrixWorld();c.updateProjectionMatrix();let ok=true;for(let i=a;i<=b&&ok;i+=st){v3.copy(pt(i)).project(c);ok=v3.x>-rx&&v3.x<rr&&v3.y<top&&v3.y>bot}if(ok)break}
  if(!g){let y0=9,y1=-9,x0=9,x1=-9;for(let i=a;i<=b;i+=st){v3.copy(pt(i)).project(c);y0=Math.min(y0,v3.y);y1=Math.max(y1,v3.y);x0=Math.min(x0,v3.x);x1=Math.max(x1,v3.x)}const k=d*Math.tan(cam.fov*Math.PI/360);t.z-=((y0+y1)/2-(top+bot)/2)*k;t.x+=((x0+x1)/2-(rr-rx)/2)*k*cam.aspect}}
 fly(t,dir.multiplyScalar(d))}
const home=()=>S.rt?fit(...rtSpan()):fit(0,n-1),rtSpan=()=>[idx(PLACES[S.a].k),idx(PLACES[S.b].k)].sort((a,b)=>a-b);
function slide(p){const d=p.clone().sub(ctl.target);ctl.target.add(d);cam.position.add(d);dirty=true}
function zoom(f){const c=S.view==='map'?ctl:ctl2,k=c===ctl?cam:cam2,o=k.position.clone().sub(c.target).multiplyScalar(f);o.setLength(clamp(o.length(),c.minDistance,c.maxDistance));if(c===ctl)fly(c.target.clone(),o);else{k.position.copy(c.target).add(o);dirty=true}}
let after=null;function flat(v){S.flat=v;$('fTilt').textContent=v?'3D':'2D';$('fTilt').setAttribute('aria-pressed',v);const d=cam.position.distanceTo(ctl.target);ctl.maxPolarAngle=1.3;after=v?()=>{ctl.maxPolarAngle=.02}:null;fly(ctl.target.clone(),(v?new THREE.Vector3(0,1,.004):new THREE.Vector3(0,.8,.6)).normalize().multiplyScalar(d));store()}
function fly(t,o){tween={t0:ctl.target.clone(),c0:cam.position.clone(),t1:t,c1:t.clone().add(o),s:still?1:0};dirty=true}
function near(i,q,m=36){const p=q||pt(i),o=cam.position.clone().sub(ctl.target);o.setLength(Math.min(o.length(),m));if(!S.flat&&o.y<o.length()*.45)o.y=o.length()*.45;fly(p,o)}
cam2.position.set(17,30,70);ctl2.target.set(0,3,2);
function size(){const b=$('view').getBoundingClientRect();if(!b.width||!b.height)return;ren.setSize(b.width,b.height,false);for(const c of[cam,cam2]){c.aspect=b.width/b.height;c.setViewOffset(b.width,b.height,0,shH()/2,b.width,b.height)}if(cam2.aspect!==size.a){size.a=cam2.aspect;const z=cam2.aspect<1?1.5:1.05;cam2.position.set(17*z,30*z,70*z)}dirty=true}

/* ---------- Trắc dọc ---------- */
const pc=$('prof'),px=pc.getContext('2d');let PW=0,PH=0;const PX=k=>10+(PW-20)*k/R.s[n-1],KP=x=>clamp((x-10)/(PW-20),0,1)*R.s[n-1];
let lv=[];const levels=()=>{lv=Array.from({length:n},(_,i)=>calc(i,S.m).l)};
function prof(){const r=pc.getBoundingClientRect(),d=Math.min(devicePixelRatio,2);if(!r.width)return;PW=r.width;PH=r.height;pc.width=PW*d;pc.height=PH*d;px.setTransform(d,0,0,d,0,0);const T=18,Bm=PH-3,Y=z=>T+(Bm-T-6)*(1-(z-100)/260),ink=css('--ink')||'#111';px.clearRect(0,0,PW,PH);const inkc=getComputedStyle(pc).color;
 for(let i=0;i<n-1;i++){px.fillStyle=RC[lv[i]];const a=PX(R.s[i]),b=PX(R.s[i+1]);px.globalAlpha=R.s[i]>214.2?.35:1;px.fillRect(a,Y(R.z[i]),b-a+.6,Bm-Y(R.z[i]))}px.globalAlpha=1;
 px.font='600 13px "Be Vietnam Pro",sans-serif';px.fillStyle=inkc;px.textAlign='center';const used=[];for(const[k,t]of[[95.3,'Lạng Sơn'],[63.8,'Lộc Bình'],[177.7,'Thất Khê'],[146.2,'Na Sầm'],[12,'Nguồn'],[238,'Long Châu']]){const w=px.measureText(t).width/2+5,x=clamp(PX(k),w,PW-w);if(used.some(u=>Math.abs(u[0]-x)<u[1]+w))continue;used.push([x,w]);px.fillText(t,x,12)}
 px.fillStyle='#fff';for(const d of DAMS){const x=PX(d.k);px.fillStyle='#9c1137';px.fillRect(x-1.5,Y(R.z[idx(d.k)])-9,3,12)}
 const x=PX(R.s[S.k]);px.fillStyle=inkc;px.fillRect(x-1.2,T-3,2.4,Bm-T+3);px.beginPath();px.arc(x,Y(R.z[S.k]),7,0,7);px.fill();px.fillStyle='#fff';px.beginPath();px.arc(x,Y(R.z[S.k]),3.2,0,7);px.fill();pc.setAttribute('aria-valuenow',Math.round(R.s[S.k]));pc.setAttribute('aria-valuetext','Km '+Math.round(R.s[S.k]))}
let dragging=false;const pick=e=>{stop();go(idx(KP(e.clientX-pc.getBoundingClientRect().left)));if(S.view==='map'&&cam.position.distanceTo(ctl.target)<100){tween=null;slide(pt(S.k))}};
pc.onpointerdown=e=>{dragging=true;pc.setPointerCapture(e.pointerId);pick(e)};pc.onpointermove=e=>dragging&&pick(e);pc.onpointerup=pc.onpointercancel=()=>{dragging=false;if(S.view==='map')near(S.k)};
pc.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1,PageDown:20,PageUp:-20}[e.key];if(d){e.preventDefault();go(clamp(S.k+d,0,n-1),true)}};

/* ---------- Bảng thông tin ---------- */
const nm=j=>j<0?null:R.names[j],kmt=i=>'Km '+f1(R.s[i],1);
function here(){const i=S.k,h=calc(i,S.m),a=R.adm[i],k=R.s[i],rc=REACH.find(r=>k<=r[1])||REACH[9],nl=nm(a[0]),nr=nm(a[2]),ol=nm(a[1]),or=nm(a[3]);
 const side=(x,y,f)=>!x&&!y?'Trung Quốc':x===y||!y||!x?(x||y):`${x} (bờ trái), ${y} (bờ phải)`;
 $('here').innerHTML=`<h2>${kmt(i)} · ${rc[2]}</h2><p style="margin-top:4px;font-size:15px">${rc[3]}</p>
 <dl class="adm"><div><dt>Đơn vị mới (2 cấp)</dt><dd>${side(nl,nr)}</dd></div><div><dt>Trước 1/7/2025</dt><dd>${side(ol,or)}</dd></div></dl>
 <div class="risk" style="--c:${RC[h.l]};color:${RT_[h.l]}"><span>${RN[h.l]}<small>Tháng ${S.m+1}, ${BOATS[S.boat].n.toLowerCase()}</small></span></div>
 <ul class="why">${h.w.map(w=>`<li style="--c:${RC[w.l]}"><i></i><span><b>${w.t}</b>${w.d}</span></li>`).join('')||`<li style="--c:${RC[1]}"><i></i><span><b>Không thấy yếu tố nguy hiểm trong mô hình</b>Vẫn mặc áo phao và giữ khoảng cách với bờ sạt.</span></li>`}</ul>
 <div class="figs"><div><strong>${h.unk?'Chưa rõ':f1(h.shoal)+'–'+f1(h.deep)+' m'}</strong>${h.unk?'độ sâu lòng hồ':'sâu, chỗ cạn và lạch'}</div><div><strong>${Math.round(h.wide)} m</strong>rộng mặt nước</div><div><strong>${f1(h.v)} m/s</strong>tốc độ trung bình</div><div><strong>${Math.round(R.z[i])} m</strong>cao độ lòng sông</div><div><strong>${Math.round(h.Q)||f1(h.Q)} m³/s</strong>lưu lượng</div><div><strong>${h.res?'Mặt hồ':f1(h.s/10)+' m'}</strong>${h.res?'gần như phẳng':'hạ xuống mỗi km'}</div></div>
 <div class="row"><button class="btn" data-go="-4">Lùi 1 km</button><button class="btn" data-go="4">Tới 1 km</button><button class="btn p" data-view="${S.view==='map'?'bed':'map'}">${S.view==='map'?'Xem lòng sông 3D':'Về bản đồ'}</button></div>`;
 xs(i,h);
 const mx=Array.from({length:12},(_,m)=>calc(i,m,false)),top=Math.max(...mx.map(x=>x.deep));
 $('mb').innerHTML=mx.map((x,m)=>`<div title="Tháng ${m+1}: ${f1(x.deep)} m, ${RN[x.l]}">${x.unk?'':top<20?f1(x.deep):Math.round(x.deep)}<i style="--c:${RC[x.l]};height:${Math.max(3,x.deep/top*52)}px"></i>${m+1}</div>`).join('');
 const ph=[];if(k>90&&k<99)ph.push(['anh-song-2013.jpg','Đoạn cầu Kỳ Lừa, tháng 5/2013. Ảnh: Bùi Thụy Đào Nguyên, CC BY-SA 3.0']);
 const pr=PRESS.filter(p=>Math.abs(p.k-k)<=p.r);$('near').innerHTML=(ph.length||pr.length?'<h3>Ảnh thực tế gần đây</h3>':'')+ph.map(p=>`<figure><img src="${p[0]}" alt="${p[1]}"><figcaption>${p[1]}</figcaption></figure>`).join('')+(pr.length?`<ul class="src">${pr.map(p=>`<li><a href="${p.u}">${p.t}</a>, ${p.s}</li>`).join('')}</ul>`:'')}
function xs(i,h){const el=$('xs'),W=el.clientWidth||340,H=190,q=shape(i),D0=q.D0*1.12,pad=34,Y=d=>H-22-(H-46)*d/D0,wx=q.hb*1.35,Xx=x=>pad+(W-pad-8)*(x+wx)/(2*wx);let p='';for(let j=0;j<=70;j++){const x=-wx+2*wx*j/70;p+=(j?'L':'M')+Xx(x).toFixed(1)+' '+Y(Math.abs(x)<q.hb?q.bed(x):q.D0).toFixed(1)}
 const lev=h.deep,lo=q.lo.deep,tx=Xx((q.p*2-1)*q.hb),dr=S.draft,bw=24,st=[1,2,5,10,20].find(s=>D0/s<=5)||20;let tk='';for(let d=0;d<=q.D0;d+=st)tk+=`<text x="${pad-6}" y="${Y(d)+4}" text-anchor="end" font-size="13" fill="var(--mut)">${d}</text>`;
 el.setAttribute('viewBox',`0 0 ${W} ${H}`);el.innerHTML=`<rect x="${pad}" y="${Y(lev)}" width="${W-pad-8}" height="${H-22-Y(lev)}" fill="var(--wat)" opacity=".45"/><path d="${p}L${W-8} ${H-14}L${pad} ${H-14}Z" fill="var(--k20)"/>${tk}
 ${lev-lo>D0*.09?`<line x1="${pad}" x2="${W-8}" y1="${Y(lo)}" y2="${Y(lo)}" stroke="var(--acc)" stroke-dasharray="5 4"/><text x="${W-12}" y="${Y(lo)-4}" text-anchor="end" font-size="13" fill="var(--ink)">Tháng 2</text>`:''}
 <path d="M${tx-bw} ${Y(lev)-7}Q${tx} ${Y(lev)-3} ${tx+bw} ${Y(lev)-7}L${tx+bw*.7} ${Math.min(Y(Math.max(0,lev-dr)),H-22)}L${tx-bw*.7} ${Math.min(Y(Math.max(0,lev-dr)),H-22)}Z" fill="#7a2c16"/>
 <text x="${pad+4}" y="14" font-size="13" font-weight="600" fill="var(--ink)">Bờ trái</text><text x="${W-10}" y="14" text-anchor="end" font-size="13" font-weight="600" fill="var(--ink)">Bờ phải</text><text x="${W/2+10}" y="${H-1}" text-anchor="middle" font-size="13" fill="var(--mut)">mét, tính từ chỗ sâu nhất</text>`;
 $('xsnote').textContent=h.unk?'Hình minh họa. Chưa tìm được số liệu độ sâu của lòng hồ thủy điện này, đừng dùng con số trên hình.':`Mặt cắt ước tính nhìn xuôi dòng, nước tháng ${S.m+1}. ${Math.abs(R.c[i])>.7?'Lạch sâu lệch về '+(R.c[i]>0?'bờ phải':'bờ trái')+' vì sông đang cua.':'Sông khá thẳng, lạch sâu gần giữa dòng.'} Bề ngang vẽ thu hẹp so với chiều sâu.`}

/* Lộ trình */
function segs(){let a=idx(PLACES[S.a].k),b=idx(PLACES[S.b].k);const up=a>b;const L=[],st=up?-1:1;for(let i=a;up?i>=b:i<=b;i+=st){const h=calc(i,S.m);L.push({i,l:h.l,w:h.w[0],v:h.v})}return{L,up}}
let RT=null;
function route(){const el=$('rout');if(S.a===S.b){el.innerHTML='<p class="note">Chọn hai điểm khác nhau.</p>';return}
 const{L,up}=segs(),g=BOATS[S.boat].go,ds=R.s[1]-R.s[0],c=[0,0,0,0,0];let t=0,stuck=0;for(const x of L){c[x.l]+=ds;const v=up?g-x.v:g+x.v*.8;if(v<.2)stuck+=ds;else t+=ds*1000/v/3600}
 const K=c.reduce((a,b)=>a+b),H=[];for(const x of L){if(x.l<3)continue;const p=H[H.length-1];if(p&&p.t===x.w.t&&Math.abs(p.e-x.i)<=6)p.e=x.i;else H.push({t:x.w.t,d:x.w.d,l:x.l,s:x.i,e:x.i})}
 const mo=Array.from({length:12},(_,m)=>{let b=0;for(let j=0;j<L.length;j+=4)if(calc(L[j].i,m,false).l>2)b++;return b/(Math.ceil(L.length/4))}),mn=Math.min(...mo),best=mo.map((x,m)=>x<=mn+.03?m+1:0).filter(Boolean);
 const hard=H.filter(x=>x.l===4).length;RT={L,H};
 const gl=hard?4:c[3]>K*.25?3:c[3]+c[2]>K*.3?2:1;el.innerHTML=`<div class="risk" style="--c:${RC[gl]};color:${RT_[gl]}"><span>${hard?`Có ${hard} chỗ phải rời thuyền`:c[3]?`${f1(c[3],0)} km nguy hiểm trên tuyến`:'Đi được, vẫn theo dõi nước'}<small>${f1(K,0)} km ${up?'ngược':'xuôi'} dòng, khoảng ${t<1?Math.round(t*60)+' phút':f1(t)+' giờ'} trên mặt nước, chưa tính nghỉ và khiêng bộ</small></span></div>
 ${stuck>1?`<p class="note">Khoảng ${f1(stuck,0)} km nước chảy mạnh hơn sức thuyền, không ngược được.</p>`:''}
 <div class="bar">${[1,2,3,4].map(l=>c[l]?`<i style="--c:${RC[l]};width:${c[l]/K*100}%"></i>`:'').join('')}</div><p class="note" style="margin-top:0">${[1,2,3,4].filter(l=>c[l]).map(l=>`${RN[l]} ${f1(c[l],0)} km`).join(', ')}.</p>
 <div class="row"><button class="btn p" id="show">${S.rt?'Bỏ làm nổi':'Xem trên bản đồ'}</button><button class="btn" id="run">Chạy mô phỏng</button><button class="btn" id="cp">Chép tóm tắt</button><button class="btn" id="gpx" ${DL||!window.claude?'':'hidden'}>Tải GPX</button></div><p class="note" id="msg" role="status"></p>
 <h3>Tháng nào nên đi</h3><div class="mbars">${mo.map((x,m)=>`<div>${Math.round(x*100)}%<i style="--c:${x<=mn+.03?RC[1]:x>.5?RC[3]:RC[2]};height:${Math.max(3,x*52)}px"></i>${m+1}</div>`).join('')}</div><p class="note">Phần trăm chiều dài ở mức Nguy hiểm trở lên. Ít nhất vào tháng ${best.join(', ')}. Tháng nào cũng phải xem dự báo mưa trước khi đi.</p>
 <h3>Các chỗ cần xử lý, theo thứ tự đi</h3><ol class="steps">${H.map(x=>`<li style="--c:${RC[x.l]}"><i></i><span><button data-k="${Math.round((x.s+x.e)/2)}">Km ${f1(R.s[x.s],0)}${Math.abs(x.s-x.e)>1?' đến '+f1(R.s[x.e],0):''}: ${x.t}</button><br>${x.d}</span></li>`).join('')||'<li><span></span><span>Không có đoạn nào ở mức Nguy hiểm với điều kiện đang chọn.</span></li>'}</ol>`}
let DL=null;(window.claude?.use?.('downloads')||Promise.resolve(null)).then(d=>{DL=d;if(d&&$('gpx'))$('gpx').hidden=false}).catch(()=>{});
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
async function gpx(){const x=`<?xml version="1.0" encoding="UTF-8"?>\n<gpx version="1.1" creator="Song Ky Cung 3D" xmlns="http://www.topografix.com/GPX/1/1">\n${RT.H.map(h=>{const p=R.ll[Math.round((h.s+h.e)/2)];return`<wpt lat="${p[1]}" lon="${p[0]}"><name>${esc(h.t)}</name><desc>${esc(h.d)}</desc></wpt>`}).join('\n')}\n<trk><name>${esc(PLACES[S.a].n+' - '+PLACES[S.b].n)}</name><trkseg>${RT.L.map(o=>`<trkpt lat="${R.ll[o.i][1]}" lon="${R.ll[o.i][0]}"/>`).join('')}</trkseg></trk>\n</gpx>`;try{if(await KC.saveFile('song-ky-cung.gpx',x)===false)return;$('msg').textContent='Đã tạo tệp GPX. Mở bằng ứng dụng bản đồ có GPS để theo dõi vị trí ngoài thực địa.'}catch(e){$('msg').textContent='Chưa lưu được tệp GPX.'}}
async function copy(){const t=`Sông Kỳ Cùng: ${PLACES[S.a].n} đến ${PLACES[S.b].n}, tháng ${S.m+1}, ${BOATS[S.boat].n}\n`+RT.H.map(x=>`- Km ${f1(R.s[x.s],0)} đến ${f1(R.s[x.e],0)}: ${x.t}. ${x.d}`).join('\n')+'\nSố liệu ước tính, không thay khảo sát luồng.';try{await navigator.clipboard.writeText(t);$('msg').textContent='Đã chép tóm tắt.'}catch(e){$('msg').textContent='Trình duyệt không cho chép.'}}

/* Địa giới, tư liệu */
const span={};R.adm.forEach((a,i)=>{for(const[j,sd]of[[0,'trái'],[2,'phải']]){const x=nm(a[j]);if(x){const o=span[x]??={a:i,b:i,s:new Set};o.b=i;o.s.add(sd)}}});
const comm=()=>{$('comm').innerHTML=Object.entries(span).map(([k,o])=>`<li ${S.sel===k?'data-on':''}><button data-c="${k}"><b>${k}</b> · km ${Math.round(R.s[o.a])} đến ${Math.round(R.s[o.b])}, ${o.s.size>1?'hai bờ':'bờ '+[...o.s][0]}<small>Huyện, thành phố cũ: ${COM[k][0]}</small><small>Nhập từ: ${COM[k][1]}</small></button></li>`).join('')};
const FLOW=[[0,1,'Nguồn: núi Bắc Xa','Cao 1.166 m, nay thuộc xã Kiên Mộc (xã Bắc Xa, huyện Đình Lập cũ). Đoạn suối trên cùng vẽ theo thung lũng địa hình.'],[45,1,'Sông Bản Thín nhập vào','Ở Pô Minh, xã Khuất Xá, km ước chừng. Lưu vực 320 km², trong đó 209 km² ở Việt Nam.'],[172.5,2,'Sông Bắc Giang nhập vào','Ở Cốc Bao. Dài 114 km, là nhánh lớn nhất: lưu vực 2.670 km².'],[178.1,2,'Sông Bắc Khê nhập vào','Ở Khỏn Cà, gần Thất Khê. Dài 54 km, lưu vực 801 km².'],[214.1,3,'Ra khỏi Việt Nam','Từ xã Quốc Việt (Đào Viên, Tràng Định cũ) sang Bằng Tường, Quảng Tây, phía cửa khẩu Bình Nghi.'],[256.6,4,'Kết thúc ở Long Châu','Hợp lưu với sông Bằng Giang, nước đổ về lưu vực Tây Giang rồi ra Biển Đông.']];
$('flow').innerHTML='<li style="--c:var(--wat)"><i></i><span>Kỳ Cùng không tách nhánh trên đất Lạng Sơn. Sông nhận 78 phụ lưu, trong đó 26 phụ lưu cấp I.</span></li>'+FLOW.map(f=>`<li style="--c:var(--wat)"><i></i><span><button data-k="${idx(f[0])}">Km ${Math.round(f[0])}: ${f[2]}</button><br>${f[3]}</span></li>`).join('');
const PRESS=[{k:12,r:9,t:'Bè tre qua sông ở Bản Mặn, Bản Trạo, xã Kiên Mộc',s:'Pháp luật Việt Nam',u:'https://baophapluat.vn/chong-be-kiem-chu-post145095.html'},{k:44.3,r:8,t:'Hồ Bản Lải, cụm công trình đầu mối',s:'Tạp chí Thủy lợi',u:'https://vjol.info.vn/DHTL/article/download/73072/61986'},{k:95,r:9,t:'Lạng Sơn trong lũ tháng 8/2026 nhìn từ trên cao',s:'CafeF',u:'https://cafef.vn/mua-lon-don-dap-lang-son-chim-trong-nuoc-lu-nhin-tu-tren-cao-188260824095622622.chn'},{k:106,r:8,t:'Học trò Xuân Lũng qua sông bằng bè',s:'Znews',u:'https://znews.vn/hoc-tro-den-truong-bang-be-tren-song-du-ky-cung-post349776.html'},{k:132,r:7,t:'Đập Bản Nhùng, cầu chìm và bờ sạt',s:'Nông nghiệp và Môi trường',u:'https://nongnghiepmoitruong.vn/thuy-dien-tren-song-ky-cung-con-bao-nhieu-bat-capbai-1-mon-no-dan-sinh-sau-ngay-thuy-dien-ban-nhung-tich-nuoc-d845227.html'},{k:172.5,r:4,t:'Bè mảng vượt sông Bắc Giang ở Quý Hòa',s:'VietnamPlus',u:'https://www.vietnamplus.vn/lang-son-nguoi-dan-doi-mat-hiem-nguy-khi-vuot-qua-song-bac-giang-bang-be-mang-post1127339.vnp'},{k:178,r:4,t:'Vỡ đập Bắc Khê 1 ngày 7/10/2025',s:'VOH',u:'https://voh.com.vn/xa-hoi/vo-dap-thuy-dien-bac-khe-1-o-lang-son-624941.html'},{k:200,r:9,t:'Công trường Tràng Định 2 lấn dòng',s:'Nông nghiệp và Môi trường',u:'https://nongnghiepmoitruong.vn/bai-3-thuy-dien-trang-dinh-2-cham-thu-tuc-dat-dai-khuc-mac-boi-thuong-d845271.html'}];
$('press').innerHTML=PRESS.map(p=>`<li>Km ${Math.round(p.k)}: <a href="${p.u}">${p.t}</a>, ${p.s}</li>`).join('');
const LEV=[['Báo động I',252,RC[2]],['Báo động II',254,RC[3]],['8/9/2024, bão Yagi',254.06,'#5b7f90'],['Báo động III',256,RC[4]],['Đỉnh 23/8/2026',256.71,'#5b7f90'],['Kỷ lục 1986',259.73,'#5b7f90']];
$('lev').innerHTML=LEV.map(l=>`<span>${l[0]}</span><span><i style="--c:${l[2]};width:${(l[1]-250)*10}%"></i></span><b>${f1(l[1],l[1]%1?2:0)} m</b>`).join('');
const gs=(b,t,d)=>`<div><svg viewBox="0 0 128 96" aria-hidden="true"><rect width="128" height="96" fill="#7fa65a"/>${b}</svg><span><b>${t}</b>${d}</span></div>`,W1='#8fb7bd',W2='#fff';
$('guide').innerHTML=gs(`<path d="M20 0H108V96H20Z" fill="${W1}"/><path d="M34 0L64 62L94 0" fill="none" stroke="${W2}" stroke-width="5"/><circle cx="30" cy="34" r="9" fill="#6f6f69"/><circle cx="98" cy="34" r="9" fill="#6f6f69"/><path d="M64 66V88M57 80L64 88L71 80" stroke="#c9341d" stroke-width="4" fill="none"/>`,'Lưỡi nước chữ V xuôi','Hai bên là đá, mũi chữ V chỉ luồng sâu. Nhắm thẳng vào giữa.')
+gs(`<path d="M20 0H108V96H20Z" fill="${W1}"/><path d="M42 82L64 34L86 82" fill="none" stroke="${W2}" stroke-width="5"/><circle cx="64" cy="30" r="10" fill="#6f6f69"/><path d="M40 6C24 34 24 60 34 90" stroke="#c9341d" stroke-width="4" fill="none" stroke-dasharray="7 5"/>`,'Chữ V ngược','Đỉnh chữ V hướng lên thượng lưu: có đá hoặc cọc ngay dưới mặt nước. Vòng tránh từ xa.')
+gs(`<path d="M0 70C50 70 62 52 62 0H118C118 70 78 112 0 112Z" fill="${W1}"/><path d="M0 70C50 70 62 52 62 0H78C78 60 56 82 0 84Z" fill="#dcc48a"/><path d="M70 0C72 56 50 78 0 80" stroke="#c9341d" stroke-width="4" fill="none" stroke-dasharray="7 5" transform="translate(12 10)"/><path d="M118 0C118 60 90 90 70 100" stroke="#6b3a1a" stroke-width="6" fill="none"/>`,'Khúc cua','Bờ ngoài sâu nhưng nước ép mạnh, bờ dễ sạt. Bờ trong là bãi cạn. Đi lệch vào phía trong lạch, vào cua sớm.')
+gs(`<path d="M20 0H108V44H20Z" fill="#5f98a6"/><rect x="14" y="44" width="100" height="10" fill="#9a9a94"/><path d="M20 54H108V96H20Z" fill="${W1}"/><path d="M30 60q8 8 0 14M52 60q8 8 0 14M74 60q8 8 0 14M96 60q8 8 0 14" stroke="${W2}" stroke-width="4" fill="none"/><path d="M34 10L10 24V80" stroke="#c9341d" stroke-width="4" fill="none" stroke-dasharray="7 5"/>`,'Đập và đập tràn','Từ thượng lưu gần như không thấy đập. Nghe tiếng nước đổ hoặc thấy đường chân nước thẳng băng thì vào bờ ngay, khiêng bộ qua.')
+gs(`<path d="M10 30H118V96H10Z" fill="#a27d49"/><path d="M10 40q12 -8 24 0t24 0t24 0t24 0t12 0M10 60q12 -8 24 0t24 0t24 0t24 0t12 0" stroke="#d8c096" stroke-width="3" fill="none"/><rect x="40" y="66" width="46" height="8" rx="4" fill="#5a3717" transform="rotate(-14 60 70)"/><path d="M104 92V48M96 58L104 46L112 58" stroke="#c9341d" stroke-width="4" fill="none"/>`,'Dấu hiệu lũ lên','Nước đục đột ngột, có rác và cành cây trôi, tiếng ầm từ thượng nguồn. Rời lòng sông lên chỗ cao, không chờ xem.')
+gs(`<path d="M0 60H128V96H0Z" fill="${W1}"/><path d="M50 58H94L88 72H56Z" fill="#7a3f1d"/><rect x="64" y="34" width="16" height="24" rx="5" fill="#d63a22"/><circle cx="72" cy="26" r="8" fill="#e8c39c"/><circle cx="26" cy="66" r="10" fill="none" stroke="#fff" stroke-width="6"/><path d="M36 66H50" stroke="#fff" stroke-width="3"/>`,'Trên thuyền luôn có','Áo phao cho từng người, phao có dây, đèn, còi, điện thoại trong túi kín. Không chở quá số người, không tự lắp máy vào bè mảng.');
$('ncom').textContent=Object.keys(span).length;
$('srcs').innerHTML=[['Báo cáo tổng hợp điều chỉnh Quy hoạch tỉnh Lạng Sơn, 2026: nguồn, phụ lưu, mô đun, mùa lũ','https://sonv.langson.gov.vn/upload/105373/20260305/Bao_cao_tong_hop_DC_QHT_Lang_Son_trinh_CT_2d6eb.pdf'],['Quyết định 240/QĐ-BNNMT 2026: kịch bản nguồn nước Bằng Giang, Kỳ Cùng, số liệu hồ','https://dwrm.mae.gov.vn/noidung/Lists/VBQPPL/Attachments/1625/260120%20-%20240%20QD%20BNNMT%20KBNN%20Bang%20Giang%20-%20Ky%20Cung%20mua%20can.pdf'],['Nghị quyết 1672/NQ-UBTVQH15: sắp xếp xã, phường Lạng Sơn','https://hoatieu.vn/phap-luat/nghi-quyet-1672-nq-ubtvqh15-2025-233612'],['Chiều dài 243 km, dẫn Địa chí Lạng Sơn và Đại Nam nhất thống chí','https://vnreview.vn/threads/con-song-duy-nhat-cua-viet-nam-chay-nguoc-vao-trung-quoc-roi-di-dau.48345/latest'],['Đỉnh lũ 23/8/2026, Báo Chính phủ','https://baochinhphu.vn/lu-tren-cac-song-van-duy-tri-o-muc-cao-mua-lon-giam-dan-tu-dem-24-8-102260824160402074.htm'],['Báo động II và lũ 8/9/2024, Báo Lạng Sơn','https://baolangson.vn/muc-nuoc-song-ky-cung-vuot-bao-dong-2-5020832.html'],['Kỷ lục 1986, Wikipedia tiếng Việt','https://vi.wikipedia.org/wiki/C%C3%A1c_tr%E1%BA%ADn_l%C5%A9_l%E1%BB%9Bn_%E1%BB%9F_Mi%E1%BB%81n_B%E1%BA%AFc_Vi%E1%BB%87t_Nam'],['An toàn đường thủy Lạng Sơn, Bộ Xây dựng 2026','https://moc.gov.vn/vn/tin-tuc/1212/92259/lang-son-tap-trung-trien-khai-dong-bo-cac-bien-phap-bao-dam-an-toan-giao-thong-duong-thuy.aspx'],['Mưa tháng trạm Lạng Sơn','https://en.wikipedia.org/wiki/L%E1%BA%A1ng_S%C6%A1n_province'],['Đường sông: © OpenStreetMap, giấy phép ODbL','https://www.openstreetmap.org/copyright'],['Ranh giới xã mới: vietnamese-provinces-database, MIT','https://github.com/ThangLeQuoc/vietnamese-provinces-database'],['Ranh giới huyện cũ: dvhcvn','https://github.com/daohoangson/dvhcvn'],['Địa hình: SRTM15+, Sandwell, Becker, Smith, UC San Diego (phi thương mại), qua NOAA ERDDAP','https://topex.ucsd.edu/WWW_html/srtm30_plus.html'],['Cao độ dọc sông: Copernicus DEM GLO-90 qua Open-Meteo','https://open-meteo.com/en/docs/elevation-api']].map(s=>`<li><a href="${s[1]}">${s[0]}</a></li>`).join('');

/* ---------- Điều khiển ---------- */
function go(i,f){S.k=clamp(i,0,n-1);hud();if(S.view==='bed')buildBed();else if(f)near(S.k);place();here();prof();store()}
function place(){const i=S.k,e=S.ex/1000,q=me?[me.lon,me.lat]:R.ll[i],y=((me?Math.max(R.z[i],hAt(...q)):R.z[i])+lift)*e,a=R.ll[Math.max(0,i-1)],b=R.ll[Math.min(n-1,i+1)];boat.position.set(X(q[0]),y+.12,Zz(q[1]));boat.rotation.y=Math.atan2(X(b[0])-X(a[0]),Zz(b[1])-Zz(a[1]))+Math.PI*(me&&me.dir<0?2:1);const bs=clamp(cam.position.distanceTo(ctl.target)/40,.25,1.6);boat.scale.setScalar(bs);pin.scale.setScalar(me?Math.max(bs*.7,(me.acc||0)/1500):bs);pin.material.color.set(me?0x1667c5:0xc9341d);pin.position.set(boat.position.x,y+.3,boat.position.z);for(const m of damM)m.position.y=(R.z[m.userData.i]+lift)*e+.4;dirty=true}
function newBoat(){if(boat)map.remove(boat);boat=boatMesh(S.boat);map.add(boat)}
function refresh(){levels();hud();$('mon').value=S.m;colorRiver();tint();months();if(S.view==='bed')buildBed();here();if(S.tab==='route')route();prof();store();
 $('drv').textContent=f1(S.draft,2)+' m';$('vmv').textContent=f1(S.vmax)+' m/s';$('exv').textContent=S.ex+' lần';$('Hn').textContent=S.H==null?'Nhập số từ bản tin thủy văn để ứng dụng siết mức cảnh báo.':S.H>=256?'Trên báo động III. Không xuống sông.':S.H>=254?'Trên báo động II. Không xuống sông.':S.H>=252?'Trên báo động I. Chỉ đi khi bắt buộc.':'Dưới báo động I.'}
function months(){$('months').innerHTML=`<button id="play" aria-label="${playing?'Dừng':'Chạy thuyền dọc sông'}">${playing?'Dừng':'Chạy'}</button>`+Array.from({length:12},(_,m)=>`<button data-m="${m}" aria-pressed="${m===S.m}" aria-label="Tháng ${m+1}" style="--c:${RC[calc(S.k,m,false).l]}">${m+1}</button>`).join('')}
$('months').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='play')playing?stop():start();else{S.m=+b.dataset.m;refresh()}};
let playing=null;function start(a,b){if(S.view!=='map')view('map');snap('peek');const x=a??(S.k>=VN?0:S.k),y=b??VN;playing={p:x,b:y,d:Math.sign(y-x)||1};near(x);months()}function stop(){if(playing){playing=null;months()}}
function view(v){S.view=v;stop();$('vMap').setAttribute('aria-pressed',v==='map');$('vBed').setAttribute('aria-pressed',v==='bed');ctl.enabled=v==='map';ctl2.enabled=v==='bed';for(const x of['tools','fLay','fTilt','fGps'])$(x).style.display=v==='map'?'':'none';if(v==='bed')buildBed();for(const l of BT)l.e.style.visibility=v==='bed'?'':'hidden';colorRiver();$('key').classList.toggle('up',v==='bed');v==='bed'&&($('key').innerHTML=`<span>Mũi tên trắng: hướng chảy. Chiều đứng phóng đại khoảng ${Math.round(bedInfo.ve)} lần, thuyền vẽ to hơn thật.</span>`);here();store();dirty=true}
$('vMap').onclick=()=>view('map');$('vBed').onclick=()=>view('bed');$('fHome').onclick=()=>{stop();KC.unfollow?.();if(S.view==='map')home();else{size.a=0;size()}};$('fIn').onclick=()=>zoom(.66);$('fOut').onclick=()=>zoom(1.5);$('fTilt').onclick=()=>flat(!S.flat);$('fLay').onclick=()=>{const o=$('tools').classList.toggle('open');$('fLay').setAttribute('aria-pressed',o);dirty=true};
$('mon').innerHTML=Array.from({length:12},(_,m)=>`<option value="${m}">Tháng ${m+1}</option>`).join('');$('mon').onchange=e=>{S.m=+e.target.value;refresh()};
$('cmode').onchange=e=>{S.cm=e.target.value;colorRiver();store()};$('bmode').onchange=e=>{S.bm=e.target.value;bounds();store()};
const bounds=()=>{lines.new.visible=S.bm==='new';lines.old.visible=S.bm==='old';dirty=true};
/* bảng kéo trên điện thoại */
const mq=matchMedia('(min-width:860px),(orientation:landscape) and (max-height:560px) and (min-width:560px)'),sheet={h:170,s:'peek'};
const snapH=s=>{const A=$('app').clientHeight||700,head=$('tabs').offsetTop+$('tabs').offsetHeight;return s==='full'?A-document.querySelector('header').offsetHeight-6:s==='half'?Math.round(A*.54):Math.max(120,head+parseInt(getComputedStyle($('panel')).paddingBottom||0))};
function snap(s,min){if(Wd())return;if(min&&(sheet.s==='half'))return;sheet.s=s;document.documentElement.dataset.snap=s;$('panel').classList.add('ease');sheet.h=snapH(s);$('app').style.setProperty('--sh',sheet.h+'px');size();setTimeout(()=>{prof();dirty=true},240)}
function layout(){const w=mq.matches;document.documentElement.classList.toggle('wide',w);if(w){$('view').after($('strip'));delete document.documentElement.dataset.snap}else $('hud').after($('strip'));if(!w)snap(sheet.s);size();prof()}
{let y0=0,h0=0,mv=false,on=false;const st=e=>{if(Wd()||e.target.closest('#mchip'))return;on=true;mv=false;y0=e.clientY;h0=sheet.h;e.currentTarget.setPointerCapture(e.pointerId);$('panel').classList.remove('ease')},mo=e=>{if(!on)return;const d=y0-e.clientY;if(Math.abs(d)>5&&!mv)mv=true;if(mv){sheet.h=clamp(h0+d,110,snapH('full'));document.documentElement.dataset.snap=sheet.h<snapH('peek')+60?'peek':'half';$('app').style.setProperty('--sh',sheet.h+'px')}},en=e=>{if(!on)return;on=false;if(!mv){snap(sheet.s==='peek'?'half':'peek');return}const L=['peek','half','full'],d=sheet.h-h0,j=L.indexOf(sheet.s);let s=L.reduce((a,b)=>Math.abs(snapH(b)-sheet.h)<Math.abs(snapH(a)-sheet.h)?b:a);if(s===sheet.s&&Math.abs(d)>45)s=L[clamp(j+Math.sign(d),0,2)];snap(s)};
for(const e of[$('grab'),$('hud')]){e.addEventListener('pointerdown',st);e.addEventListener('pointermove',mo);e.addEventListener('pointerup',en);e.addEventListener('pointercancel',()=>{if(on){on=false;snap(sheet.s)}})}
$('grab').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();snap(sheet.s==='peek'?'half':'peek')}}}
let hudX=null,hudH='';const putHud=t=>{if(t!==hudH)$('hud').innerHTML=hudH=t};function hud(){const h=calc(S.k,S.m),x=hudX?.(h);if(!x){let nx=null;for(let i=S.k+1;i<=VN;i++){const w=calc(i,S.m).w[0];if(w&&w.l>2&&!h.w.some(q=>w.t.toLowerCase().includes(q.t.toLowerCase()))){nx=[w.t,R.s[i]-R.s[S.k]];break}}
 putHud(`<div class="l" style="--c:${RC[h.l]};--t:${RT_[h.l]}">${Math.round(R.s[S.k])}<small>km</small></div><div><b>${RN[h.l]}${h.w[0]&&h.l>1?': '+h.w[0].t:''}</b><span>${nx?`Xuôi dòng ${f1(nx[1])} km nữa: ${nx[0]}`:(nm(R.adm[S.k][0])||nm(R.adm[S.k][2])||'Trung Quốc')}</span></div><button id="mchip" aria-label="Đang xem tháng ${S.m+1}, chạm để đổi">T${S.m+1}</button>`)}
 else putHud(x+`<button id="mchip" aria-label="Đang xem tháng ${S.m+1}, chạm để đổi">T${S.m+1}</button>`)}
$('hud').addEventListener('click',e=>{if(e.target.closest('#mchip')){if(Wd())tab('cond');else snap(sheet.s==='peek'?'half':'peek')}});
function tab(t){S.tab=t;for(const b of $('tabs').querySelectorAll('[data-t]'))b.setAttribute('aria-selected',b.dataset.t===t);for(const s of $('body').children)s.hidden=s.id!=='t-'+t;$('body').scrollTop=0;if(t==='route')route();if(t==='adm')comm();if(t==='here')here();if(t==='nav')window.KC?.nav?.();store()}
$('tabs').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(sheet.s==='peek')snap('half');tab(b.dataset.t);b.scrollIntoView({block:'nearest',inline:'center'})};
$('body').onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.go){stop();go(S.k+ +d.go,true)}else if(d.view)view(d.view);else if(d.k){stop();if(S.view!=='map')view('map');go(+d.k,true)}else if(d.c){stop();snap('half',true);if(S.view!=='map')view('map');high(S.sel===d.c?null:d.c);comm();if(S.sel){const o=span[d.c],i=(o.a+o.b)>>1;S.k=i;place();prof();fly(new THREE.Vector3(X(R.ll[i][0]),.8,Zz(R.ll[i][1])),S.flat?new THREE.Vector3(0,60,.2):new THREE.Vector3(6,48,36))}}else if(b.id==='show'){S.rt=!S.rt;if(S.view!=='map')view('map');colorRiver();route();if(S.rt)snap('peek');home();store()}else if(b.id==='run')start(idx(PLACES[S.a].k),idx(PLACES[S.b].k));else if(b.id==='cp')copy();else if(b.id==='gpx')gpx()};
const opt=(l,s)=>l.map((p,i)=>`<option value="${i}" ${i===s?'selected':''}>${p.n}</option>`).join('');$('ra').innerHTML=opt(PLACES,S.a);$('rb').innerHTML=opt(PLACES,S.b);$('ra').onchange=$('rb').onchange=()=>{S.a=+$('ra').value;S.b=+$('rb').value;route();if(S.rt){colorRiver();home()}store()};
$('boat').innerHTML=Object.entries(BOATS).map(([k,b])=>`<option value="${k}" ${k===S.boat?'selected':''}>${b.n}</option>`).join('');
$('boat').onchange=e=>{S.boat=e.target.value;S.draft=BOATS[S.boat].draft;S.vmax=BOATS[S.boat].vmax;$('draft').value=S.draft;$('vmax').value=S.vmax;newBoat();place();refresh()};
$('draft').value=S.draft;$('vmax').value=S.vmax;$('ex').value=S.ex;$('scen').value=S.scen;$('cmode').value=S.cm;$('bmode').value=S.bm;$('rel').checked=S.rel;if(S.H!=null)$('H').value=S.H;
$('draft').oninput=e=>{S.draft=+e.target.value;refresh()};$('vmax').oninput=e=>{S.vmax=+e.target.value;refresh()};$('scen').onchange=e=>{S.scen=e.target.value;refresh()};$('rel').onchange=e=>{S.rel=e.target.checked;refresh()};
$('H').oninput=e=>{const v=parseFloat(e.target.value.replace(',','.'));S.H=v>=240&&v<=265?v:null;refresh()};$('ex').oninput=e=>{S.ex=+e.target.value;G.scale.y=S.ex/1000;normals();place();$('exv').textContent=S.ex+' lần';store()};
// chạm lên sông để chọn vị trí
{let d=null;const ray=new THREE.Raycaster(),c=$('gl');c.addEventListener('pointerdown',e=>{d=[e.clientX,e.clientY];tween=null});c.addEventListener('pointerup',e=>{if(!d||S.view!=='map'||Math.hypot(e.clientX-d[0],e.clientY-d[1])>7)return;const b=c.getBoundingClientRect();let best=[34,-1];for(let i=0;i<n;i++){v3.set(X(R.ll[i][0]),(R.z[i]+lift)*S.ex/1000,Zz(R.ll[i][1])).project(cam);const q=Math.hypot((v3.x+1)/2*b.width+b.left-e.clientX,(1-v3.y)/2*b.height+b.top-e.clientY);if(v3.z<1&&q<best[0])best=[q,i]}if(best[1]>=0){stop();KC.unfollow?.();go(best[1]);if(S.tab!=='here')tab('here')}})}

/* ---------- Vòng vẽ ---------- */
let last=performance.now(),flowT=0;
function frame(now){requestAnimationFrame(frame);const dt=Math.min(.06,(now-last)/1000);last=now;
 if(tween){tween.s=Math.min(1,tween.s+dt/ .9);const e=tween.s>=1?1:1-(1-tween.s)**3;ctl.target.lerpVectors(tween.t0,tween.t1,e);cam.position.lerpVectors(tween.c0,tween.c1,e);if(tween.s>=1){tween=null;after?.();after=null}dirty=true}
 if(playing){const o=Math.floor(playing.p);playing.p+=playing.d*dt*14;const i=clamp(Math.floor(playing.p),0,n-1);if(i!==o){S.k=i;place();prof();if(!tween){const p=new THREE.Vector3(X(R.ll[i][0]),R.z[i]*S.ex/1000,Zz(R.ll[i][1])),dl=p.sub(ctl.target).multiplyScalar(.12);ctl.target.add(dl);cam.position.add(dl)}if(i%8===0){hud();if(S.tab==='here'&&sheet.s!=='peek')here()}}if((playing.d>0&&i>=playing.b)||(playing.d<0&&i<=playing.b)){stop();here()}}
 if(!still){if(S.view==='map'){for(let j=0;j<NP;j++){fo[j]=(fo[j]+dt*3.2)%n;const i=Math.min(n-2,fo[j]|0),t=fo[j]-i,a=R.ll[i],b=R.ll[i+1];fp[j*3]=X(a[0]+(b[0]-a[0])*t);fp[j*3+1]=R.z[i]+lift+16;fp[j*3+2]=Zz(a[1]+(b[1]-a[1])*t)}fg.attributes.position.needsUpdate=true}
  else if(water){flowT+=dt;const p=water.geometry.attributes.position,s=Math.min(3,.6+bedInfo.q.h.v*2);for(let j=0;j<p.count;j++)p.setY(j,Math.sin(p.getZ(j)*.7+flowT*s*2)*.1+Math.sin(p.getX(j)*.9+flowT*s)*.07);p.needsUpdate=true;boat2.position.y=bedInfo.lv-.3+Math.sin(flowT*2)*.12;boat2.rotation.z=Math.sin(flowT*1.4)*.05}dirty=true}
 (S.view==='map'?ctl:ctl2).update();if(!dirty)return;dirty=false;const c=S.view==='map'?cam:cam2,b=$('view');ren.render(S.view==='map'?map:bed,c);if(S.view==='map')labels(c,b.clientWidth,b.clientHeight);else{for(const l of LB)l.e.style.visibility='hidden';bedLabels(b.clientWidth,b.clientHeight)}}
const ro=new ResizeObserver(()=>{if(!Wd())sheet.h=snapH(sheet.s);$('app').style.setProperty('--sh',sheet.h+'px');size();prof();if(S.tab==='here')here()});
newBoat();normals();bounds();const v0=S.view;S.view='map';refresh();mq.addEventListener('change',()=>{layout();home()});layout();$('fTilt').textContent=S.flat?'3D':'2D';if(S.flat)after=()=>{ctl.maxPolarAngle=.02};home();tween.s=1;place();ro.observe($('app'));if(v0==='bed')view('bed');
/* điểm người dùng ghim */
function drawPins(){pg.clear();for(const p of S.pins){const m=new THREE.Mesh(new THREE.ConeGeometry(.45,1.5,10),new THREE.MeshLambertMaterial({color:0xffc400}));m.rotation.x=Math.PI;m.position.set(X(p.lo),(Math.max(hAt(p.lo,p.la),p.z)+20)*S.ex/1000+.8,Zz(p.la));pg.add(m)}dirty=true}drawPins();$('load').remove();requestAnimationFrame(frame);
document.fonts?.ready.then(()=>{for(const l of LB)l.w=0;prof();dirty=true});
const saveFile=async(name,data)=>{if(DL)return DL.save({filename:name,data});if(window.claude)throw 0;
 if(IOS&&navigator.canShare)for(const type of['application/gpx+xml','application/xml','text/plain']){const files=[new File([data],name,{type})];if(!navigator.canShare({files}))continue;try{await navigator.share({files});return}catch(e){if(e.name==='AbortError')return false;break}} // iPhone: bảng Chia sẻ, chọn Lưu vào Tệp
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type:'application/gpx+xml'}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4e3)};
$('gl').addEventListener('webglcontextrestored',()=>{setTimeout(()=>{size();dirty=true},50)}); // iPhone có thể thu hồi bộ nhớ đồ họa khi ứng dụng chạy nền
document.addEventListener('visibilitychange',()=>{if(!document.hidden){last=performance.now();size();prof()}});
for(const t of['gesturestart','gesturechange'])$('view').addEventListener(t,e=>e.preventDefault());
document.addEventListener('focusout',()=>setTimeout(()=>{if(!/^(INPUT|SELECT)$/.test(document.activeElement?.tagName))scrollTo(0,0)},80)); // trả trang về chỗ cũ sau khi bàn phím đóng
window.KC={IOS,DAMS,S,R,n,calc,go,view,tab,idx,pt,near,slide,place,snap,refresh,colorRiver,levels,prof,hud,here,home,store,drawPins,esc,f1,RC,RT_,RN,PLACES,BOATS,KX,KY,VN,saveFile,stop,still,setMe:m=>{me=m;place()},setHud:f=>{hudX=f;hud()},meV:m=>new THREE.Vector3(X(m.lon),R.z[S.k]*S.ex/1000,Zz(m.lat)),onGrab:f=>ctl.addEventListener('start',f),dist:()=>cam.position.distanceTo(ctl.target)};
tab(S.tab);
}
