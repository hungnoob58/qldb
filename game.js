const $=s=>document.querySelector(s);
const FM={3:"Đỉnh cao",1:"Tốt",0:"Ổn định","-2":"Sa sút"};
const FIC={3:"🔥",1:"⬆️",0:"➡️","-2":"⬇️"};
const BIG=["real","mancity","barca","arsenal","liverpool","mu"];
const SAVE="fmmini_v3";
let P=RAW.map(r=>({id:r[0],name:r[1],orig:r[2],club:r[3],pos:r[4],nat:r[5],oNat:r[6],age:r[7],ovr:r[8],form:r[9],st:r[10],price:r[11],yrs:r[12]}));
let S={club:"cahn",budget:15,season:2026,tab:"squad",mode:"club",comp:"vl",cm:{},log:[],win:false,free:false,sel:1,q:"",lu:{},pick:null,last:null};
let loaded=false;try{const d=JSON.parse(localStorage.getItem(SAVE));if(d){P=d.P;S=d.S;S.pick=null;loaded=true}}catch(e){}
const save=()=>{PV++;ensureSquads();try{localStorage.setItem(SAVE,JSON.stringify({P,S}))}catch(e){}};
let tt;const toast=m=>{const t=$("#toast");t.innerHTML=m;t.className="on";clearTimeout(tt);tt=setTimeout(()=>t.className="",2800)};
const money=m=>"€"+(m>=1000?(m/1000).toFixed(2)+"B":m.toFixed(1)+"M");
const ISO={en:"gb-eng",sc:"gb-sct",wl:"gb-wls",sey:"sc",nir:"gb-nir"};
const flag=(id,w=20)=>{const k=ISO[id]||id;return`<img class=fl src="https://flagcdn.com/w40/${k}.png" width=${w} alt="${k}" onerror="this.outerHTML='<span class=fcode>${k.replace("gb-","").toUpperCase()}</span>'">`};
const nm=id=>E[id]?(E[id][2]?flag(id)+" ":"")+E[id][0]:"Tự do";
const nmt=id=>E[id]?E[id][0]:"Tự do";
const squad=id=>P.filter(p=>p.club===id&&!p.res),squadAll=id=>P.filter(p=>p.club===id),SQ=25;
const eff=p=>Math.min(S.cap||99,p.ovr+p.form);
const isVN=p=>p.nat===VNAME;
const u=id=>id===S.club||id==="vn";
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const RW=(p,x,ys)=>ys.map(y=>[p,x,y]);
const G1=RW("GK",.04,[.5]),D4=RW("DF",.2,[.12,.37,.63,.88]),D3=RW("DF",.2,[.25,.5,.75]),D5=RW("DF",.2,[.08,.29,.5,.71,.92]);
const F={"4-3-3":[...RW("GK",.04,[.5]),...RW("DF",.2,[.12,.37,.63,.88]),...RW("MF",.4,[.25,.5,.75]),...RW("FW",.62,[.2,.5,.8])],
"4-4-2":[...RW("GK",.04,[.5]),...RW("DF",.2,[.12,.37,.63,.88]),...RW("MF",.4,[.12,.37,.63,.88]),...RW("FW",.62,[.35,.65])],
"3-5-2":[...RW("GK",.04,[.5]),...RW("DF",.2,[.25,.5,.75]),...RW("MF",.4,[.08,.29,.5,.71,.92]),...RW("FW",.62,[.35,.65])],
"4-2-3-1":[...RW("GK",.04,[.5]),...RW("DF",.2,[.12,.37,.63,.88]),...RW("MF",.32,[.35,.65]),...RW("MF",.5,[.2,.5,.8]),...RW("FW",.65,[.5])],
"4-1-4-1":[...G1,...D4,...RW("MF",.31,[.5]),...RW("MF",.45,[.12,.37,.63,.88]),...RW("FW",.64,[.5])],
"4-3-2-1":[...G1,...D4,...RW("MF",.38,[.25,.5,.75]),...RW("MF",.52,[.33,.67]),...RW("FW",.65,[.5])],
"4-2-2-2":[...G1,...D4,...RW("MF",.32,[.35,.65]),...RW("MF",.5,[.2,.8]),...RW("FW",.64,[.35,.65])],
"4-1-2-1-2":[...G1,...D4,...RW("MF",.31,[.5]),...RW("MF",.42,[.3,.7]),...RW("MF",.53,[.5]),...RW("FW",.64,[.35,.65])],
"4-5-1":[...G1,...D4,...RW("MF",.4,[.08,.29,.5,.71,.92]),...RW("FW",.64,[.5])],
"3-4-3":[...G1,...D3,...RW("MF",.4,[.12,.37,.63,.88]),...RW("FW",.62,[.2,.5,.8])],
"3-4-1-2":[...G1,...D3,...RW("MF",.38,[.12,.37,.63,.88]),...RW("MF",.53,[.5]),...RW("FW",.64,[.35,.65])],
"5-3-2":[...G1,...D5,...RW("MF",.42,[.25,.5,.75]),...RW("FW",.62,[.35,.65])],
"5-4-1":[...G1,...D5,...RW("MF",.42,[.12,.37,.63,.88]),...RW("FW",.64,[.5])]};
const VH=["Nguyễn","Trần","Lê","Phạm","Hoàng","Vũ","Đặng","Bùi","Đỗ","Phan"],VM=["Văn","Quang","Hoàng","Tiến","Anh","Minh"],VT=["Tuấn","Hùng","Dũng","Nam","Long","Hải","Khoa","Phong","Tài","Đức","Việt","Sơn","Thành","Quân","Huy","Bảo"],FN=["Marco","Luis","Jonas","Pierre","Dani","Mateo","Hugo","Ivan","Kai","Tomas"],FS=["Silva","Rossi","Muller","Costa","Lopez","Novak","Berg","Diaz","Moreau","Klein"];
const NM={vn:0,
es:[["Álvaro","Sergio","Iker","Raúl","Dani","Adrián","Pablo","Hugo","Mikel","Unai"],["García","Martín","Romero","Navarro","Iglesias","Ortega","Molina","Vega","Castro","Ramos"]],
en:[["Jack","Harry","Oliver","Callum","Tom","Reece","Jordan","Mason","Ben","Luke"],["Walker","Hughes","Turner","Bennett","Cooper","Palmer","Hayes","Fletcher","Barnes","Wood"]],
it:[["Luca","Matteo","Federico","Andrea","Simone","Davide","Gianluca","Nicolò","Riccardo","Marco"],["Rossi","Ferrari","Esposito","Bianchi","Romano","Conti","Greco","Marino","Gallo","Costa"]],
de:[["Lukas","Jonas","Leon","Felix","Moritz","Tim","Niklas","Jan","Florian","Kai"],["Müller","Schneider","Fischer","Weber","Becker","Hoffmann","Koch","Richter","Wolf","Krüger"]],
fr:[["Antoine","Théo","Hugo","Maxime","Lucas","Nolan","Yanis","Kévin","Romain","Baptiste"],["Martin","Bernard","Dubois","Moreau","Laurent","Lefebvre","Girard","Fontaine","Rousseau","Mercier"]],
jp:[["Takumi","Kenta","Daiki","Haruto","Ryo","Shota","Yuto","Kaito","Sora","Hiroki"],["Sato","Suzuki","Takahashi","Tanaka","Watanabe","Ito","Yamamoto","Nakamura","Kobayashi","Kato"]],
kr:[["Min-jae","Hyun-woo","Seung-ho","Jae-hyun","Dong-jun","Tae-yang","Ji-hoon","Woo-jin","Sung-min","Joon-ho"],["Kim","Lee","Park","Choi","Jung","Kang","Cho","Yoon","Jang","Lim"]],
ar:[["Khalid","Salem","Faisal","Nasser","Abdullah","Yazan","Omar","Saud","Hamad","Tariq"],["Al-Dawsari","Al-Ghamdi","Al-Harbi","Al-Qahtani","Al-Mutairi","Al-Shehri","Al-Otaibi","Al-Zahrani","Hakimi","Saleh"]],
th:[["Somchai","Chanathip","Teerasil","Supachok","Pattarapong","Kritsada","Nattapon","Worachit","Sarach","Ekanit"],["Srisuk","Pratumthong","Chaiyasit","Wongsa","Kaewmanee","Boonmee","Saetang","Thongchai","Rattana","Phuwadol"]],
cn:[["Wei","Lei","Hao","Jian","Yu","Chen","Tao","Ming","Zhi","Peng"],["Wang","Li","Zhang","Liu","Chen","Yang","Huang","Zhao","Wu","Zhou"]],
my:[["Faisal","Safawi","Syafiq","Arif","Hairul","Dion","Aidil","Zaquan","Nazmi","Syazwan"],["Halim","Rasid","Ahmad","Aziz","Ismail","Hakim","Rahman","Yusof","Kamal","Osman"]]};
const LBL={vn:VNAME,en:"Anh",es:"Tây Ban Nha",it:"Ý",de:"Đức",fr:"Pháp",jp:"Nhật Bản",kr:"Hàn Quốc",ar:"Ả Rập Xê Út",th:"Thái Lan",cn:"Trung Quốc",my:"Malaysia"};
const RG={};C.forEach(c=>{const r={vl:"vn",epl:"en",ll:"es",sa:"it",bl:"de",l1:"fr"}[c.id];if(r)c.t.forEach(t=>RG[t]=r)});
Object.assign(RG,{kobe:"jp",urawa:"jp",ulsan:"kr",alhilal:"ar",alnassr:"ar",buriram:"th",shport:"cn",johor:"my"});
const genName=c=>{const r=RG[c]||"en";return r==="vn"?`${rnd(VH)} ${rnd(VM)} ${rnd(VT)}`:`${rnd(NM[r][0])} ${rnd(NM[r][1])}`};
if(!loaded){let id=1000;const need={GK:2,DF:6,MF:6,FW:4};
 Object.keys(E).filter(c=>!E[c][2]).forEach(c=>{const vl=VL.includes(c),have={};P.filter(p=>p.club===c).forEach(p=>have[p.pos]=(have[p.pos]||0)+1);
  for(const pos in need)for(let i=have[pos]||0;i<need[pos];i++){const o=Math.max(55,E[c][1]-(vl?7:6)+Math.floor(Math.random()*7)-3),n=genName(c);
   P.push({id:id++,name:n,orig:n,club:c,pos,nat:LBL[RG[c]||"en"],oNat:LBL[RG[c]||"en"],age:19+Math.floor(Math.random()*15),ovr:o,form:0,st:100,price:+Math.max(.1,((o-55)/10)**2*(vl?.3:6)).toFixed(1),yrs:0})}})}
if(loaded&&!S.nv)P.filter(p=>p.id>=1000).forEach(p=>{p.name=p.orig=genName(p.club);p.nat=p.oNat=LBL[RG[p.club]||"en"]});
S.nv=1;if(loaded&&!S.nv2){RAW.forEach(r=>{if(!P.some(p=>p.id===r[0]))P.push({id:r[0],name:r[1],orig:r[2],club:r[3],pos:r[4],nat:r[5],oNat:r[6],age:r[7],ovr:r[8],form:r[9],st:r[10],price:r[11],yrs:r[12]})});S.nv2=1}frFill();if((S.cv||0)<4){["wc","ac","aff","sea","fr"].forEach(k=>delete S.cm[k]);S.cv=4}
const pool=id=>id==="vn"?P.filter(isVN):squad(id);
function autoXI(id,f){const pl=pool(id).sort((a,b)=>eff(b)-eff(a)),used=new Set();if(pl.length<11)return null;
 return F[f].map(([pos])=>{const fr=x=>!used.has(x.id),p=pl.find(x=>fr(x)&&x.pos===pos)||pl.find(x=>fr(x)&&(pos==="GK")===(x.pos==="GK"))||pl.find(fr);used.add(p.id);return p.id})}
function curLu(id){const pl=pool(id);if(pl.length<11)return null;let l=S.lu[id];
 if(!l||l.xi.length!==11||l.xi.some(i=>!pl.some(p=>p.id===i))){const f=l?l.f:"4-3-3";l=S.lu[id]={f,xi:autoXI(id,f)}}return l}
const lineupFor=id=>(id===S.club||id==="vn")?curLu(id):{f:"4-3-3",xi:autoXI(id,"4-3-3")};
function ovr(id){
  const pl=pool(id),lu=pl.length>=11?lineupFor(id):null;
  if(!lu||!lu.xi)return id==="vn"?62:E[id][1];
  const sl=F[lu.f];let s=0;lu.xi.forEach((pid,i)=>{const p=pl.find(x=>x.id===pid);s+=p?eff(p)-(p.pos!==sl[i][0]?7:0)-(p.st<60?4:0):55});
  const a=s/11;return id==="vn"?Math.round(a):Math.round(E[id][1]*.4+.6*a);
}
// ---------- ENGINE GIẢI ĐẤU ----------
function pow2(n){let s=1;while(s<n)s*=2;return s}
function initComp(c){
  if(c.k==="f")return{r:0,R:8,hist:[],champ:null};
  if(c.id==="ac")c.t=Object.keys(CFM).filter(i=>CFM[i]==="afc").sort((a,b)=>S.fr[b]-S.fr[a]).slice(0,24);
  if(c.ev&&S.season%c.ev[0]!==c.ev[1])return{off:true,hist:[],champ:null};
  if(c.k==="c")return{alive:[...c.t],hist:[],champ:null};
  if(c.k==="w"){const st={ph:c.cf?"q":"g",r:0,ko:c.ko,drawn:false,hist:[],champ:null};
    if(c.cf){st.hosts=hostsOf(S.season);st.Q={};st.maxR=0;for(const k in CF){const f=CF[k],hs=st.hosts.filter(h=>f.t.includes(h)),G=mkGroups(f.t.filter(t=>!st.hosts.includes(t)),f.g);st.Q[k]={n:f.n,d:f.d-hs.length,p:f.p,G};G.forEach(g=>st.maxR=Math.max(st.maxR,g.rounds.length))}}
    else st.dr=makeDraw(c,c.t,[]);
    return st}
  return{r:0,rounds:rr(c.t),tab:mkTab(c.t),hist:[],champ:null};
}
const rr=t=>{t=[...t];if(t.length%2)t.push(null);const n=t.length,rounds=[];for(let r=0;r<n-1;r++){const m=[];for(let i=0;i<n/2;i++){const a=t[i],b=t[n-1-i];if(a&&b)m.push(r%2?[b,a]:[a,b])}rounds.push(m);t.splice(1,0,t.pop())}return rounds};
const mkTab=t=>Object.fromEntries(t.map(x=>[x,{w:0,d:0,l:0,gf:0,ga:0}]));
const CFM={};for(const k in CF){CF[k].t.forEach(x=>CFM[x]=k);(CF[k].host||[]).forEach(x=>CFM[x]=k)}["ph","sg","mm","kh","la"].forEach(x=>CFM[x]="afc");
const confOf=id=>CFM[id];
function frFill(){S.fr=S.fr||{};S.fr0=S.fr0||{};Object.keys(E).filter(id=>E[id][2]&&S.fr[id]==null).forEach(id=>{S.fr[id]=Math.round(1200+((id==="vn"?64:E[id][1])-60)*22);S.fr0[id]=S.fr[id]})}
function frUpdate(h,c){const I=c.id==="fr"?10:/Vòng loại|Play-off/.test(h.n)?25:c.id==="wc"?(h.ko?60:50):c.id==="ac"?(h.ko?50:35):30;
  h.res.forEach(r=>{const A=S.fr[r.a],B=S.fr[r.b];if(A==null||B==null)return;const We=1/(Math.pow(10,-(A-B)/600)+1),W=r.ga>r.gb?1:r.ga<r.gb?0:r.pen?(r.pen===r.a?.75:.25):.5,P=I*(W-We);S.fr[r.a]=+(A+P).toFixed(1);S.fr[r.b]=+(B-P).toFixed(1)})}
function mkGroups(t,n){const s=[...t].sort((a,b)=>(S.fr[b]||0)-(S.fr[a]||0)),G=Array.from({length:n},()=>({t:[]}));s.forEach((x,i)=>G[i%n].t.push(x));G.forEach(g=>{g.rounds=rr(g.t);g.tab=mkTab(g.t)});return G}
function qRank(q){return q.G.flatMap((g,gi)=>sortT(g.tab).map(([id,s],i)=>({id,i,g:gi,p:pts(s),d:s.gf-s.ga,f:s.gf}))).sort((a,b)=>a.i-b.i||b.p-a.p||b.d-a.d||b.f-a.f)}
const okConf=(c,g,t)=>{if(c.id!=="wc")return true;const k=confOf(t);return g.filter(x=>confOf(x)===k).length<(k==="uefa"?2:1)};
function makeDraw(c,teams,hosts=[]){
  const n=teams.length/4,fr=id=>S.fr[id]||0,host=hosts.filter(h=>teams.includes(h)),hg=[0,1,3];
  const s=[...teams].sort((a,b)=>fr(b)-fr(a)),rest=s.filter(x=>!host.includes(x)),p1=[...host,...rest.slice(0,n-host.length)],o=rest.slice(n-host.length);
  const pots=[p1,o.slice(0,n),o.slice(n,2*n),o.slice(2*n)];
  for(let k=0;k<300;k++){
    const G=Array.from({length:n},()=>[]),seq=[];let ok=true;
    host.forEach((t,i)=>{G[hg[i]].push(t);seq.push({t,gi:hg[i],pot:0,pre:1})});
    pots.forEach((pot,pi)=>{if(!ok)return;const bag=pot.filter(t=>!host.includes(t)).sort(()=>Math.random()-.5);
      for(const t of bag){const v=G.map((g,gi)=>gi).filter(gi=>G[gi].length===pi&&okConf(c,G[gi],t));if(!v.length){ok=false;break}G[v[0]].push(t);seq.push({t,gi:v[0],pot:pi})}});
    if(ok)return{pots,seq,groups:G}}
  const G=Array.from({length:n},()=>[]),seq=[];pots.forEach((pot,pi)=>pot.forEach((t,i)=>{G[i].push(t);seq.push({t,gi:i,pot:pi})}));return{pots,seq,groups:G}}
function applyDraw(st){st.G=st.dr.groups.map(t=>({t:[...t],rounds:rr(t),tab:mkTab(t)}));st.drawn=true}
C.forEach(c=>{if(!S.cm[c.id])S.cm[c.id]=initComp(c)});
const pts=s=>s.w*3+s.d;
const apTab=(tab,r)=>{const A=tab[r.a],B=tab[r.b];A.gf+=r.ga;A.ga+=r.gb;B.gf+=r.gb;B.ga+=r.ga;if(r.ga>r.gb){A.w++;B.l++}else if(r.ga<r.gb){B.w++;A.l++}else{A.d++;B.d++}};
const sortT=t=>Object.entries(t).sort((a,b)=>pts(b[1])-pts(a[1])||(b[1].gf-b[1].ga)-(a[1].gf-a[1].ga)||b[1].gf-a[1].gf);
const sorted=st=>sortT(st.tab);
const done=c=>{const s=S.cm[c.id];return s.off||!!s.champ||!!(s.R&&s.r>=s.R)};

function pois(l){const L=Math.exp(-Math.max(.15,Math.min(4.5,l)));let k=0,p=1;do{k++;p*=Math.random()}while(p>L);return k-1}
const TPOS={pos:6,press:3,cnt:-6,lng:-4,def:-3,atk:2,wng:0,bal:0};
const PFC={};let PV=0;
function profile(id){
  const usr=u(id);if(!usr&&PFC[id]&&PFC[id].v===PV)return PFC[id].p;
  const pl=pool(id),lu=pl.length>=11?lineupFor(id):null;let p;
  if(!lu||!lu.xi){const r=id==="vn"?62:(E[id]?E[id][1]:60);p={att:r,mid:r,def:r,gk:r,sh:r,ctl:1,st:100,xi:null}}
  else{const sl=F[lu.f],g={GK:[],DF:[],MF:[],FW:[]},xi=[];let st=0;
    lu.xi.forEach((pid,i)=>{const q=pl.find(x=>x.id===pid),pos=sl[i][0],v=eff(q)-(q.pos!==pos?7:0)-(q.st<60?4:0);g[pos].push(v);xi.push({p:q,pos,v});st+=q.st});
    const av=a=>a.length?a.reduce((s,x)=>s+x,0)/a.length:55,mf=av(g.MF),fw=av(g.FW),df=av(g.DF),gk=av(g.GK),bl=x=>id==="vn"||!E[id]?x:E[id][1]*.4+x*.6;
    p={att:bl(fw*.62+mf*.38)+(g.FW.length-2)*1.5+(g.MF.length-3.5)*.5,mid:bl(mf),def:bl(df*.62+mf*.2+gk*.18)+(g.DF.length-4)*1.5,gk:bl(gk),sh:bl(fw*.7+mf*.3),ctl:Math.sqrt(g.MF.length/3.5),st:st/11,xi}}
  if(!usr)PFC[id]={v:PV,p};return p}
const sideN=(pf,tk,red,m)=>{const fat=m/90*TAC[tk].fat*(2+(100-pf.st)*.2);return{att:pf.att+TAC[tk].f*14-7*red-fat,def:pf.def-TAC[tk].a*14-7*red-fat,mid:pf.mid+(pf.ctl-1)*8+TPOS[tk]-5*red-fat,gk:pf.gk,sh:pf.sh-fat/2}};
const poss=(A,B)=>Math.max(.28,Math.min(.72,1/(1+Math.exp(-(A.mid-B.mid)/14))));
const crate=(A,B,pa)=>Math.min(.7,.135*Math.pow(2*pa,.7)*Math.exp((A.att-B.def)/52));
const xgOf=(v,gk)=>Math.max(.03,Math.min(.5,.105*Math.exp((v-gk)/70)));
function expG(a,b){const pa=profile(a),pb=profile(b),A=sideN(pa,tacOf(a),0,45),B=sideN(pb,tacOf(b),0,45),p=poss(A,B);return[90*crate(A,B,p)*xgOf(A.sh,B.gk),90*crate(B,A,1-p)*xgOf(B.sh,A.gk)]}
function shoot(P,Q){const c=x=>Math.max(.4,Math.min(.95,x)),pp=c(.76+(P.sh-Q.gk)/260),qq=c(.76+(Q.sh-P.gk)/260);let x=0,y=0;for(let i=0;i<5;i++){if(Math.random()<pp)x++;if(Math.random()<qq)y++}let g=0;while(x===y&&g++<50){if(Math.random()<pp)x++;if(Math.random()<qq)y++}return x>=y}
function sim(a,b,ko){if(S.force&&S.force.a===a&&S.force.b===b)return S.force;
  const[la,lb]=expG(a,b);let ga=pois(la),gb=pois(lb);
  if(S.win){if(u(a)&&!u(b)){ga=5;gb=0}else if(u(b)&&!u(a)){gb=5;ga=0}}
  let pen=null;if(ko&&ga===gb){ga+=pois(la*.28);gb+=pois(lb*.28);if(ga===gb)pen=shoot(profile(a),profile(b))?a:b}
  return{a,b,ga,gb,pen}}
const NR={};
function natRoster(id){if(NR[id])return NR[id];let h=hid(id);const rg=()=>{h=(h*1103515245+12345)>>>0;return h/4294967296},reg={uefa:["en","es","it","de","fr"],caf:["fr","ar","en"],afc:["jp","kr","ar","th","cn","my"],conmebol:["es"],concacaf:["es"],ofc:["en"]}[confOf(id)]||["en"],r=reg[Math.floor(rg()*reg.length)];
  return NR[id]=Array.from({length:11},()=>NM[r][0][Math.floor(rg()*10)]+" "+NM[r][1][Math.floor(rg()*10)])}
const xiNames=id=>{const pl=pool(id);if(pl.length<11)return natRoster(id);const l=lineupFor(id);return l&&l.xi?l.xi.map(i=>(pl.find(p=>p.id===i)||{name:"?"}).name):natRoster(id)};
function scorer(id){const pl=pool(id);if(!pl.length)return natRoster(id)[7+Math.floor(Math.random()*4)];
  const w=pl.map(p=>({FW:5,MF:2.5,DF:.7,GK:0}[p.pos])*Math.pow(eff(p)/80,6));let r=Math.random()*w.reduce((a,b)=>a+b,0),i=0;while(i<w.length-1&&(r-=w[i])>0)i++;return pl[i].name}
function userNote(r,c){
  const my=u(r.a)?r.a:u(r.b)?r.b:null;if(!my)return;
  if(!r.ev){r.ev=[];for(let i=0;i<r.ga;i++)r.ev.push({m:1+Math.floor(Math.random()*90),t:"a",n:scorer(r.a)});
  for(let i=0;i<r.gb;i++)r.ev.push({m:1+Math.floor(Math.random()*90),t:"b",n:scorer(r.b)});
  r.ev.sort((x,y)=>x.m-y.m)}S.last={...r,cn:c.n};
  const f=my===r.a?r.ga:r.gb,g=my===r.a?r.gb:r.ga,sc=r.ev.filter(e=>e.t===(my===r.a?"a":"b")).map(e=>`${e.n} ${e.m}'`);
  const w=f>g||r.pen===my;if(c.k!=="f")S.budget+=f>g?1.5:f===g?.5:0;
  S.log.unshift(`<b>[${c.n}] ${nm(r.a)} ${r.ga}-${r.gb} ${nm(r.b)}</b>${r.pen?` (pen: ${nm(r.pen)} thắng)`:""} ${w?"✅":f===g?"🟰":"❌"}${sc.length?`<br><span class=mu>⚽ ${sc.join(", ")}</span>`:""}`);
  if(my!=="vn"&&!S.stam)squad(my).forEach(p=>p.st=Math.max(50,p.st-4));
}
function frPairs(){const t=C.find(x=>x.id==="fr").t,s=t.map(id=>[id,S.fr[id]+(Math.random()+Math.random()+Math.random()-1.5)*220]).sort((a,b)=>b[1]-a[1]).map(x=>x[0]),p=[];for(let i=0;i+1<s.length;i+=2)p.push([s[i],s[i+1]]);return p}
function stepF(c,st){const pairs=st.pl||frPairs();delete st.pl;const res=pairs.map(([a,b])=>sim(a,b,0));res.forEach(r=>userNote(r,c));frUpdate({n:"Giao hữu",res},c);
  st.hist.push({n:"Cửa sổ giao hữu "+(st.r+1),res:res.filter(r=>u(r.a)||u(r.b))});st.r++}
function friendTick(){const c=C.find(x=>x.id==="fr"),st=S.cm.fr;if(c&&st&&!done(c))stepF(c,st)}
function stepW(c,st){
  const res=[],play=(a,b,ko,tab)=>{const r=sim(a,b,ko);if(tab)apTab(tab,r);userNote(r,c);res.push(r);return r};
  if(st.ph==="q"){
    Object.values(st.Q).forEach(q=>q.G.forEach(g=>(g.rounds[st.r]||[]).forEach(([a,b])=>play(a,b,0,g.tab))));
    st.hist.push({n:"Vòng loại · lượt "+(st.r+1),res});if(++st.r<st.maxR)return;
    st.direct=[...st.hosts];const po=[];
    for(const k in st.Q){const q=st.Q[k],o=qRank(q);q.dir=o.slice(0,q.d).map(x=>x.id);q.po=o.slice(q.d,q.d+q.p).map(x=>x.id);st.direct.push(...q.dir);po.push(...q.po)}
    po.sort((a,b)=>S.fr[b]-S.fr[a]);st.po=po;st.seed=po.slice(0,2);st.pairs=[[po[2],po[5]],[po[3],po[4]]];st.ph="po1";st.r=0;
    toast(st.direct.includes("vn")?"Việt Nam giành vé trực tiếp dự World Cup!":po.includes("vn")?"Việt Nam vào play-off liên lục địa!":"Việt Nam bị loại ở vòng loại World Cup.");
  }else if(st.ph==="po1"||st.ph==="po2"){
    const rs=st.pairs.map(([a,b])=>play(a,b,1)),w=rs.map(r=>r.pen||(r.ga>r.gb?r.a:r.b));
    st.hist.push({n:"Play-off liên lục địa · "+(st.ph==="po1"?"bán kết":"chung kết"),res,po:1});
    if(st.ph==="po1"){st.pairs=[[st.seed[0],w[0]],[st.seed[1],w[1]]];st.ph="po2"}
    else{st.qual=[...st.direct,...w];st.ph="g";st.r=0;st.drawn=false;st.dr=makeDraw(c,st.qual,st.hosts);toast(st.qual.includes("vn")?"Việt Nam dự World Cup! Chờ lễ bốc thăm.":"Đã đủ 48 đội. Chờ lễ bốc thăm.")}
  }else{
    if(!st.drawn)applyDraw(st);
    st.G.forEach(g=>(g.rounds[st.r]||[]).forEach(([a,b])=>play(a,b,0,g.tab)));
    st.hist.push({n:"Vòng bảng · lượt "+(st.r+1),res});st.r++;
    if(st.r<3)return;
    const f=st.G.flatMap((g,gi)=>sortT(g.tab).map(([id,s],i)=>({id,i,g:gi,p:pts(s),d:s.gf-s.ga,f:s.gf}))),cmp=(a,b)=>b.p-a.p||b.d-a.d||b.f-a.f,
      all=[...f.filter(x=>x.i<2).sort((a,b)=>a.i-b.i||cmp(a,b)),...f.filter(x=>x.i===2).sort(cmp).slice(0,c.ko-2*st.G.length)];
    const A=all.slice(0,c.ko/2),B=all.slice(c.ko/2).reverse();A.forEach((x,i)=>{if(x.g===B[i].g){const j=(i+1)%B.length;[B[i],B[j]]=[B[j],B[i]]}});
    st.alive=[];A.forEach((x,i)=>st.alive.push(x.id,B[i].id));st.ph="k";st.ord=1;st.r=0}
}
function step(c){
  const st=S.cm[c.id];if(st.champ||st.off)return;
  if(c.k==="f")stepF(c,st);
  else if(c.k==="l"){
    const res=st.rounds[st.r].map(([a,b])=>sim(a,b,0));res.forEach(r=>{apTab(st.tab,r);userNote(r,c)});
    st.hist.push({n:"Vòng "+(st.r+1),res});st.r++;
    if(st.r>=st.rounds.length)st.champ=sorted(st)[0][0];
  }else if(c.k==="w"&&st.ph!=="k")stepW(c,st);
  else{
    const s=pow2(st.alive.length),{pl,by}=koPlan(st);delete st.plan;
    const res=[];for(let i=0;i<pl.length;i+=2)res.push(sim(pl[i],pl[i+1],1));
    res.forEach(r=>userNote(r,c));
    st.alive=[...by,...res.map(r=>r.pen||(r.ga>r.gb?r.a:r.b))];
    st.hist.push({n:s===2?"Chung kết":s===4?"Bán kết":s===8?"Tứ kết":"Vòng "+s+" đội",res,by,ko:1});
    if(st.alive.length===1)st.champ=st.alive[0];
  }
  if(c.k!=="f"){recGoals(st.hist[st.hist.length-1].res,c);if(c.g==="Đội tuyển")frUpdate(st.hist[st.hist.length-1],c);S.fx=(S.fx||0)+1;if(S.fx%3===0)friendTick()}
  P.forEach(p=>{if(Math.random()<.08)p.form=rnd([3,1,1,0,0,0,-2])});
  if(st.champ)(S.hon=S.hon||[]).push({s:S.season,c:c.n,t:st.champ});
  if(st.champ&&u(st.champ)){S.budget+=c.pz;toast(`🏆 ${nm(st.champ)} vô địch ${c.n}! Thưởng ${money(c.pz)}`)}
  S.log=S.log.slice(0,40);
}
function koPlan(st){if(st.plan)return st.plan;const s=pow2(st.alive.length);let pl=[...st.alive],by=[];
  if(!st.ord){if(s>pl.length){pl.sort((a,b)=>ovr(b)-ovr(a));by=pl.splice(0,s-pl.length)}pl.sort(()=>Math.random()-.5)}
  return st.plan={pl,by,pairs:pl.reduce((r,x,i)=>i%2?r:[...r,[x,pl[i+1]]],[])}}
function nextUM(c){const st=S.cm[c.id];if(st.champ||st.off)return null;const f=a=>(a||[]).find(([x,y])=>u(x)||u(y));
  if(c.k==="l")return f(st.rounds[st.r]);
  if(c.k==="f")return f(st.pl=st.pl||frPairs());
  if(c.k==="w"){
    if(st.ph==="q")return f(Object.values(st.Q).flatMap(q=>q.G.flatMap(g=>g.rounds[st.r]||[])));
    if(st.ph==="po1"||st.ph==="po2")return f(st.pairs);
    if(st.ph==="g")return st.drawn?f(st.G.flatMap(g=>g.rounds[st.r]||[])):null}
  return f(koPlan(st).pairs)}
function playRound(){const c=C.find(x=>x.id===S.comp),st=S.cm[c.id];if(c.k==="w"&&st.ph==="g"&&!st.drawn)return openDraw(c);const um=nextUM(c);S.last=null;if(um)return live(um[0],um[1],c);step(c);save();render()}
function recGoals(res,c){const m=(S.gs=S.gs||{})[c.id]=(S.gs[c.id]||{});
  const add=(n,t)=>{if(n.startsWith("Cầu thủ số"))return;const k=n+"|"+t;m[k]=(m[k]||0)+1};
  res.forEach(r=>{if(r.ev)r.ev.forEach(e=>add(e.n,e.t==="a"?r.a:r.b));else{for(let i=0;i<r.ga;i++)add(scorer(r.a),r.a);for(let i=0;i<r.gb;i++)add(scorer(r.b),r.b)}})}
function prog(p){const a=p.age,d=a<=23?Math.floor(Math.random()*4):a<=28?Math.floor(Math.random()*3)-1:a<=32?-Math.floor(Math.random()*3):-1-Math.floor(Math.random()*3);
  const o=Math.max(40,Math.min(S.cap||99,p.ovr+d));p.price=+Math.max(.1,p.price*(1+(o-p.ovr)*.08)).toFixed(1);p.ovr=o;p.form=0}
function newSeasonAsk(){if(confirm("Sang mùa giải mới? Bảng đấu được làm mới, cầu thủ thêm 1 tuổi và thay đổi chỉ số, CLB nhận tiền tài trợ."))newSeason()}
function playQuick(){const c=C.find(x=>x.id===S.comp);S.last=null;step(c);save();render()}
// ---------- TRẬN ĐẤU TRỰC TIẾP ----------


function newMatch(a,b,ko){const z=()=>({sh:0,sot:0,xg:0,pos:0,cor:0,fou:0,yc:0,rc:0});
  return{L:{a,b,ga:0,gb:0,ev:[],pen:null},min:0,end:90,done:0,ko:!!ko,red:{a:0,b:0},msgs:[],act:[],pf:{a:profile(a),b:profile(b)},tc:{a:null,b:null},st:{a:z(),b:z()},ps:.5}}
const tcM=(M,s)=>M.tc[s]||tacOf(s==="a"?M.L.a:M.L.b);
function pickShooter(pf,id){
  if(!pf.xi){const r=natRoster(id);return{n:r[7+Math.floor(Math.random()*4)],v:pf.sh}}
  const w=pf.xi.map(x=>({FW:5,MF:2.2,DF:.5,GK:0}[x.pos])*Math.pow(x.v/80,5));let r=Math.random()*w.reduce((s,x)=>s+x,0),i=0;while(i<w.length-1&&(r-=w[i])>0)i++;return{n:pf.xi[i].p.name,v:pf.xi[i].v}}
function engMin(M){
  const L=M.L,m=++M.min,ids={a:L.a,b:L.b},OP={a:"b",b:"a"};
  if([55,65,75,82].includes(m))["a","b"].forEach(s=>{const id=ids[s];if(u(id))return;const gd=s==="a"?L.ga-L.gb:L.gb-L.ga;let nt=null;if(gd<0)nt=gd<=-2?"atk":"press";else if(gd>0&&m>=70)nt=gd>=2?"def":"cnt";if(nt&&nt!==tcM(M,s)){M.tc[s]=nt;M.msgs.push(`📋 ${m}' ${nm(id)} chuyển sang ${TAC[nt].n.toLowerCase()}`)}});
  if([62,70,77].includes(m))["a","b"].forEach(s=>{if(!u(ids[s])&&Math.random()<.7)M.msgs.push(`🔄 ${m}' ${nm(ids[s])} thay người`)});
  const A=sideN(M.pf.a,tcM(M,"a"),M.red.a,m),B=sideN(M.pf.b,tcM(M,"b"),M.red.b,m),pa=poss(A,B),et=m>90?.85:1,SD={a:A,b:B},cr={a:crate(A,B,pa)*et,b:crate(B,A,1-pa)*et};
  M.ps=pa;M.st.a.pos+=pa;M.st.b.pos+=1-pa;
  const cheat=S.win&&u(L.a)!==u(L.b);if(cheat){cr.a=cr.b=0;const s=u(L.a)?"a":"b";if(m%13===5&&(s==="a"?L.ga:L.gb)<5)cr[s]=1}
  ["a","b"].forEach(s=>{const o=OP[s],st=M.st[s];
    if(Math.random()<cr[s]){const sh=pickShooter(M.pf[s],ids[s]),xg=xgOf(sh.v+SD[s].sh-M.pf[s].sh,SD[o].gk),r=Math.random();let k;
      if(cheat||r<xg)k="goal";else{const q=Math.random();k=q<.38?"save":q<.46?"post":"miss"}
      st.sh++;st.xg+=xg;if(k==="goal"||k==="save")st.sot++;
      if(k==="goal"){s==="a"?L.ga++:L.gb++;L.ev.push({m,t:s,n:sh.n})}
      M.act.push({m,s,k,n:sh.n,xg});
      if(k==="save"&&Math.random()<.32){st.cor++;M.act.push({m,s,k:"corner"})}}
    if(Math.random()<.1*(TAC[tcM(M,s)].fat>1.5?1.4:1)){st.fou++;const pf=M.pf[s],nn=pf.xi?pf.xi[1+Math.floor(Math.random()*10)].p.name:natRoster(ids[s])[1+Math.floor(Math.random()*9)];
      if(Math.random()<.16){if(Math.random()<.04){M.red[s]++;st.rc++;M.act.push({m,s,k:"red",n:nn});M.msgs.push(`🟥 ${m}' ${nn} (${nm(ids[s])}) bị truất quyền thi đấu!`)}else{st.yc++;M.act.push({m,s,k:"yellow",n:nn});M.msgs.push(`🟨 ${m}' thẻ vàng cho ${nn} (${nm(ids[s])})`)}}}});
  if(m>=M.end){
    if(M.ko&&L.ga===L.gb){if(M.end===90){M.end=120;M.msgs.push("⏱ Hết 90 phút hòa nhau, bước vào hiệp phụ!")}else{L.pen=shoot(M.pf.a,M.pf.b)?L.a:L.b;M.msgs.push(`🥅 Hòa sau hiệp phụ. ${nm(L.pen)} thắng loạt luân lưu!`);M.done=1}}
    else M.done=1}
}
const tickMin=engMin;
function mvApply(M){M.applied=1;while(!M.done)engMin(M);const L=M.L;S.force={a:L.a,b:L.b,ga:L.ga,gb:L.gb,pen:L.pen,ev:L.ev};step(M.c);S.force=null;save();render()}
function live(a,b,c){const st=S.cm[c.id],ko=c.k==="c"||(c.k==="w"&&(st.ph==="k"||st.ph[0]==="p")),M=newMatch(a,b,ko);M.L.cn=c.n;openViewer(M.L,{...M,live:1,c,my:u(a)?a:b})}
function mvPf(){const s=MV.my===MV.L.a?"a":"b";MV.pf[s]=profile(MV.my)}
function mvShape(M){const f=curLu(M.my).f,T=M.my===M.L.a?M.A:M.B,s=M.my===M.L.a,nz=xiNames(M.my);
  F[f].forEach(([p,x,y],i)=>{const sh=p==="GK"?0:TAC[tacOf(M.my)].sh;T[i].bu=s?x+sh:1-x-sh;T[i].bv=y;T[i].pos=p;T[i].name=nz[i]||""})}
function mvTac(v){(S.tac=S.tac||{})[MV.my]=v;mvShape(MV);mvSay(`📋 ${MV.min}' ${nm(MV.my)} chuyển sang chiến thuật ${TAC[v].n.toLowerCase()}`);save()}
function mvForm(f){const M=MV,l=curLu(M.my),pl=pool(M.my),cur=l.xi.map(i=>pl.find(p=>p.id===i)),used=new Set();
  l.xi=F[f].map(([pos])=>{const fr=p=>!used.has(p.id),p=cur.find(x=>fr(x)&&x.pos===pos)||cur.find(fr);used.add(p.id);return p.id});l.f=f;
  mvShape(M);mvPf();mvSay(`📋 ${M.min}' ${nm(M.my)} đổi sơ đồ ${f}`);save();mvPanel()}
function mvPanel(){const M=MV,e=$("#mvl");if(!M||!M.live||!e)return;
  const l=curLu(M.my),pl=pool(M.my),xi=l.xi.map(i=>pl.find(p=>p.id===i)),bn=pl.filter(p=>!l.xi.includes(p.id)).sort((p,q)=>eff(q)-eff(p)).slice(0,12);
  e.innerHTML=`<select style="max-width:100px" onchange="mvForm(this.value)">${Object.keys(F).map(f=>`<option ${f===l.f?"selected":""}>${f}</option>`).join("")}</select><select style="max-width:160px" onchange="mvTac(this.value)">${Object.entries(TAC).map(([k,v])=>`<option value=${k} ${tacOf(M.my)===k?"selected":""}>${v.n}</option>`).join("")}</select>
  <select id=so style="max-width:170px">${xi.map(p=>`<option value=${p.id}>${p.pos} ${p.name}</option>`).join("")}</select><span>→</span><select id=si style="max-width:170px">${bn.map(p=>`<option value=${p.id}>${p.pos} ${p.name} (${eff(p)})</option>`).join("")}</select><button class=sm onclick=mvSub() ${M.subs>=5?"disabled":""}>Thay người (${M.subs}/5)</button>`}
function mvSub(){const M=MV,o=+$("#so").value,i=+$("#si").value,l=curLu(M.my),k=l.xi.indexOf(o);if(k<0||M.subs>=5||l.xi.includes(i))return;
  const pl=pool(M.my);l.xi[k]=i;M.subs++;mvPf();mvShape(M);mvSay(`🔄 ${M.min}' ${nm(M.my)}: ${pl.find(p=>p.id===i).name} vào thay ${pl.find(p=>p.id===o).name}`);mvPanel();save()}
const TAC={atk:{n:"Tấn công",f:.3,a:.25,sh:.05,fat:1,d:"đẩy cao, ghi nhiều bàn hơn nhưng dễ thủng lưới."},bal:{n:"Cân bằng",f:0,a:0,sh:0,fat:1,d:"cân bằng giữa tấn công và phòng ngự."},def:{n:"Phòng ngự",f:-.3,a:-.2,sh:-.05,fat:.9,d:"lùi sâu, khó thủng lưới nhưng ít cơ hội ghi bàn."},
press:{n:"Pressing tổng lực",f:.22,a:.05,sh:.04,fat:1.7,d:"gây áp lực toàn sân, tăng cơ hội ghi bàn nhưng tốn thể lực gấp rưỡi."},cnt:{n:"Phản công",f:.1,a:-.1,sh:-.03,fat:1,d:"nhường bóng chờ phản công, hiệu quả hơn khi gặp đội mạnh hơn."},
pos:{n:"Kiểm soát bóng",f:.1,a:-.05,sh:.02,fat:1.1,d:"giữ bóng lâu, giảm cơ hội của đối thủ, tạo cơ hội đều."},lng:{n:"Bóng dài",f:.1,a:.15,sh:.01,fat:.9,d:"bóng dài lên tiền đạo, ít tốn sức nhưng phòng ngự kém hơn."},wng:{n:"Đá biên",f:.15,a:.1,sh:.02,fat:1,d:"dồn cánh tạt bóng, tăng cơ hội nhưng bỏ ngỏ hai biên."}};
const AIT=["bal","bal","pos","cnt","press","wng","atk","def","lng"],hid=id=>{let h=0;for(const ch of id)h=(h*31+ch.charCodeAt(0))>>>0;return h};
const tacOf=id=>(id===S.club||id==="vn")?((S.tac||{})[id]||"bal"):AIT[hid(id)%AIT.length];
const tf=(id,s,o)=>{const k=tacOf(id);return TAC[k].f+(k==="cnt"&&s<o?.15:0)},ta=id=>TAC[tacOf(id)].a;
function ensureSquads(){let mine=0;const need={GK:2,DF:5,MF:5,FW:3};let nid=0;
  Object.keys(E).filter(c=>!E[c][2]).forEach(c=>{const have={};P.forEach(p=>{if(p.club===c&&!p.res)have[p.pos]=(have[p.pos]||0)+1});
    for(const pos in need)for(let i=have[pos]||0;i<need[pos];i++){if(!nid)nid=P.reduce((m,p)=>Math.max(m,p.id),0)+1;const vl=VL.includes(c),o=Math.max(50,E[c][1]-10+Math.floor(Math.random()*6)),n=genName(c),nat=vl?VNAME:LBL[RG[c]||"en"];
      P.push({id:nid++,name:n,orig:n,club:c,pos,nat,oNat:nat,age:17+Math.floor(Math.random()*4),ovr:o,form:0,st:100,price:+Math.max(.1,((o-55)/10)**2*(vl?.3:6)).toFixed(1),yrs:0});if(c===S.club)mine++}});
  if(mine)setTimeout(()=>toast(`Học viện đã bổ sung ${mine} cầu thủ trẻ cho ${E[S.club][0]} vì đội hình không đủ người.`),60)}
function toRes(id){const p=P.find(x=>x.id===id);p.res=true;save();render();toast(`${p.name} xuống Đội hình 2.`)}
function promote(id){const p=P.find(x=>x.id===id);if(squad(S.club).length>=SQ)return toast(`Đội hình 1 đã đủ ${SQ} người. Hãy đưa một cầu thủ xuống Đội 2 trước.`);p.res=false;save();render();toast(`${p.name} lên Đội hình 1.`)}
function resetAll(){if(confirm("Reset toàn bộ game về mùa 2026? Mọi tiến trình hiện tại sẽ mất."))localStorage.removeItem(SAVE);location.reload()}

function setTac(v){(S.tac=S.tac||{})[tid()]=v;save();render()}
function setMode(m){S.mode=m;S.tab="squad";S.comp=m==="nat"?"wc":"vl";{const mc=mainComp();if(mc)S.comp=mc.id}S.pick=null;save();render()}
// ---------- TRẬN ĐẤU 2D ----------
let MV;
$("#mv").addEventListener("close",()=>{if(MV){cancelAnimationFrame(MV.raf);const M=MV;MV=null;if(M.live&&!M.applied)mvApply(M)}});
function watch(){if(S.last)openViewer(S.last,{})}
const hue=id=>{if(id==="vn")return 2;let h=0;for(const c of id)h=(h*37+c.charCodeAt(0))%360;return h};
const abbr=id=>nmt(id).normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/gi,"d").replace(/[^A-Za-z ]/g,"").trim().slice(0,3).toUpperCase();
const kitOf=(id,away)=>id==="vn"?{c:"#da251d",s:"#ffcd3c"}:{c:`hsl(${hue(id)},62%,42%)`,s:"#eeeeee"};
function replayActs(L){const a=L.ev.map(e=>({m:e.m,s:e.t,k:"goal",n:e.n}));["a","b"].forEach(s=>{const n=3+Math.floor(Math.random()*6);for(let i=0;i<n;i++)a.push({m:1+Math.floor(Math.random()*90),s,k:rnd(["save","save","miss","miss","post"]),n:""})});return a.sort((x,y)=>x.m-y.m)}
function openViewer(L,X){const d=$("#mv");
  d.innerHTML=`<canvas id=cv width=800 height=450 style="width:100%;border-radius:10px;background:#000"></canvas><div id=mvst class=mst></div><div id=mvl class=bar style="margin:8px 0 0"></div><div id=mvc class=log style="margin-top:8px;max-height:110px"></div><div class=bar style="margin:10px 0 0"><span><button class="sm ghost" onclick="mvSp(1)">1x</button> <button class="sm ghost" onclick="mvSp(2)">2x</button> <button class="sm ghost" onclick="mvSp(4)">4x</button> <button class="sm ghost" onclick="mvSp(8)">8x</button> <button class="sm ghost" onclick="mvSp(0)">Bỏ qua</button> <button class="sm ghost" onclick="MV.hold=!MV.hold;this.textContent=MV.hold?'▶ Tiếp tục':'⏸ Tạm dừng'">⏸ Tạm dừng</button></span><button class=gold id=mvok onclick="mvEnd()" ${X.live?"disabled":""}>${X.live?"Xác nhận kết quả":"Đóng"}</button></div>`;
  let kA=kitOf(L.a),kB=kitOf(L.b),dh=Math.abs(hue(L.a)-hue(L.b));dh=Math.min(dh,360-dh);if(dh<40)kB={c:"#f2f2f2",s:"#2b3350"};
  const mk=(id,s)=>{const l=lineupFor(id),f=l&&l.xi?l.f:"4-3-3",nz=xiNames(id);return F[f].map(([pos,x,y],i)=>{const sh=pos==="GK"?0:TAC[tacOf(id)].sh,bu=s?x+sh:1-x-sh;return{s:s?"a":"b",i,pos,bu,bv:y,u:bu,v:y,vu:0,vv:0,ph:Math.random()*6,name:nz[i]||"",num:i+1}})};
  const crowd=Array.from({length:520},()=>({x:Math.random()*1000,y:14+Math.random()*118,c:["#c0392b","#2980b9","#f1c40f","#ecf0f1","#8e44ad","#27ae60","#e67e22"][Math.floor(Math.random()*7)]}));
  MV={L,A:mk(L.a,1),B:mk(L.b,0),t:0,sa:0,sb:0,sp:1,pos:"a",cr:9,ball:{u:.5,v:.5,z:0,sp:0},owner:1,mode:"kick",tm:1.2,cam:.5,last:performance.now(),subs:0,min:0,end:90,done:1,act:[],msgs:[],red:{a:0,b:0},st:{a:{sh:0,sot:0,xg:0,pos:0,cor:0,fou:0,yc:0,rc:0},b:{sh:0,sot:0,xg:0,pos:0,cor:0,fou:0,yc:0,rc:0}},ps:.5,kA,kB,crowd,stt:0,...X};MV.sp=2;
  if(!X.live){MV.act=replayActs(L);MV.pf={a:profile(L.a),b:profile(L.b)}}
  kickoff(MV,"a");d.showModal();mvPanel();
  [L.b,L.a].forEach(t=>mvSay(`<b>${nm(t)}</b> · ${TAC[tacOf(t)].n}: ${xiNames(t).map(n=>n.split(" ").pop()).join(", ")}`));mvSay(`${L.cn||"Trận đấu"}: trận đấu bắt đầu!`);MV.raf=requestAnimationFrame(mvLoop);
}
function mvSay(t){const e=$("#mvc");if(e)e.insertAdjacentHTML("afterbegin",`<p>${t}</p>`);if(MV)MV.sub={t:t.replace(/<[^>]+>/g,""),life:4}}
function mvSp(k){if(k)return void(MV.sp=k);const M=MV;if(M.live)while(!M.done)engMin(M);M.sa=M.L.ga;M.sb=M.L.gb;M.act=[];M.script=null;M.fl=null;M.cel=null;M.t=M.end;M.mode="over";M.owner=0;M.ball.z=0}
function mvEnd(){$("#mv").close()}
const dirOf=s=>s==="a"?1:-1,teamOf=(M,s)=>s==="a"?M.A:M.B,lerp=(a,b,k)=>a+(b-a)*k;
function kickoff(M,s){M.pos=s;const T=teamOf(M,s);let bi=0,bs=-1;T.forEach((p,i)=>{if(p.pos==="FW"&&p.bv>.3&&p.bv<.7&&(bs<0||Math.abs(p.bv-.5)<bs)){bs=Math.abs(p.bv-.5);bi=i}});if(bs<0)bi=T.length-1;
  M.A.concat(M.B).forEach(p=>{p.u=p.bu;p.v=p.bv;p.vu=p.vv=0});T[bi].u=.5;T[bi].v=.5;M.cr=bi;M.owner=1;M.ball.u=.5;M.ball.v=.5;M.ball.z=0;M.fl=null;M.mode="kick";M.tm=1.2;M.setp=null;M.script=null}
function nearest(M,s,u0,v0,notGK){const T=teamOf(M,s);let bi=-1,bd=9;T.forEach((p,i)=>{if(notGK&&p.pos==="GK")return;const d=Math.hypot(p.u-u0,(p.v-v0)*.65);if(d<bd){bd=d;bi=i}});return bi}
function flight(M,u1,v1,z1,dur,h,cb){const b=M.ball;M.fl={u0:b.u,v0:b.v,z0:b.z,u1,v1,z1,t:0,dur,h,cb};M.owner=0}
function giveBall(M,s,i){M.pos=s;M.cr=i;M.owner=1;M.fl=null}
function startScript(M,a){M.script={a,n:2+Math.floor(Math.random()*2),shot:0};if(M.pos!==a.s){const T=teamOf(M,OPS(a.s)),i=nearest(M,a.s,M.ball.u,M.ball.v,1);if(M.owner)giveBall(M,a.s,i);else flight(M,teamOf(M,a.s)[i].u,teamOf(M,a.s)[i].v,0,.4,0,()=>giveBall(M,a.s,i))}M.tm=.2}
const OPS=s=>s==="a"?"b":"a";
function shotIdx(M,a){const T=teamOf(M,a.s);let i=T.findIndex(p=>p.name===a.n&&p.pos!=="GK");if(i<0){let bu=-9;T.forEach((p,k)=>{if(p.pos==="FW"&&p.u*dirOf(a.s)>bu){bu=p.u*dirOf(a.s);i=k}});if(i<0)i=T.length-1}return i}
function doShot(M){const a=M.script.a,s=a.s,o=OPS(s),d=dirOf(s),gu=s==="a"?1:0,T=teamOf(M,s),O=teamOf(M,o),p=T[M.cr],sgn=Math.random()<.5?-1:1;let v1,z1=.01+Math.random()*.012,dur=.5;
  const gk=O[0],c=M;
  const goalFx=()=>{if(s==="a")M.sa++;else M.sb++;M.cel={s,i:M.cr,t:0,dur:3.4};M.mode="cel";M.script=null;M.sub={t:"GOAL!",life:3};mvSay(`⚽ <b>${a.m}' VÀO!!! ${a.n||p.name}</b> ghi bàn cho ${nm(M.L[s])}! (${M.sa}-${M.sb})`)};
  M.script.shot=1;M.mode="shot";
  if(a.k==="goal"){v1=.5+sgn*(.025+Math.random()*.03);M.gk={s:o,u:gk.bu,v:.5-sgn*.05};flight(M,gu,v1,z1,dur,.01,goalFx)}
  else if(a.k==="save"){v1=.5+sgn*(.01+Math.random()*.04);M.gk={s:o,u:gk.bu,v:v1};const next=M.act[0];flight(M,gk.u+d*0,v1,z1,dur,.01,()=>{M.script=null;if(next&&next.k==="corner"&&next.m===a.m){M.act.shift();const cv=Math.random()<.5?.02:.98;flight(M,gu,cv,0,.55,.03,()=>{M.mode="pause";M.tm=1.1;M.setp={s,u:gu};M.pauseCb=()=>{M.setp=null;flight(M,gu-d*.04,.5+(Math.random()-.5)*.1,.02,.9,.1,()=>{const i=nearest(M,o,M.ball.u,M.ball.v,1);giveBall(M,o,i);M.mode="play";M.tm=.5})};mvSay(`🚩 ${a.m}' Phạt góc cho ${nm(M.L[s])}`)})}else{M.mode="pause";M.tm=.9;M.pauseCb=()=>{giveBall(M,o,0);M.mode="play";M.tm=.5};mvSay(`🧤 ${a.m}' ${gk.name||"Thủ môn"} cản phá cú sút của ${a.n||p.name}!`)}})}
  else if(a.k==="post"){v1=.5+sgn*.054;M.gk={s:o,u:gk.bu,v:.5};flight(M,gu,v1,.012,dur,.01,()=>{mvSay(`💥 ${a.m}' Cột dọc từ chối ${a.n||p.name}!`);M.script=null;flight(M,gu-d*.09,.5+sgn*.16,0,.45,.03,()=>{const i=nearest(M,o,M.ball.u,M.ball.v,1);giveBall(M,o,i);M.mode="play";M.tm=.5})})}
  else{v1=.5+sgn*(.075+Math.random()*.09);flight(M,gu,v1,.012+Math.random()*.03,dur,.01,()=>{M.script=null;mvSay(`😮 ${a.m}' ${a.n||p.name} sút ra ngoài trong gang tấc.`);M.mode="pause";M.tm=.8;M.pauseCb=()=>{giveBall(M,o,0);M.mode="play";M.tm=.5}})}}
function decide(M){
  const s=M.pos,T=teamOf(M,s),d=dirOf(s),C=T[M.cr],sc=M.script;
  if(sc){
    if(sc.n>0){sc.n--;let bi=-1,bs=-9;T.forEach((p,i)=>{if(i===M.cr||p.pos==="GK")return;const prog=(p.u-C.u)*d,sco=prog*4+(p.pos==="FW"?.3:0)+Math.random()*.25;if(sco>bs&&prog>-.02){bs=sco;bi=i}});if(bi<0)bi=nearest(M,s,C.u,C.v,1);pass(M,bi);return}
    if(!sc.shot){const si=shotIdx(M,sc.a);if(si!==M.cr){pass(M,si,1);return}
      const p=T[M.cr];p.shootUntil=1;M.tm=.55;sc.shot=-1;return}
    if(sc.shot===-1){doShot(M);return}
  }
  const po=M.ps,give=s==="a"?(1-po)*.42:po*.42;
  if(Math.random()<give){const o=OPS(s),i=nearest(M,o,M.ball.u,M.ball.v,1);flight(M,teamOf(M,o)[i].u,teamOf(M,o)[i].v,0,.35,0,()=>giveBall(M,o,i));M.pos=o;M.tm=.5;return}
  let bi=-1,bs=-9;T.forEach((p,i)=>{if(i===M.cr)return;const prog=(p.u-C.u)*d,dist=Math.hypot(p.u-C.u,(p.v-C.v)*.65),sco=(prog*3+Math.random()*.7)-(dist>.32?.6:0)-(p.pos==="GK"&&prog<0?0:p.pos==="GK"?1:0);if(sco>bs){bs=sco;bi=i}});
  if(bi>=0)pass(M,bi)}
function pass(M,i,fin){const s=M.pos,T=teamOf(M,s),C=T[M.cr],R=T[i],d=dirOf(s),dist=Math.hypot(R.u-C.u,(R.v-C.v)*.65),lu=R.u+d*.025+R.vu*.25,lv=R.v+R.vv*.25;
  M.cr=i;M.recv=i;flight(M,lu,lv,0,Math.max(.25,Math.min(1.1,.2+dist*1.15)),dist>.26?.07:.008,()=>{M.recv=null;giveBall(M,s,i);M.tm=fin?.2:.25+Math.random()*.4});M.tm=9}
function mvMove(M,sdt){
  const b=M.ball;
  ["a","b"].forEach(s=>{const T=teamOf(M,s),d=dirOf(s),has=M.pos===s&&(M.owner||M.fl),chase=[];
    if(!has&&M.mode==="play"){T.map((p,i)=>[i,Math.hypot(p.u-b.u,(p.v-b.v)*.65)]).filter(x=>T[x[0]].pos!=="GK").sort((x,y)=>x[1]-y[1]).slice(0,2).forEach(x=>chase.push(x[0]))}
    T.forEach((p,i)=>{let tu,tv,sp=.085;
      if(p.pos==="GK"){tu=p.bu+d*.012;tv=.5+(b.v-.5)*.3;if(M.gk&&M.gk.s===s){tu=M.gk.u;tv=M.gk.v;sp=.5}}
      else{const k=p.pos==="DF"?.45:p.pos==="MF"?.62:.78;tu=p.bu+(b.u-.5)*k*.62+(has?d*(p.pos==="FW"?.09:p.pos==="MF"?.05:.02):-d*.03);tv=p.bv+(b.v-p.bv)*(p.pos==="DF"?.12:.22);
        if(chase.includes(i)){tu=b.u-d*.015;tv=b.v;sp=.17}
        if(M.mode==="play"&&has&&i===M.cr&&M.owner&&!M.script&&p.pos!=="GK"){tu=p.u+d*.05;tv=p.v+(.5-p.v)*.06;sp=.11}
        if(M.script&&M.script.a.s===s&&i===M.cr&&p.pos!=="GK"){tu=Math.min(.9,Math.max(.1,p.u+d*.08));tv=p.v+(.5-p.v)*.12;sp=.15}
        if(M.recv===i&&M.fl){tu=M.fl.u1;tv=M.fl.v1;sp=.2}
        if(M.setp){const st=M.setp;if(st.s===s&&p.pos!=="GK"&&(p.pos==="FW"||i%2)){tu=st.u-d*(.04+.03*(i%3));tv=.5+((i%5)-2)*.07;sp=.18}else if(st.s!==s&&p.pos!=="FW"){tu=(st.u===1?.97:.03)-(st.u===1?1:-1)*.03*(i%3);tv=.5+((i%5)-2)*.06;sp=.18}}
        if(M.cel){const c=M.cel,cs=teamOf(M,c.s)[c.i];if(c.s===s){if(i===c.i){tu=c.s==="a"?.96:.04;tv=cs.v>.5?.96:.04;sp=.2}else if(p.pos!=="GK"&&Math.hypot(p.u-cs.u,p.v-cs.v)<.7){tu=cs.u-d*.02*(i%3);tv=cs.v+((i%3)-1)*.03;sp=.17}}else{tu=p.bu;tv=p.bv;sp=.04}}
      }
      if(M.mode==="kick"||M.mode==="ht"){tu=p.bu;tv=p.bv;sp=.14}
      tu=Math.max(.01,Math.min(.99,tu));tv=Math.max(.02,Math.min(.98,tv));
      const dx=tu-p.u,dy=(tv-p.v)*.65,dist=Math.hypot(dx,dy)||1,v=Math.min(sp,dist*2.6),k=Math.min(1,sdt*7);
      p.vu+=(dx/dist*v-p.vu)*k;p.vv+=(dy/dist*v/.65-p.vv)*k;p.u+=p.vu*sdt;p.v+=p.vv*sdt;p.ph+=Math.hypot(p.vu,p.vv*.65)*sdt*46})});
  if(M.fl){const f=M.fl;f.t+=sdt/f.dur;const k=Math.min(1,f.t);b.u=lerp(f.u0,f.u1,k);b.v=lerp(f.v0,f.v1,k);b.z=lerp(f.z0,f.z1,k)+f.h*4*k*(1-k);b.sp=Math.hypot(f.u1-f.u0,f.v1-f.v0)/f.dur;if(f.t>=1){M.fl=null;b.z=f.z1;f.cb&&f.cb()}}
  else if(M.owner&&M.mode!=="kick"&&M.mode!=="ht"||(M.mode==="kick"&&M.owner)){const C=teamOf(M,M.pos)[M.cr];b.u=C.u+dirOf(M.pos)*.009;b.v=C.v+.004;b.z=Math.max(0,Math.sin(C.ph*.5)*.004);b.sp=0}
  b.rot=(b.rot||0)+(b.sp||.1)*sdt*60}
function mvUpdate(M,sdt,dt){
  const L=M.L;
  if(M.sub){M.sub.life-=dt;if(M.sub.life<=0)M.sub=null}
  if(M.mode==="over"){mvMove(M,sdt);return}
  if(M.mode==="play"||M.mode==="shot"||M.mode==="kick"){
    if(M.mode!=="kick"){M.t+=sdt*(M.script||M.fl?.3:1);if(M.live)while(M.min<Math.min(M.end,Math.floor(M.t)))engMin(M);else M.min=Math.floor(M.t)}
    M.t=Math.min(M.t,M.end)}
  if(M.mode==="kick"){M.tm-=sdt;if(M.tm<=0){M.mode="play";M.tm=.3}}
  else if(M.mode==="pause"){M.tm-=sdt;if(M.tm<=0){M.mode="play";const cb=M.pauseCb;M.pauseCb=null;cb&&cb()}}
  else if(M.mode==="cel"){M.cel.t+=sdt;if(M.cel.t>=M.cel.dur){const o=OPS(M.cel.s);M.cel=null;kickoff(M,o)}}
  else if(M.mode==="play"){
    if(!M.script&&!M.fl&&M.act.length&&M.act[0].m<=Math.floor(M.t)){const a=M.act.shift();
      if(a.k==="yellow"||a.k==="red"){M.card={s:a.s,k:a.k,n:a.n,life:1.6,i:nearest(M,a.s,M.ball.u,M.ball.v,1)};M.mode="pause";M.tm=1.4;mvSay(`${a.k==="red"?"🟥":"🟨"} ${a.m}' ${a.n} (${nm(M.L[a.s])})`)}
      else if(a.k==="corner"){}else startScript(M,a)}
    if(M.t>=M.end&&!M.script&&!M.fl&&!M.act.length&&(M.done||!M.live)){M.mode="over";M.owner=0;M.sa=L.ga;M.sb=L.gb;mvSay(`🏁 Hết giờ: ${nm(L.a)} ${L.ga}-${L.gb} ${nm(L.b)}${L.pen?`. Hòa, ${nm(L.pen)} thắng luân lưu`:""}`)}
    else if(M.t>=45&&!M.ht&&!M.script&&!M.fl){M.ht=1;M.mode="ht";M.tm=2.2;mvSay(`⏸ Hết hiệp 1: ${M.sa}-${M.sb}`)}
    else{M.tm-=sdt;if(M.tm<=0&&M.owner&&!M.fl)decide(M);if(M.script&&M.script.shot===-1&&M.tm<=0&&!M.fl)doShot(M)}}
  else if(M.mode==="ht"){M.tm-=sdt;if(M.tm<=0){kickoff(M,"b");M.mode="kick";M.tm=1}}
  if(M.card){M.card.life-=dt;if(M.card.life<=0)M.card=null}
  mvMove(M,sdt);
  M.cam+=(Math.max(.28,Math.min(.72,M.ball.u))-M.cam)*Math.min(1,dt*2.6);
  if(M.mode==="over"&&M.live){const b=$("#mvok");if(b)b.disabled=false}
}
function mvStats(M){const e=$("#mvst");if(!e)return;const A=M.st.a,B=M.st.b,tot=(A.pos+B.pos)||1,pa=Math.round(A.pos/tot*100),n=M.live?0:0;
  let sa=A.sh,sb=B.sh,ta=A.sot,tb=B.sot,xa=A.xg,xb=B.xg;if(!M.live){const c=s=>M.L.ev.filter(x=>x.t===s).length;ta=c("a");tb=c("b")}
  const row=(x,l,y)=>`<div class=r><b style="text-align:right">${x}</b><span class=mu style="text-align:center">${l}</span><b>${y}</b></div>`;
  e.innerHTML=`<div class=r style="grid-template-columns:auto 1fr auto"><b style="color:#ff7a70">${nm(M.L.a)}</b><span></span><b style="color:#6fa8ff">${nm(M.L.b)}</b></div>${row(pa+"%","Kiểm soát bóng",100-pa+"%")}<div class=bar2><i style="width:${pa}%;background:#ff7a70"></i><i style="flex:1;background:#6fa8ff"></i></div>${M.live?row(sa+" ("+ta+")","Sút (trúng đích)",sb+" ("+tb+")")+row(xa.toFixed(2),"Bàn thắng kỳ vọng (xG)",xb.toFixed(2))+row(A.cor,"Phạt góc",B.cor)+row(A.fou,"Phạm lỗi",B.fou)+row(A.yc+" 🟨 "+A.rc+" 🟥","Thẻ phạt",B.yc+" 🟨 "+B.rc+" 🟥"):""}`}
function mvLoop(now){
  const M=MV,cv=$("#cv");if(!M||!cv)return;
  const dt=Math.max(0,Math.min(.05,(now-M.last)/1000));M.last=now;const sdt=M.hold?0:dt*M.sp;
  while(M.msgs&&M.msgs.length)mvSay(M.msgs.shift());
  mvUpdate(M,sdt,dt);mvDraw(cv,M,dt);
  M.stt-=dt;if(M.stt<=0){M.stt=.5;mvStats(M)}
  M.raf=requestAnimationFrame(mvLoop)}
const CW=800,CH=450,SPAN=.6;
const PJ=(M,u,v,z=0)=>{const s=.8+.3*v;return[CW/2+(u-M.cam)*(CW/SPAN)*s,175+v*235-z*520*s,s]};
function rrect(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
function drawPlayer(c,M,p,kit,gk,hl){const[x,y,s]=PJ(M,p.u,p.v),sp=Math.hypot(p.vu,p.vv*.65),sw=Math.sin(p.ph)*Math.min(1,sp*12),col=gk?{c:p.s==="a"?"#e6c229":"#3fb950",s:"#222"}:kit;
  c.fillStyle="rgba(0,0,0,.32)";c.beginPath();c.ellipse(x,y+1,9*s,3.2*s,0,0,7);c.fill();
  if(hl){c.strokeStyle="#ffcd3c";c.lineWidth=2.2;c.beginPath();c.ellipse(x,y+1,12*s,4.6*s,0,0,7);c.stroke()}
  c.lineCap="round";c.strokeStyle="#d9a77f";c.lineWidth=3.1*s;c.beginPath();c.moveTo(x-2.4*s,y-12*s);c.lineTo(x-2.4*s+sw*6*s,y-1*s);c.moveTo(x+2.4*s,y-12*s);c.lineTo(x+2.4*s-sw*6*s,y-1*s);c.stroke();
  c.strokeStyle=col.s;c.lineWidth=3.4*s;c.beginPath();c.moveTo(x-2.4*s,y-6*s);c.lineTo(x-2.4*s+sw*6*s*.9,y-1*s);c.moveTo(x+2.4*s,y-6*s);c.lineTo(x+2.4*s-sw*6*s*.9,y-1*s);c.stroke();
  c.fillStyle=col.s;rrect(c,x-5.2*s,y-18*s,10.4*s,7*s,2*s);c.fill();
  c.strokeStyle=col.c;c.lineWidth=2.6*s;c.beginPath();c.moveTo(x-6*s,y-27*s);c.lineTo(x-7*s-sw*3*s,y-18.5*s);c.moveTo(x+6*s,y-27*s);c.lineTo(x+7*s+sw*3*s,y-18.5*s);c.stroke();
  c.fillStyle=col.c;rrect(c,x-6.4*s,y-30*s,12.8*s,14*s,3.5*s);c.fill();
  c.fillStyle="#d9a77f";c.beginPath();c.arc(x,y-34.5*s,4.4*s,0,7);c.fill();c.fillStyle="#2a2018";c.beginPath();c.arc(x,y-36.2*s,4.2*s,Math.PI,0);c.fill();
  c.fillStyle=col.s;c.font=`bold ${7.5*s}px sans-serif`;c.textAlign="center";c.fillText(p.num,x,y-20*s)}
function mvDraw(cv,M,dt){
  const c=cv.getContext("2d"),L=M.L;c.clearRect(0,0,CW,CH);
  let g=c.createLinearGradient(0,0,0,175);g.addColorStop(0,"#080c16");g.addColorStop(1,"#1f2a44");c.fillStyle=g;c.fillRect(0,0,CW,175);
  const cheer=M.cel?Math.sin(M.cel.t*14)*3:0;
  M.crowd.forEach(d=>{const x=((d.x-M.cam*150)%1000+1000)%1000*(CW/1000);c.fillStyle=d.c;c.globalAlpha=.75;c.fillRect(x,d.y+cheer*((d.x%3)-1),4,5)});c.globalAlpha=1;
  c.fillStyle="rgba(0,0,0,.35)";c.fillRect(0,0,CW,10);
  const u0=Math.floor((M.cam-.45)/.05)*.05;
  for(let i=0;i<24;i++){const a=u0+i*.05,b=a+.05;c.fillStyle=(Math.round(a/.05)%2)?"#2d8a4b":"#2a8348";const p=[PJ(M,a,-.08),PJ(M,b,-.08),PJ(M,b,1.1),PJ(M,a,1.1)];c.beginPath();p.forEach((q,k)=>k?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.fill()}
  g=c.createLinearGradient(0,150,0,CH);g.addColorStop(0,"rgba(0,0,0,.28)");g.addColorStop(.45,"rgba(0,0,0,0)");g.addColorStop(1,"rgba(0,0,0,.18)");c.fillStyle=g;c.fillRect(0,150,CW,CH-150);
  for(let i=-6;i<10;i++){const a=Math.floor(M.cam*10)/10+i*.1,[x1,y1,s1]=PJ(M,a,-.065),[x2]=PJ(M,a+.1,-.065);c.fillStyle=["#c0392b","#1f6feb","#16a34a","#f59e0b"][((Math.round(a*10)%4)+4)%4];c.fillRect(x1,y1-16*s1,x2-x1-2,14*s1);c.fillStyle="#fff";c.font=`bold ${8*s1}px sans-serif`;c.textAlign="center";c.fillText("FM MINI",(x1+x2)/2,y1-6*s1)}
  c.strokeStyle="rgba(255,255,255,.88)";c.lineWidth=2;
  const ln=pts=>{c.beginPath();pts.forEach(([u,v],k)=>{const q=PJ(M,u,v);k?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])});c.stroke()};
  ln([[0,0],[1,0],[1,1],[0,1],[0,0]]);ln([[.5,0],[.5,1]]);
  ln(Array.from({length:41},(_,k)=>[.5+.087*Math.cos(k/40*6.2832),.5+.134*Math.sin(k/40*6.2832)]));
  [0,1].forEach(e=>{const sg=e?-1:1,b=e;ln([[b,.203],[b+sg*.157,.203],[b+sg*.157,.797],[b,.797]]);ln([[b,.365],[b+sg*.052,.365],[b+sg*.052,.635],[b,.635]]);
    const[sx,sy]=PJ(M,b+sg*.105,.5);c.fillStyle="#fff";c.beginPath();c.arc(sx,sy,2,0,7);c.fill()});
  [0,1].forEach(e=>{const sg=e?1:-1,[x1,y1,s1]=PJ(M,e,.446),[x2,y2]=PJ(M,e,.554),[x3,y3]=PJ(M,e,.446,.03),[x4,y4]=PJ(M,e,.554,.03),[x5,y5]=PJ(M,e+sg*.022,.446,.026),[x6,y6]=PJ(M,e+sg*.022,.554,.026);
    c.fillStyle="rgba(255,255,255,.12)";c.beginPath();c.moveTo(x3,y3);c.lineTo(x5,y5);c.lineTo(x6,y6);c.lineTo(x4,y4);c.fill();
    c.strokeStyle="rgba(255,255,255,.35)";c.lineWidth=1;for(let k=0;k<=6;k++){const t=k/6,[a1,b1]=PJ(M,e+sg*.022,.446+.108*t,.026),[a2,b2]=PJ(M,e,.446+.108*t,.03);c.beginPath();c.moveTo(a1,b1);c.lineTo(a2,b2);c.stroke()}
    c.strokeStyle="#fff";c.lineWidth=3*s1;c.beginPath();c.moveTo(x1,y1);c.lineTo(x3,y3);c.lineTo(x4,y4);c.lineTo(x2,y2);c.stroke()});
  const all=[...M.A.map(p=>({p,k:M.kA})),...M.B.map(p=>({p,k:M.kB}))].sort((a,b)=>a.p.v-b.p.v),car=M.owner&&teamOf(M,M.pos)[M.cr],bz=PJ(M,M.ball.u,M.ball.v,M.ball.z),bg=PJ(M,M.ball.u,M.ball.v,0);
  let ballDrawn=0;const drawBall=()=>{c.fillStyle="rgba(0,0,0,.35)";c.beginPath();c.ellipse(bg[0],bg[1]+1,4.6*bg[2],1.8*bg[2],0,0,7);c.fill();const r=4.4*bz[2];c.fillStyle="#fff";c.beginPath();c.arc(bz[0],bz[1]-r,r,0,7);c.fill();c.fillStyle="#222";c.beginPath();c.arc(bz[0]+Math.cos(M.ball.rot||0)*r*.45,bz[1]-r+Math.sin(M.ball.rot||0)*r*.45,r*.42,0,7);c.fill()};
  all.forEach(({p,k})=>{if(!ballDrawn&&p.v>M.ball.v){drawBall();ballDrawn=1}drawPlayer(c,M,p,k,p.pos==="GK",p===car)});if(!ballDrawn)drawBall();
  if(car){const[x,y,s]=PJ(M,car.u,car.v),t=`${car.num} ${car.name.split(" ").pop()}`;c.font="bold 11px sans-serif";const w=c.measureText(t).width+12;c.fillStyle="rgba(10,14,24,.85)";rrect(c,x-w/2,y-62*s,w,16,4);c.fill();c.fillStyle="#fff";c.textAlign="center";c.fillText(t,x,y-50.5*s)}
  if(M.card){const p=teamOf(M,M.card.s)[M.card.i],[x,y,s]=PJ(M,p.u,p.v);c.fillStyle=M.card.k==="red"?"#e5484d":"#f2c94c";rrect(c,x-6,y-78*s-Math.sin((1.6-M.card.life)*8)*3,12,17,2);c.fill()}
  // bảng điểm kiểu truyền hình
  c.fillStyle="rgba(8,12,22,.88)";rrect(c,10,10,300,34,6);c.fill();c.fillStyle=M.kA.c;c.fillRect(14,14,5,26);c.fillStyle=M.kB.c;c.fillRect(301,14,5,26);
  c.fillStyle="#fff";c.font="bold 16px sans-serif";c.textAlign="left";c.fillText(abbr(L.a),26,33);c.textAlign="right";c.fillText(abbr(L.b),294,33);c.textAlign="center";c.font="bold 20px sans-serif";c.fillText(`${M.sa} - ${M.sb}`,160,34);
  c.fillStyle="rgba(8,12,22,.88)";rrect(c,316,10,92,34,6);c.fill();c.fillStyle="#ffcd3c";c.font="bold 15px sans-serif";c.fillText(M.mode==="over"?"HẾT GIỜ":M.mode==="ht"?"NGHỈ GIỮA HIỆP":Math.min(M.end,Math.floor(M.t)+(M.t>M.end-1?0:1))+"'"+(M.min>90?" HP":""),362,32);
  c.font="11px sans-serif";c.fillStyle="rgba(255,255,255,.8)";c.textAlign="left";c.fillText(L.cn||"",12,58);
  if(M.cel){const k=Math.min(1,M.cel.t/.4),sc=.6+k*.4+Math.sin(M.cel.t*9)*.02;c.save();c.translate(CW/2,120);c.scale(sc,sc);c.globalAlpha=Math.min(1,k*1.5);c.font="bold 64px 'Barlow Condensed',sans-serif";c.textAlign="center";c.fillStyle="#000";c.fillText("GOAL!",3,3);c.fillStyle="#ffcd3c";c.fillText("GOAL!",0,0);c.font="bold 20px sans-serif";c.fillStyle="#fff";c.fillText((M.L.ev[M.L.ev.length-1]?M.L.ev[M.L.ev.length-1].n:"")||teamOf(M,M.cel.s)[M.cel.i].name,0,30);c.restore()}
  if(M.mode==="ht"||M.mode==="over"){c.fillStyle="rgba(0,0,0,.45)";c.fillRect(0,CH/2-34,CW,68);c.fillStyle="#fff";c.font="bold 30px sans-serif";c.textAlign="center";c.fillText(M.mode==="ht"?"Nghỉ giữa hiệp":`Hết giờ  ${L.ga} - ${L.gb}`,CW/2,CH/2+10)}
  if(M.sub&&M.mode!=="cel"){c.fillStyle="rgba(8,12,22,.8)";const t=M.sub.t;c.font="14px sans-serif";const w=Math.min(CW-40,c.measureText(t).width+28);rrect(c,(CW-w)/2,CH-44,w,28,8);c.fill();c.fillStyle="#fff";c.textAlign="center";c.fillText(t.length>90?t.slice(0,88)+"…":t,CW/2,CH-25)}
}
function playAll(){const c=C.find(x=>x.id===S.comp);while(!done(c))step(c);save();render()}
function resetComp(){const c=C.find(x=>x.id===S.comp);(S.gs=S.gs||{})[c.id]={};S.cm[c.id]=initComp(c);save();render()}
function regen(p,id){const vl=VL.includes(p.club),base=E[p.club]?E[p.club][1]:68,o=Math.max(50,Math.min(92,base-12+Math.floor(Math.random()*10)+(Math.random()<.04?9:0))),n=genName(p.club),nat=vl?VNAME:LBL[RG[p.club]||"en"];
  return{old:p.id,n:{id,name:n,orig:n,club:p.club,pos:p.pos,nat,oNat:nat,age:17+Math.floor(Math.random()*3),ovr:o,form:0,st:100,price:+Math.max(.1,((o-55)/10)**2*(vl?.3:6)).toFixed(1),yrs:0,res:p.res}}}
function newSeason(q){
  (S.frh=S.frh||[]).push({y:S.season,id:Object.keys(S.fr).sort((a,b)=>S.fr[b]-S.fr[a])[0]});PV++;S.season++;S.gs={};S.fr0={...S.fr};S.last=null;S.budget+=Math.round(ovr(S.club)/8*10)/10;
  let nid=P.reduce((m,p)=>Math.max(m,p.id),0)+1;const born=[];
  P.forEach(p=>{p.st=100;if(!isVN(p)&&VL.includes(p.club))p.yrs++;if(S.imm||p.imm)return;p.age++;prog(p);
    if(p.club==="fa"){if(p.age>=40)p.dead=1}else if(p.age>=39||p.age>=34&&Math.random()<(p.age-33)*.2){p.dead=1;born.push(regen(p,nid++))}});
  P=P.filter(p=>!p.dead);P.push(...born.map(b=>b.n));
  Object.values(S.lu).forEach(l=>{if(l&&l.xi)l.xi=l.xi.map(i=>{const b=born.find(x=>x.old===i);return b?b.n.id:i})});
  C.forEach(c=>S.cm[c.id]=initComp(c));S.log=[];const mc=mainComp();if(mc)S.comp=mc.id;
  if(!q){save();render();toast(`Bắt đầu mùa giải ${S.season}/${String(S.season+1).slice(2)}. ${born.length?born.length+" cầu thủ giải nghệ được thay bằng cầu thủ trẻ.":""}`)}
}
// ---------- GIẢ LẬP NHIỀU NĂM ----------
let SK;
$("#dlg").addEventListener("close",()=>{if(SK&&!SK.fin)SK.stop=1});
function skipDlg(){const d=$("#dlg");d.innerHTML=`<h3>⏩ Giả lập nhanh nhiều năm</h3><p class=hint>Máy tự đá mọi giải mỗi năm (kể cả đội của bạn). Cầu thủ già giải nghệ và được thay bằng cầu thủ trẻ, tiền tài trợ cộng dồn, không có mua bán. Giải đội tuyển tổ chức đúng chu kỳ: World Cup và Asian Cup 4 năm một lần, AFF Cup và SEA Games 2 năm một lần.</p><label class=mu>Số năm</label><input id=skn type=number min=1 max=300 value=100><div style="display:flex;gap:8px;justify-content:flex-end;margin-top:14px"><button class=ghost onclick=dlg.close()>Hủy</button><button class=gold onclick=skipGo()>Bắt đầu</button></div>`;d.showModal()}
function skipGo(){const n=Math.max(1,Math.min(300,+$("#skn").value||100)),d=$("#dlg");SK={n,i:0,stop:0,fin:0,h0:(S.hon||[]).length,y0:S.season};
  d.innerHTML=`<h3>⏩ Đang giả lập…</h3><p id=skt class=mu>Đang bắt đầu…</p><div class=pb><i id=skb style="width:0;transition:width .2s"></i></div><div style="display:flex;justify-content:flex-end;margin-top:14px"><button class=ghost onclick="SK.stop=1">Dừng</button></div>`;setTimeout(skipTick,30)}
function skipTick(){if(!SK)return;if(SK.stop||SK.i>=SK.n)return skipEnd();
  C.forEach(c=>{let g=0;while(!done(c)&&g++<80)step(c)});newSeason(true);SK.i++;
  const b=$("#skb"),t=$("#skt");if(b)b.style.width=SK.i/SK.n*100+"%";if(t)t.textContent=`Năm ${S.season} · đã chạy ${SK.i}/${SK.n} năm`;setTimeout(skipTick,0)}
function skipEnd(){SK.fin=1;const H=(S.hon||[]).slice(SK.h0),by={};H.forEach(h=>{(by[h.c]=by[h.c]||{})[h.t]=(by[h.c][h.t]||0)+1});
  const mine=H.filter(h=>u(h.t)).length,rows=Object.entries(by).map(([c,m])=>`<tr><td>${c}<td>${Object.entries(m).sort((a,b)=>b[1]-a[1]).slice(0,3).map(([t,n])=>`${nm(t)} <b class=num>×${n}</b>`).join("  ·  ")}</tr>`).join("");
  $("#dlg").innerHTML=`<h3>✅ Đã giả lập ${SK.i} năm (${SK.y0} → ${S.season})</h3><p class=hint>Số lần vô địch nhiều nhất ở mỗi giải. Đội/đội tuyển của bạn đã giành tổng cộng <b>${mine}</b> chức vô địch.</p><div class="tw" style="max-height:50vh;overflow:auto"><table>${rows||"<tr><td class=mu>Chưa có giải nào kết thúc.</td></tr>"}</table></div><div style="display:flex;justify-content:flex-end;margin-top:14px"><button class=gold onclick=dlg.close()>Đóng</button></div>`;
  SK=null;save();render()}

// ---------- NHẬP TỊCH ----------
function natCands(){return P.filter(p=>!isVN(p)&&(p.club===S.club||VL.includes(p.club)))}
function natOpen(id){
  const p=P.find(x=>x.id===id),d=$("#dlg");
  d.innerHTML=`<h3>Nhập tịch ${p.name}</h3><p class=mu>Quốc tịch gốc: ${p.oNat}. Chi phí hồ sơ: ${S.free?"miễn phí":"€0.5M"}.</p>
  <label>Tên thi đấu tiếng Việt<input id="nn" value="Nguyễn ${p.name.split(" ")[0]}"></label>
  <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:16px"><button class=ghost onclick="dlg.close()">Hủy</button><button class=gold onclick="natDo(${id})">Hoàn tất nhập tịch</button></div>`;
  d.showModal();$("#nn").select();
}
function natDo(id){
  const p=P.find(x=>x.id===id),cost=S.free?0:.5,n=$("#nn").value.trim();
  if(S.budget<cost)return toast("Không đủ ngân sách làm hồ sơ (cần €0.5M).");
  S.budget-=cost;p.nat=VNAME;if(n)p.name=n;dlg.close();save();render();
  toast(`${p.orig} đã nhập tịch, tên thi đấu ${p.name}. Đủ điều kiện đá cho ĐT Việt Nam.`);
}

// ---------- HÀNH ĐỘNG ----------
function setClub(id){S.club=id;if(BIG.includes(id)&&S.budget<100)S.budget=250;save();render()}
function tab(t){S.tab=t;render()}
function buy(id){const p=P.find(x=>x.id===id);if(S.budget<(S.fb?0:p.price))return toast(`Thiếu tiền: cần ${money(p.price)}, CLB có ${money(S.budget)}.`);S.budget-=S.fb?0:p.price;const n=squad(S.club).length;p.club=S.club;p.res=n>=SQ;save();render();toast(p.res?`Đã mua ${p.name}. Đội hình 1 đã đủ ${SQ} người nên cầu thủ được đưa xuống Đội hình 2.`:`Đã mua ${p.name}.`)}
function sell(id){const p=P.find(x=>x.id===id);S.budget+=p.price*.8;p.club="fa";p.res=false;save();render();toast(`Đã bán ${p.name}, thu ${money(p.price*.8)}.`)}
function rest(){if(S.budget<.2)return toast("Không đủ €0.2M.");S.budget-=.2;squadAll(S.club).forEach(p=>p.st=100);save();render()}
function pickComp(id){S.comp=id;S.qc=null;render()}

// ---------- GIAO DIỆN ----------
const pb=p=>`<span class="b ${p}">${p}</span>`;
const natb=p=>isVN(p)?`<span class="b vn">${p.oNat!==VNAME?"★ ":""}Việt Nam</span>`:p.nat;
const stam=v=>`<span class=sb><i style="width:${v}%"></i></span> ${v}%`;

const LG={vl:["#da251d","#ffcd3c","VL","V-LEAGUE"],cqg:["#ffcd3c","#8a1410","CQG","CÚP QUỐC GIA"],epl:["#3d195b","#00ff85","NHA","NGOẠI HẠNG ANH"],ll:["#ee8707","#fff4d6","LL","LA LIGA"],sa:["#1b5fa6","#ffffff","SA","SERIE A"],bl:["#d3010c","#ffffff","BL","BUNDESLIGA"],l1:["#091c3e","#dfff4f","L1","LIGUE 1"],cl:["#0a1e5e","#ffffff","CL","CHAMPIONS LEAGUE"],acle:["#0b6e4f","#ffd24a","ACE","AFC CHAMPIONS ELITE"],aff:["#1d4e89","#f7b32b","AFF","AFF CUP"],sea:["#0b7a75","#ffd166","SEA","SEA GAMES"],ac:["#b3261e","#ffffff","AC","ASIAN CUP"],wc:["#0b3d2e","#ffcd3c","WC","WORLD CUP"],fr:["#46557a","#ffffff","FR","GIAO HỮU QUỐC TẾ"]};
const logo=(c,s=64)=>{const[bg,fg,ab,arc]=LG[c.id]||["#173a30","#ffcd3c",c.n.slice(0,3).toUpperCase(),c.n.toUpperCase()],fs=arc.length>16?8.5:arc.length>11?10:12,n=c.id==="wc"?48:c.t.length;
  return`<svg width=${s} height=${s} viewBox="0 0 120 120" role=img aria-label="${c.n}"><defs><path id="lg${c.id}" d="M17,62 a43,43 0 1,1 86,0"/></defs><circle cx=60 cy=60 r=57 fill="${bg}" stroke="${fg}" stroke-width=4 /><circle cx=60 cy=60 r=46 fill=none stroke="${fg}" stroke-opacity=.4 stroke-width=1.5 /><text font-size=${fs} font-weight=700 fill="${fg}" letter-spacing=1 font-family="Be Vietnam Pro,sans-serif"><textPath href="#lg${c.id}" startOffset=50% text-anchor=middle>${arc}</textPath></text><text x=60 y=54 text-anchor=middle font-size=13 fill="${fg}">${c.k==="w"||c.id==="cl"?"★ ★ ★":"★"}</text><text x=60 y=82 text-anchor=middle font-size=${ab.length>2?30:36} font-weight=700 fill="${fg}" font-family="Barlow Condensed,sans-serif">${ab}</text><text x=60 y=99 text-anchor=middle font-size=9.5 fill="${fg}" font-family="Be Vietnam Pro,sans-serif">${c.k==="l"?"VÒNG TRÒN":n+" ĐỘI"}</text></svg>`};
const crest=(id,s=48)=>{let h=0;for(const ch of id)h=(h*31+ch.charCodeAt(0))%360;const vn=id==="vn",ini=vn?"★":E[id][0].replace(/[^\p{L}\s]/gu,"").split(/\s+/).map(w=>w[0]).join("").slice(0,3).toUpperCase();
  return`<svg width=${s} height=${s} viewBox="0 0 100 100" role=img aria-label="${E[id][0]}"><path d="M10,8 H90 V50 Q90,85 50,96 Q10,85 10,50 Z" fill="${vn?"#da251d":`hsl(${h},55%,32%)`}" stroke="#e8efe4" stroke-width=4 /><path d="M10,8 H90 V34 H10 Z" fill="${vn?"#ffcd3c":`hsl(${(h+40)%360},70%,55%)`}"/><text x=50 y=${vn?74:70} text-anchor=middle font-size=${vn?44:ini.length>2?26:32} font-weight=700 fill="${vn?"#ffcd3c":"#fff"}" font-family="Barlow Condensed,sans-serif">${ini}</text></svg>`};
const STL={GK:["Phản xạ","Bắt bóng","Phát bóng","Chọn vị trí","Tốc độ","Thể chất"]},STW={FW:[2,6,-4,3,-22,-2],MF:[-1,-4,5,3,-8,-1],DF:[-2,-18,-4,-8,5,4],GK:[-10,5,-6,6,3,-2]};
function pstats(p){let h=(p.id*2654435761)>>>0;return STW[p.pos].map(x=>{h=(h*1103515245+12345)>>>0;return Math.max(25,Math.min(S.cap||99,p.ovr+x+((h>>>16)%9)-4))})}
function radar(l,v){const pt=(i,k)=>{const a=(-90+60*i)*Math.PI/180;return[90+Math.cos(a)*52*k,90+Math.sin(a)*52*k]},ring=k=>[0,1,2,3,4,5].map(i=>pt(i,k).join(",")).join(" ");
  return`<svg viewBox="0 0 180 180" width=220><polygon points="${ring(1)}" fill=none stroke="var(--line)" /><polygon points="${ring(.5)}" fill=none stroke="var(--line)" />${[0,1,2,3,4,5].map(i=>`<line x1=90 y1=90 x2=${pt(i,1)[0]} y2=${pt(i,1)[1]} stroke="var(--line)" />`).join("")}<polygon points="${v.map((x,i)=>pt(i,Math.min(1.25,x/100)).join(",")).join(" ")}" fill="rgba(255,205,60,.35)" stroke="var(--gold)" stroke-width=2 />${l.map((t,i)=>{const[x,y]=pt(i,1.32);return`<text x=${x} y=${y} font-size=9 fill="var(--mu)" text-anchor=middle dominant-baseline=middle>${t} ${v[i]}</text>`}).join("")}</svg>`}
function pinfo(id){const p=P.find(x=>x.id===id),d=$("#dlg"),l=STL[p.pos]||["Tốc độ","Dứt điểm","Chuyền","Rê bóng","Phòng ngự","Thể chất"],v=pstats(p),cl=S.mode==="club",mine=p.club===S.club;
  d.innerHTML=`<div style="display:flex;gap:14px;align-items:center"><div class=fc style="width:70px;padding:8px 0"><b class=num style="font-size:32px">${eff(p)}</b><small>${p.pos}</small></div><div><h3>${p.name}</h3>${p.name!==p.orig?`<span class=mu>${p.orig}</span><br>`:""}<span class=mu>${nm(p.club)}</span></div></div>
  <div style="text-align:center">${radar(l,v)}</div>
  <div class=rs style="grid-template-columns:1fr 1fr"><div><span class=mu>Quốc tịch</span><b>${p.nat}</b></div><div><span class=mu>Tuổi</span><b>${p.age}</b></div><div><span class=mu>OVR gốc</span><b>${p.ovr}</b></div><div><span class=mu>Phong độ</span><b>${FIC[p.form]} ${FM[p.form]}</b></div><div><span class=mu>Thể lực</span><b>${p.st}%</b></div><div><span class=mu>Giá trị</span><b>${money(p.price)}</b></div>${p.oNat!==VNAME&&isVN(p)?`<div><span class=mu>Quốc tịch gốc</span><b>${p.oNat}</b></div>`:""}${VL.includes(p.club)&&!isVN(p)?`<div><span class=mu>Cư trú tại VN</span><b>${p.yrs} năm</b></div>`:""}</div>
  <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:12px"><button class=ghost onclick=dlg.close()>Đóng</button>${cl&&!mine&&p.club!=="fa"?`<button class=pri onclick="dlg.close();buy(${p.id})">Mua ${money(p.price)}</button>`:""}${cl&&mine?`<button class=ghost onclick="dlg.close();${p.res?"promote":"toRes"}(${p.id})">${p.res?"↑ Lên Đội 1":"↓ Xuống Đội 2"}</button>`:""}${cl&&mine?`<button class=pri onclick="dlg.close();sell(${p.id})">Bán +${money(p.price*.8)}</button>`:""}</div>`;
  d.showModal()}
const sn=p=>p.name.split(" ").slice(-1)[0];
const tid=()=>S.mode==="nat"?"vn":S.club;
function setF(f){const id=tid();S.lu[id]={f,xi:autoXI(id,f)};save();render()}
function autoLu(){const id=tid(),f=curLu(id).f;S.lu[id]={f,xi:autoXI(id,f)};save();render()}
function pk(id){const l=curLu(tid()),a=S.pick;
  if(a==null)S.pick=id;else if(a===id)S.pick=null;
  else{const i=l.xi.indexOf(a),j=l.xi.indexOf(id);if(i<0&&j<0)S.pick=id;else{if(i>=0&&j>=0){l.xi[i]=id;l.xi[j]=a}else if(i>=0)l.xi[i]=id;else l.xi[j]=a;S.pick=null}}
  save();render()}
function vTeam(){
  const id=tid(),pl=pool(id).sort((a,b)=>eff(b)-eff(a)),lu=curLu(id);
  if(!lu)return`<p class=mu>Cần ít nhất 11 cầu thủ. Sang tab Chuyển nhượng để mua thêm.</p>`;
  const rs=id==="vn"?[]:P.filter(p=>p.club===id&&p.res).sort((a,b)=>eff(b)-eff(a));
  const resCard=id==="vn"?"":`<div class="card tw" style="margin-top:12px"><h3 style="margin-bottom:6px">Đội hình 2 <span class=mu style="font-size:12px;font-weight:400">(${rs.length} cầu thủ · không đá các trận của Đội 1)</span></h3>${rs.length?`<table><tr><th>Vị trí<th>Tên<th class=r>Tuổi<th class=r>OVR<th></tr>${rs.map(p=>`<tr><td>${pb(p.pos)}<td><span class=lk onclick="pinfo(${p.id})">${p.name}</span><td class=r>${p.age}<td class=r><b class=num>${eff(p)}</b><td><button class=sm onclick="promote(${p.id})">↑ Lên Đội 1</button> <button class="sm pri" onclick="sell(${p.id})">Bán</button></tr>`).join("")}</table>`:`<span class=mu>Chưa có ai. Khi Đội hình 1 đủ ${SQ} người, cầu thủ mua thêm sẽ được đưa xuống đây.</span>`}</div>`;
  const sl=F[lu.f],X=lu.xi.map(i=>pl.find(p=>p.id===i)),bench=pl.filter(p=>!lu.xi.includes(p.id)).slice(0,id==="vn"?40:99);
  return`<div class=bar><div><h2>${id==="vn"?"Đội tuyển Việt Nam":"Đội hình & Chiến thuật"}</h2><p class=hint style="margin:0">Bấm một cầu thủ rồi bấm cầu thủ thứ hai để đổi chỗ (sân ↔ dự bị). Đá sai vị trí bị trừ 7 OVR. Thẻ đỏ = sai vị trí. Chiến thuật hiện tại: <b>${TAC[tacOf(id)].n}</b>, ${TAC[tacOf(id)].d}</p></div>
  <div style="text-align:right"><span class=num style="font-size:34px;color:var(--gold)">${ovr(id)}</span><br><small class=mu>Sức mạnh đội hình</small>${id==="vn"?"":`<br><small class=mu>Đội 1: ${pl.length}/${SQ} · Đội 2: ${rs.length}</small>`}</div></div>
  <div class=lu><div class=pitch>${sl.map(([pos,x,y],i)=>{const p=X[i];return`<div class="sl ${S.pick===p.id?"on":""} ${p.pos!==pos?"bad":""}" style="left:${y*100}%;top:${90-(x-.04)/.58*80}%" onclick="pk(${p.id})"><div class=fc><b class=num>${eff(p)}</b><small>${pos}</small></div><span class=lk onclick="event.stopPropagation();pinfo(${p.id})">${sn(p)}</span></div>`}).join("")}</div>
  <div><div class=bar><select style="max-width:130px" onchange="setF(this.value)">${Object.keys(F).map(f=>`<option ${f===lu.f?"selected":""}>${f}</option>`).join("")}</select><button onclick=autoLu()>Tự xếp tốt nhất</button><select style="max-width:190px" onchange="setTac(this.value)" title="Chiến thuật">${Object.entries(TAC).map(([k,v])=>`<option value=${k} ${tacOf(id)===k?"selected":""}>${v.n}</option>`).join("")}</select>${id!=="vn"?`<button onclick=rest()>Hồi thể lực (−€0.2M)</button>`:""}</div>
  <div class="card tw bench"><table><tr><th>Dự bị<th>Tên<th>Thể lực<th class=r>OVR<th></tr>${bench.map(p=>`<tr class="${S.pick===p.id?"me":""}" onclick="pk(${p.id})"><td>${pb(p.pos)}<td><span class=lk onclick="event.stopPropagation();pinfo(${p.id})">${p.name}</span>${isVN(p)&&p.oNat!==VNAME?" ★":""}<td>${stam(p.st)}<td class=r><b class=num style="font-size:17px">${eff(p)}</b><td>${id!=="vn"?`<button class="sm ghost" onclick="event.stopPropagation();toRes(${p.id})">↓ Đội 2</button> <button class="sm pri" onclick="event.stopPropagation();sell(${p.id})">Bán</button>`:`<span class=mu>${nm(p.club)}</span>`}</tr>`).join("")}</table></div>${resCard}</div></div>`;
}
function vNat(){
  const l=natCands().sort((a,b)=>b.yrs-a.yrs);
  return`<div class=bar><h2>Hồ sơ nhập tịch</h2></div>
  <p class=hint>Ngoại binh ở CLB của bạn hoặc đang đá V-League có thể xin quốc tịch Việt Nam để được triệu tập lên ĐTQG. Điều kiện: cư trú đủ 5 năm, hoặc là cầu thủ của chính CLB bạn (CLB bảo lãnh). Lệ phí €0.5M. Sau mỗi mùa giải, ngoại binh ở V-League tích thêm 1 năm cư trú.</p>
  <div class=grid>${l.map(p=>{const ok=S.free||p.yrs>=5||p.club===S.club,pc=Math.min(100,p.yrs/5*100);
    return`<div class="card pp"><div class=row><h3 class=lk onclick="pinfo(${p.id})">${p.name}</h3>${pb(p.pos)}</div>
    <div class=row><span class=mu>${p.oNat} · ${p.age} tuổi · ${nm(p.club)}</span></div>
    <div class=row><span class="big num">${eff(p)}</span><span class=mu style="text-align:right">OVR hiện tại</span></div>
    <div class=pb><i style="width:${S.free?100:pc}%"></i></div>
    <div class="row mu"><span>${S.free?"Mở khóa bằng Cheat":p.yrs>=5?"Đủ 5 năm cư trú":`Cư trú ${p.yrs}/5 năm`}</span><span>${!S.free&&p.yrs<5&&p.club===S.club?"CLB bảo lãnh":""}</span></div>
    <button class=gold style="width:100%;margin-top:8px" ${ok?"":"disabled"} onclick=natOpen(${p.id})>${ok?"Làm thủ tục nhập tịch":"Chưa đủ điều kiện"}</button></div>`}).join("")||`<p class=mu>Không còn ngoại binh nào để nhập tịch. Mua thêm ngoại binh ở tab Chuyển nhượng.</p>`}</div>`;
}
function mkRows(){
  const q=S.q.toLowerCase();
  return P.filter(p=>p.club!==S.club&&(p.name+p.orig+nm(p.club)).toLowerCase().includes(q)).sort((a,b)=>eff(b)-eff(a)).slice(0,60)
  .map(p=>`<tr><td><b class=lk onclick="pinfo(${p.id})">${p.name}</b><td>${nm(p.club)}<td>${pb(p.pos)}<td>${natb(p)}<td class=r><b class=num style="font-size:18px">${p.ovr}</b> <small class=mu>${FM[p.form]}</small><td class=r>${money(p.price)}<td><button class="sm pri" onclick=buy(${p.id})>Mua</button></tr>`).join("");
}
function mk(v){S.q=v;$("#mkb").innerHTML=mkRows()}
function vMk(){
  return`<div class=bar><h2>Chuyển nhượng</h2><input style="max-width:280px" placeholder="Tìm cầu thủ hoặc CLB…" value="${S.q}" oninput="mk(this.value)"></div>
  <div class="card tw"><table><tr><th>Cầu thủ<th>CLB<th>Vị trí<th>Quốc tịch<th class=r>OVR<th class=r>Giá<th></tr><tbody id=mkb>${mkRows()}</tbody></table></div>`;
}

const rrow=(r,i)=>`<div style="--i:${i}" class="${u(r.a)||u(r.b)?"me":""}"><span>${nm(r.a)}</span><b>${r.ga}-${r.gb}${r.pen?"*":""}</b><span style="text-align:right">${nm(r.b)}</span></div>`;
const stHead="<tr><th>#<th>Đội<th class=r>Trận<th class=r>T<th class=r>H<th class=r>B<th class=r>HS<th class=r>Điểm</tr>";
const stRows=(tab,zf)=>sortT(tab).map(([id,s],i)=>`<tr data-k="t:${id}" class="${u(id)?"me":""} ${zf?zf(id,i):""}"><td>${i+1}<td>${nm(id)}<td class=r>${s.w+s.d+s.l}<td class=r>${s.w}<td class=r>${s.d}<td class=r>${s.l}<td class=r>${s.gf-s.ga}<td class=r><b class=num style="font-size:17px">${pts(s)}</b></tr>`).join("");
const gCard=(g,i,zf,t)=>`<div class=card><h3 style="margin-bottom:6px">${t||"Bảng "+String.fromCharCode(65+i)}</h3><div class=tw><table>${stHead}${stRows(g.tab,zf)}</table></div></div>`;
const zoneC=(a,b)=>id=>a.has(id)?"z1":b.has(id)?"z2":"";
const PH=[["q","Vòng loại"],["po","Play-off"],["dr","Bốc thăm"],["g","Vòng bảng"],["k","Knock-out"]];
const stepper=(c,st)=>{const L=c.cf?PH:[["dr","Bốc thăm"],["g","Vòng bảng"],["k","Knock-out"]];let cur=c.cf?({q:0,po1:1,po2:1,g:st.drawn?3:2,k:4})[st.ph]:({g:st.drawn?1:0,k:2})[st.ph];if(st.champ)cur=L.length;
  return`<div class=stp>${L.map((x,i)=>`<div class="${i<cur?"dn":i===cur?"cu":""}"><i>${i<cur?"✓":i+1}</i><span>${x[1]}</span></div>`).join("")}<em style="--w:${Math.min(100,cur/(L.length-1)*100)}%"></em></div>`};
const stageName=(c,st)=>c.k==="l"?"Vòng "+Math.min(st.r+1,st.rounds.length):(c.k==="w"&&st.ph!=="k")?({q:"Vòng loại · lượt "+(st.r+1)+"/"+st.maxR,po1:"Play-off · bán kết",po2:"Play-off · chung kết",g:st.drawn?"Vòng bảng · lượt "+(st.r+1):"Lễ bốc thăm"})[st.ph]:(n=>n===2?"Chung kết":n===4?"Bán kết":n===8?"Tứ kết":"Vòng "+n+" đội")(pow2(st.alive.length));

const sideInfo=c=>{const gs=Object.entries((S.gs||{})[c.id]||{}).sort((a,b)=>b[1]-a[1]).slice(0,8),h=(S.hon||[]).filter(x=>x.c===c.n).slice(-6).reverse();
  return`<div class=cg style="margin-top:18px"><div class=card><h3 style="margin-bottom:8px">Vua phá lưới</h3>${gs.length?`<table>${gs.map(([k,n])=>{const[nme,t]=k.split("|");return`<tr class="${u(t)?"me":""}"><td>${nme}<td class=mu>${nm(t)}<td class=r><b class=num>${n}</b></tr>`}).join("")}</table>`:`<span class=mu>Chưa có bàn thắng.</span>`}</div><div class=card><h3 style="margin-bottom:8px">Nhà vô địch các mùa</h3>${h.length?`<table>${h.map(x=>`<tr class="${u(x.t)?"me":""}"><td>${c.g==="Đội tuyển"?x.s:x.s+"/"+String(x.s+1).slice(2)}<td>${nm(x.t)}</tr>`).join("")}</table>`:`<span class=mu>Chưa có mùa nào kết thúc.</span>`}</div></div>`};
const MN=n=>n===2?"Chung kết":n===4?"Bán kết":n===8?"Tứ kết":"Vòng "+n+" đội";
const tmr=(id,sc,w,l,p)=>`<div class="tr ${w?"w":""} ${l?"l":""} ${id&&u(id)?"me":""}"><span class=tn>${id?nm(id):"<span class=mu>Chờ kết quả</span>"}</span><b class=num>${sc}${p?"<sup>p</sup>":""}</b></div>`;
const mcard=r=>{const d=r.ga!=null,wa=d&&(r.pen?r.pen===r.a:r.ga>r.gb);return`<div class=mc>${tmr(r.a,d?r.ga:"",wa,d&&!wa,d&&r.pen===r.a)}${tmr(r.b,d?r.gb:"",d&&!wa,wa,d&&r.pen===r.b)}</div>`};
const roundsCols=(hs,fresh)=>`<div class=rcols>${hs.map((h,i)=>`<div class="${fresh&&i===hs.length-1?"fresh":""}"><h4>${h.n}</h4>${h.res.map((r,j)=>`<div style="--i:${j}">${mcard(r)}</div>`).join("")}${(h.by||[]).map(id=>`<div class=mc><div class="tr ${u(id)?"me":""}"><span class=tn>${nm(id)}</span><span class=mu>Miễn đấu</span></div></div>`).join("")}</div>`).join("")}</div>`;
const pairsOf=a=>a.reduce((r,x,i)=>i%2?r:[...r,[x,a[i+1]]],[]);
function bracket(c,st,fresh){
  const ko=st.hist.filter(h=>h.ko),n0=ko.length?ko[0].res.length:st.alive.length/2,R=Math.log2(n0)+1;
  if(!Number.isInteger(R))return"";
  let h="",cells="";
  for(let k=0;k<R;k++){const size=n0>>k;let ms;
    if(ko[k])ms=ko[k].res;else if(k===ko.length&&!st.champ)ms=pairsOf(st.alive).map(([a,b])=>({a,b}));else ms=Array.from({length:size},()=>({}));
    h+=`<div class=bh style="grid-column:${k+1};grid-row:1">${MN(size*2)}</div>`;
    ms.forEach((m,i)=>{cells+=`<div class="bm ${k<R-1?(i%2?"dn":"up"):""} ${k>0?"has":""} ${fresh&&ko[k]&&k===ko.length-1?"fresh":""}" style="grid-column:${k+1};grid-row:${i*(1<<k)+2}/span ${1<<k};--h:${(1<<k)*26}px;--i:${i}">${mcard(m)}</div>`})}
  if(st.champ)cells+=`<div class=bm style="grid-column:${R+1};grid-row:2/span ${n0}"><div class="mc champ2">🏆 ${nm(st.champ)}</div></div>`;
  return`<div class=bk style="grid-template-columns:repeat(${R+(st.champ?1:0)},minmax(220px,1fr));grid-template-rows:34px repeat(${n0},52px)">${h}${cells}</div>`}
const frBody=(c,st)=>{const um=nextUM(c);
  return`<div class=card style="margin-top:12px"><h3>🌍 Giao hữu quốc tế</h3><p class=hint>${c.t.length} đội tuyển trên thế giới đá giao hữu liên tục trong năm (${st.R} cửa sổ). Máy tự chạy dần khi bạn đá các giải khác, bạn cũng có thể đá trực tiếp trận của Việt Nam. Kết quả cập nhật điểm bảng xếp hạng thế giới (hệ số 10).</p><div class=pb><i style="width:${st.r/st.R*100}%"></i></div><b>Đã đá ${st.r}/${st.R} cửa sổ</b></div>${um?`<h3 style="margin:16px 0 0">Trận giao hữu sắp tới của Việt Nam</h3><div class=rs><div class=me><span>${nm(um[0])}</span><span class=mu>vs</span><span style="text-align:right">${nm(um[1])}</span></div></div>`:""}<h3 style="margin:16px 0 0">Các trận của Việt Nam năm ${S.season}</h3><div class=rs>${st.hist.flatMap(h=>h.res).map(rrow).join("")||"<span class=mu>Chưa có trận nào.</span>"}</div>`};
function vCp(){
  const c=C.find(x=>x.id===S.comp),st=S.cm[c.id],nat=S.mode==="nat",L=C.filter(x=>(x.g==="Đội tuyển")===nat),inC=x=>x.t.some(u),mine=inC(c);
  const list=[...new Set(L.map(x=>x.g))].map(n=>`<h4>${n}</h4>`+L.filter(x=>x.g===n).map(x=>`<button class="${x.id===S.comp?"on":""}" onclick="pickComp('${x.id}')">${logo(x,24)}<span>${inC(x)?(S.cm[x.id].off?'<span class=mu>○</span> ':'<span class=dot>●</span> '):""}${x.n}</span></button>`).join("")).join("");
  const seen=(S.seen=S.seen||{}),fresh=seen[c.id]!==st.hist.length;seen[c.id]=st.hist.length;
  let body="";
  if(st.off){let y=S.season+1;while(y%c.ev[0]!==c.ev[1])y++;
    body=`<div class=card style="text-align:center;padding:26px"><h3>${c.n} không tổ chức vào năm ${S.season}</h3><p class=hint style="margin:8px auto">Giải được tổ chức ${c.ev[0]} năm một lần. Kỳ tiếp theo: <b>${y}</b>. Xem các nhà vô địch trước đây ở bảng bên dưới.</p></div>`}
  else if(c.k==="l"){
    const last=st.hist[st.hist.length-1],nx=st.rounds[st.r];
    body=`<div class="card tw"><table>${stHead.replace("Đội","CLB")}${stRows(st.tab)}</table></div>${last?`<h3 style="margin:16px 0 0">${last.n}</h3><div class=rs>${last.res.map(rrow).join("")}</div>`:""}${nx?`<h3 style="margin:16px 0 0">Vòng tiếp theo: ${st.r+1}</h3><div class=rs>${nx.map(([a,b])=>`<div class="${u(a)||u(b)?"me":""}"><span>${nm(a)}</span><span class=mu>vs</span><span style="text-align:right">${nm(b)}</span></div>`).join("")}</div>`:""}`;
  }else if(c.k==="f"){body=frBody(c,st)}else{
    const kop=st.hist.filter(h=>h.ko||h.po),legend=`<p class=mu style="font-size:12px">ᵖ thắng loạt luân lưu · đội thắng in đậm, đội thua mờ đi</p>`,
      br=c.k==="w"?`${st.hist.some(h=>h.po)?`<h3 style="margin:18px 0 8px">Play-off liên lục địa</h3>${roundsCols(st.hist.filter(h=>h.po),fresh)}`:""}${st.ph==="k"||st.champ?`<h3 style="margin:18px 0 8px">Nhánh đấu loại trực tiếp</h3><p class=hint>Đội thắng đi tiếp sang ô bên phải theo đường nối. Ô mờ là vòng chưa diễn ra.</p>${bracket(c,st,fresh)}${legend}`:""}`:(kop.length?`<h3 style="margin:18px 0 8px">Vòng đấu loại trực tiếp</h3>${roundsCols(kop,fresh)}${legend}`:"");
    if(c.k!=="w")body=br||`<p class=hint>Loại trực tiếp, ${c.t.length} đội. Hòa sau 90 phút sẽ đá luân lưu.</p><div class=rs>${c.t.map(id=>`<div class="${u(id)?"me":""}"><span>${nm(id)}</span><b>${ovr(id)}</b></div>`).join("")}</div>`;
    else{
      body=stepper(c,st);
      if(st.ph==="q"){
        const myc=Object.keys(st.Q).find(k=>st.Q[k].G.some(g=>g.t.some(u)))||"uefa",qc=st.Q[S.qc]?S.qc:myc,q=st.Q[qc],o=qRank(q),d1=new Set(o.slice(0,q.d).map(x=>x.id)),d2=new Set(o.slice(q.d,q.d+q.p).map(x=>x.id));
        body+=`<div class=cfs>${Object.keys(st.Q).map(k=>`<button class="sm ${k===qc?"gold":"ghost"}" onclick="S.qc='${k}';render()">${st.Q[k].n}${k===myc?" ★":""}</button>`).join("")}</div><p class=hint>${CF[qc].rule}</p><div class="grid gg">${q.G.map((g,i)=>gCard(g,i,zoneC(d1,d2))).join("")}</div><p class=mu style="font-size:12px"><span class="zk z1"></span> Vé trực tiếp dự World Cup <span class="zk z2"></span> Vào play-off liên lục địa</p>`;
      }else if(st.ph[0]==="p"){
        body+=`<div class=card style="margin-top:14px"><h3>Play-off liên lục địa · ${st.ph==="po1"?"bán kết":"chung kết"}</h3><p class=hint>${PORULE}</p><div class=rs>${st.pairs.map(([a,b])=>`<div class="${u(a)||u(b)?"me":""}"><span>${nm(a)}</span><span class=mu>vs</span><span style="text-align:right">${nm(b)}</span></div>`).join("")}</div></div>`;
      }else if(!st.drawn&&!st.champ){
        body+=`<div class="card drawc"><h3>Lễ bốc thăm chia bảng</h3><p class=hint>${st.dr.groups.length*4} đội chia ${st.dr.groups.length} bảng, 4 nhóm hạt giống xếp theo bảng xếp hạng thế giới.${c.id==="wc"?` Chủ nhà (${st.hosts.map(nmt).join(", ")}) được xếp sẵn vào các bảng đầu. Mỗi bảng tối đa 2 đội châu Âu và không quá 1 đội của khu vực khác.`:""}</p><button class=gold onclick="openDraw(C.find(x=>x.id==='${c.id}'))">🎲 Tiến hành lễ bốc thăm</button></div><div class=pots2>${st.dr.pots.map((p,i)=>`<div class=card><h4 class=mu>Nhóm hạt giống ${i+1}</h4>${p.map(t=>`<div class="pt ${u(t)?"me":""}">${nm(t)}<small>${Math.round(S.fr[t])}</small></div>`).join("")}</div>`).join("")}</div>`;
      }else if(st.ph==="g"){
        const th=c.ko-2*st.G.length>0;
        body+=`<div class="grid gg" style="margin-top:14px">${st.G.map((g,i)=>[g,i]).sort((a,b)=>b[0].t.some(u)-a[0].t.some(u)).map(([g,i])=>gCard(g,i,(id,p)=>p<2?"z1":p===2&&th?"z2":"")).join("")}</div><p class=mu style="font-size:12px"><span class="zk z1"></span> Đi tiếp <span class="zk z2"></span> Có thể đi tiếp (hạng ba tốt nhất)</p>`;
      }
      body+=br;
      if(st.ph==="k"||st.champ)body+=`<details class=card style="margin-top:14px"><summary>Kết quả vòng bảng</summary><div class="grid gg" style="margin-top:10px">${st.G.map((g,i)=>gCard(g,i,(id,p)=>p<2?"z1":"")).join("")}</div></details>`;
      if(c.cf)body+=`<details class=card style="margin-top:14px" ${st.ph==="q"?"open":""}><summary>📖 Thể thức đầy đủ & phân bổ 48 suất</summary><div class=tw style="margin-top:8px"><table><tr><th>Khu vực<th class=r>Đội<th class=r>Vé trực tiếp<th class=r>Play-off<th>Thể thức</tr>${Object.keys(CF).map(k=>{const f=CF[k],h=(f.host||[]).length;return`<tr><td>${f.n}<td class=r>${f.t.length+h}<td class=r>${f.d+h}<td class=r>${f.p}<td style="white-space:normal;min-width:280px" class=mu>${f.rule}</tr>`}).join("")}<tr><td colspan=5 class=mu style="white-space:normal">${PORULE}</tr></table></div></details>`;
    }
  }
  const d=done(c),wd=c.k==="w"&&st.ph==="g"&&!st.drawn;
  return`<div class=cp><div class=cl>${list}</div><div>
  <div class=bar><div style="display:flex;gap:12px;align-items:center">${logo(c,76)}<div><h2>${c.n}</h2><span class=mu>${{l:"Đấu vòng tròn",w:c.cf?"Vòng loại → play-off → bốc thăm → vòng bảng → knock-out":"Bốc thăm → vòng bảng → knock-out",c:"Loại trực tiếp",f:"Các cửa sổ giao hữu quốc tế trong năm"}[c.k]} ${c.ev?` · ${S.season}`:""}${st.hosts?` · Chủ nhà: ${st.hosts.map(nmt).join(", ")}`:""} · Thưởng ${money(c.pz)} · ${mine?"Bạn tham dự":"Bạn không tham dự"}</span></div></div>
  <div style="display:flex;gap:8px;flex-wrap:wrap"><button class=pri onclick=playRound() ${d?"disabled":""}>${wd?"🎲 Bốc thăm":"Đá vòng tiếp theo"}</button><button class=ghost onclick=playQuick() ${d?"disabled":""}>Mô phỏng nhanh vòng này</button><button onclick=playAll() ${d?"disabled":""}>Mô phỏng hết giải</button><button class=ghost onclick=resetComp()>Làm lại giải</button><button class=ghost onclick=newSeasonAsk()>Mùa giải mới</button>${S.last?"<button class=gold onclick=watch()>▶ Xem 2D</button>":""}</div></div>
  ${d?`<div class=champ>🏆 Vô địch: ${nm(st.champ)}</div>`:""}${body}${sideInfo(c)}
  <h3 style="margin:18px 0 8px">Nhật ký trận của bạn</h3><div class=log>${S.log.map(l=>`<p>${l}</p>`).join("")||`<span class=mu>Chưa có trận nào. Chọn một giải có dấu ● và bấm Đá vòng tiếp theo.</span>`}</div></div></div>`;
}
function vRank(){
  const f=S.rf||"all",all=Object.keys(S.fr).sort((a,b)=>S.fr[b]-S.fr[a]),old=Object.keys(S.fr0).sort((a,b)=>S.fr0[b]-S.fr0[a]),ids=all.filter(id=>f==="all"||confOf(id)===f);
  let rows=S.rall?ids:ids.slice(0,60);if(ids.includes("vn")&&!rows.includes("vn"))rows=[...rows,"vn"];
  const hist=(S.frh||[]).slice(-10).reverse();
  return`<div class=bar><div><h2>Bảng xếp hạng đội tuyển thế giới</h2><p class=hint style="margin:0">${all.length} đội tuyển. Điểm được giữ nguyên qua các năm và chỉ thay đổi theo kết quả trận đấu (kiểu Elo): thắng, hòa, thua so với kỳ vọng nhân hệ số giải (World Cup 60/50, vòng loại và play-off 25, Asian Cup 35/50, AFF Cup và SEA Games 30, giao hữu 10). Mũi tên và cột Δ so với đầu năm hiện tại. Dùng để chia hạt giống khi bốc thăm.</p></div><div class=cfs><button class="sm ${f==="all"?"gold":"ghost"}" onclick="S.rf='all';render()">Toàn cầu</button>${Object.keys(CF).map(k=>`<button class="sm ${f===k?"gold":"ghost"}" onclick="S.rf='${k}';render()">${CF[k].n}</button>`).join("")}</div></div>
  ${hist.length?`<div class=card style="margin-bottom:12px"><h4 class=mu style="margin:0 0 6px">Đứng đầu bảng xếp hạng cuối mỗi năm</h4><div style="display:flex;gap:14px;flex-wrap:wrap">${hist.map(h=>`<span><span class=mu>${h.y}</span> ${nm(h.id)}</span>`).join("")}</div></div>`:""}
  <div class="card tw"><table><tr><th class=r>Hạng<th>±<th>Đội<th>Khu vực<th class=r>Δ điểm<th class=r>Điểm</tr>${rows.map(id=>{const r=all.indexOf(id)+1,dr=old.indexOf(id)+1-r,dp=S.fr[id]-(S.fr0[id]||S.fr[id]);return`<tr data-k="rk:${id}" class="${id==="vn"?"me":""}"><td class=r><b class=num style="font-size:17px">${r}</b><td>${dr>0?`<span style="color:var(--ok)">▲${dr}</span>`:dr<0?`<span style="color:var(--red)">▼${-dr}</span>`:`<span class=mu>–</span>`}<td>${nm(id)}<td class=mu>${CF[confOf(id)]?CF[confOf(id)].n:"–"}<td class=r style="color:${dp>0?"var(--ok)":dp<0?"var(--red)":"var(--mu)"}">${dp>0?"+":""}${dp.toFixed(1)}<td class=r><b class=num style="font-size:17px">${S.fr[id].toFixed(1)}</b></tr>`}).join("")}</table></div>
  ${ids.length>60?`<p style="text-align:center"><button class=ghost onclick="S.rall=!S.rall;render()">${S.rall?"Chỉ hiện top 60":`Hiện tất cả ${ids.length} đội`}</button></p>`:""}`;
}
// ---------- LỄ BỐC THĂM ----------
let DR;
$("#dr").addEventListener("close",()=>{if(DR){DR.tk++;DR=null}});
function openDraw(c){const st=S.cm[c.id],d=$("#dr");DR={c,st,i:0,busy:0,auto:0,tk:(DR?DR.tk:0)+1};
  d.innerHTML=`<div class=drh><div style="display:flex;gap:12px;align-items:center">${logo(c,54)}<div><h2>Lễ bốc thăm ${c.n}</h2><span class=mu id=drs>Sẵn sàng bốc thăm</span></div></div><div class=drc><button class=gold id=drn onclick=drNext()>🎲 Bốc đội tiếp theo</button><button id=dra onclick=drAuto()>▶ Tự động</button><button class=ghost onclick=drSkip()>Bỏ qua</button><button class=pri id=drf onclick=drDone() disabled>Hoàn tất</button></div></div>
  <div class=drb><div><div class=stg><div class=bowl id=bowl>${[0,1,2,3,4,5,6,7].map(i=>`<i style="--i:${i}"></i>`).join("")}</div><div class=dcard id=dcard><span class=mu>Quả bóng sẽ hiện ở đây</span></div></div>
  <div class=pots>${st.dr.pots.map((p,i)=>`<div class=pot><h4>Nhóm hạt giống ${i+1}</h4>${p.map(t=>`<div id="p_${t}" class="pt ${u(t)?"me":""}">${nm(t)}<small>${Math.round(S.fr[t])}</small></div>`).join("")}</div>`).join("")}</div></div>
  <div class=gs>${st.dr.groups.map((g,gi)=>`<div class=gb><b>Bảng ${String.fromCharCode(65+gi)}</b>${[0,1,2,3].map(k=>`<div id="s_${gi}_${k}" class=sl2>·</div>`).join("")}</div>`).join("")}</div></div>`;
  st.dr.seq.filter(x=>x.pre).forEach(x=>drPlace(x,1));d.showModal()}
function drPlace(x,quiet){const e=$("#s_"+x.gi+"_"+x.pot),p=$("#p_"+x.t);if(!e)return;e.innerHTML=nm(x.t);e.className="sl2 on"+(u(x.t)?" me":"")+(quiet?"":" drop");if(p)p.classList.add("used")}
function drFin(){const f=$("#drf");if(f)f.disabled=false;$("#drn").disabled=true;$("#dra").disabled=true;$("#drs").textContent="Bốc thăm hoàn tất. Bấm Hoàn tất để chốt các bảng đấu.";const c=$("#dcard");if(c){c.className="dcard";c.innerHTML="<b>Đã bốc thăm xong!</b>"}}
function drNext(){if(!DR||DR.busy)return;const D=DR.st.dr,x=D.seq.filter(y=>!y.pre)[DR.i];if(!x)return drFin();
  DR.busy=1;const me=u(x.t),b=$("#bowl"),cd=$("#dcard"),tk=DR.tk,ok=()=>DR&&DR.tk===tk;
  b.classList.add("shake");$("#drs").textContent=`Đang bốc ở nhóm hạt giống ${x.pot+1}…`;cd.className="dcard";cd.innerHTML="<span class=mu>…</span>";
  setTimeout(()=>{if(!ok())return;b.classList.remove("shake");cd.className="dcard pop"+(me?" me":"");cd.innerHTML=`<div class=big>${flag(x.t,56)}</div><b>${E[x.t][0]}</b><small class=mu>${me?"Đội của bạn! Bảng nào đây…":"Đang chọn bảng…"}</small>`;const p=$("#p_"+x.t);if(p)p.classList.add("used");
    setTimeout(()=>{if(!ok())return;cd.innerHTML=`<div class=big>${flag(x.t,56)}</div><b>${E[x.t][0]}</b><small style="color:var(--gold);font-size:16px">→ Bảng ${String.fromCharCode(65+x.gi)}</small>`;drPlace(x);DR.i++;DR.busy=0;
      if(DR.i>=D.seq.filter(y=>!y.pre).length)return drFin();if(DR.auto)setTimeout(()=>{if(ok())drNext()},700)},me?2200:1000)},me?2600:1400)}
function drAuto(){if(!DR)return;DR.auto=!DR.auto;$("#dra").textContent=DR.auto?"⏸ Dừng tự động":"▶ Tự động";if(DR.auto)drNext()}
function drSkip(){if(!DR)return;DR.tk++;DR.busy=0;DR.st.dr.seq.forEach(x=>drPlace(x,1));drFin()}
function drDone(){if(!DR)return;applyDraw(DR.st);const d=$("#dr");save();d.close();render();toast("Đã chốt các bảng đấu.")}
const CHS=[["imm","♾️","Bất tử toàn bộ","Không ai già đi, giảm chỉ số hay giải nghệ khi sang mùa mới."],["win","⚡","Auto thắng 5-0","Đội của bạn luôn thắng 5-0 mọi trận."],["free","🛂","Mở khóa nhập tịch","Bỏ điều kiện 5 năm cư trú và phí hồ sơ."],["fb","🆓","Mua cầu thủ miễn phí","Chuyển nhượng không tốn tiền."],["stam","🔋","Thể lực vô hạn","Cầu thủ không mất thể lực sau mỗi trận."]];
const chv=id=>$("#"+id).value;
function chTog(k){S[k]=!S[k];save();render()}
function chCap(v){const n=Math.max(99,Math.min(999,Math.round(v!=null?v:(+chv("cap")||99))));S.cap=n;save();render();toast(`Giới hạn OVR: ${n}`)}
function chDo(k,v){const my=P.filter(p=>p.club===S.club),vn=P.filter(isVN),cap=S.cap||99;
  if(k==="money")S.budget+=v;
  if(k==="max")(v?vn:my).forEach(p=>{p.ovr=cap;p.form=3;p.st=100});
  if(k==="fit")[...my,...vn].forEach(p=>{p.st=100;p.form=3});
  if(k==="imm")(v?vn:my).forEach(p=>p.imm=true);
  if(k==="finish"){const c=C.find(x=>x.id===S.comp);let g=0;while(!done(c)&&g++<80)step(c)}
  save();render();toast("Đã áp dụng.")}
function chSearch(){S.cq=chv("cq");render()}
function chPick(id){S.sel=id;render()}
function chRandName(){$("#n-name").value=genName(chv("n-club"))}
function chRead(pre,p){return{name:chv(pre+"-name").trim()||p.name,pos:chv(pre+"-pos"),club:chv(pre+"-club"),nat:chv(pre+"-nat").trim()||p.nat,oNat:chv(pre+"-onat").trim()||p.oNat,age:Math.max(15,Math.min(60,+chv(pre+"-age")||p.age)),ovr:Math.max(1,Math.min(S.cap||99,+chv(pre+"-ovr")||p.ovr||70)),form:+chv(pre+"-form"),st:Math.max(1,Math.min(100,+chv(pre+"-st")||100)),price:Math.max(0,+chv(pre+"-price")||0),yrs:Math.max(0,+chv(pre+"-yrs")||0),imm:!!$("#"+pre+"-imm").checked}}
function chApply(){const p=P.find(x=>x.id===S.sel);if(!p)return;const was=p.club,o=chRead("e",p);Object.assign(p,o);
  if(p.club!==was)p.res=p.club===S.club&&squad(S.club).filter(x=>x!==p).length>=SQ;save();render();toast("Đã cập nhật "+p.name)}
function chCreate(){const o=chRead("n",{name:"Cầu thủ mới",nat:VNAME,oNat:VNAME,age:20}),id=P.reduce((m,p)=>Math.max(m,p.id),0)+1;
  const p={id,orig:o.name,...o,res:o.club===S.club&&squad(S.club).length>=SQ};P.push(p);S.sel=id;S.cq=p.name;save();render();toast(`Đã tạo ${p.name} (${nmt(p.club)})${p.res?" – xuống Đội hình 2":""}.`)}
function chDel(){const p=P.find(x=>x.id===S.sel);if(!p||!confirm(`Xóa vĩnh viễn ${p.name}?`))return;P=P.filter(x=>x!==p);S.sel=P[0].id;save();render();toast("Đã xóa.")}
function cheat(k){if(k==="reset")resetAll()}
function vCh(){
  const p=P.find(x=>x.id===S.sel)||P[0],cap=S.cap||99,cl=Object.keys(E).filter(i=>!E[i][2]),q=(S.cq||"").toLowerCase().trim(),
  res=q?P.filter(x=>(x.name+" "+x.orig+" "+nmt(x.club)).toLowerCase().includes(q)).sort((a,b)=>b.ovr-a.ovr).slice(0,10):[];
  const fld=(pre,v)=>`<label>Tên<input id=${pre}-name value="${v.name}"></label>
  <label>Vị trí<select id=${pre}-pos>${["GK","DF","MF","FW"].map(x=>`<option ${x===v.pos?"selected":""}>${x}</option>`).join("")}</select></label>
  <label>CLB<select id=${pre}-club>${cl.map(i=>`<option value=${i} ${i===v.club?"selected":""}>${E[i][0]}</option>`).join("")}<option value=fa ${v.club==="fa"?"selected":""}>Tự do (chưa có CLB)</option></select></label>
  <label>Quốc tịch<input id=${pre}-nat value="${v.nat}"></label><label>Quốc tịch gốc<input id=${pre}-onat value="${v.oNat}"></label>
  <label>Tuổi<input id=${pre}-age type=number min=15 max=60 value=${v.age}></label><label>OVR (tối đa ${cap})<input id=${pre}-ovr type=number min=1 max=${cap} value=${v.ovr}></label>
  <label>Phong độ<select id=${pre}-form>${Object.entries(FM).map(([k,t])=>`<option value=${k} ${+k===v.form?"selected":""}>${FIC[k]} ${t}</option>`).join("")}</select></label>
  <label>Thể lực (%)<input id=${pre}-st type=number min=1 max=100 value=${v.st}></label><label>Giá trị (€M)<input id=${pre}-price type=number min=0 step=.1 value=${v.price}></label>
  <label>Năm cư trú ở VN<input id=${pre}-yrs type=number min=0 max=40 value=${v.yrs}></label>
  <label class=ck><input id=${pre}-imm type=checkbox ${v.imm?"checked":""}> ♾️ Bất tử (không già đi, không giải nghệ)</label>`;
  const nw={name:"",pos:"FW",club:S.club,nat:VNAME,oNat:VNAME,age:20,ovr:Math.min(cap,85),form:3,st:100,price:5,yrs:0,imm:false};
  return`<div class=chx><div class=bar><div><h2 style="color:var(--cheat)">🧪 Trung tâm Cheat</h2><span class=mu>Mọi thay đổi có hiệu lực ngay và được lưu tự động.</span></div></div>
  <div class=chg>
  <div class=card><h3>⚙️ Công tắc</h3>${CHS.map(([k,ic,t,d])=>`<label class=sw><input type=checkbox ${S[k]?"checked":""} onchange="chTog('${k}')"><i></i><span><b>${ic} ${t}</b><small>${d}</small></span></label>`).join("")}</div>
  <div class=card><h3>📈 Giới hạn chỉ số</h3><p class=hint style="margin:0 0 8px">Mặc định OVR tối đa 99. Nâng giới hạn để tạo siêu cầu thủ vượt 99, thẻ cầu thủ, trận đấu và sự phát triển hằng mùa đều tính theo giới hạn mới.</p><div style="display:flex;gap:8px"><input id=cap type=number min=99 max=999 value=${cap}><button class=cheatb onclick=chCap()>Đặt giới hạn</button></div><div class=chq><button class=ghost onclick="chCap(120)">120</button><button class=ghost onclick="chCap(150)">150</button><button class=ghost onclick="chCap(200)">200</button><button class=ghost onclick="chCap(99)">Mặc định 99</button></div></div>
  <div class=card><h3>💰 Tiền & đội hình</h3><div class=chq style="margin:0 0 8px"><button class=cheatb onclick="chDo('money',100)">+€100M</button><button class=cheatb onclick="chDo('money',1000)">+€1 tỷ</button><button class=cheatb onclick="chDo('money',10000)">+€10 tỷ</button></div><div class=chq><button class=cheatb onclick="chDo('max',0)">Max OVR cả CLB</button><button class=cheatb onclick="chDo('max',1)">Max OVR đội tuyển VN</button><button class=cheatb onclick="chDo('fit')">Hồi đầy thể lực & phong độ</button><button class=cheatb onclick="chDo('imm',0)">♾️ Bất tử cả CLB</button><button class=cheatb onclick="chDo('imm',1)">♾️ Bất tử đội tuyển VN</button></div></div>
  <div class=card><h3>⏩ Thời gian & giải đấu</h3><div class=chq style="margin:0"><button class=cheatb onclick="newSeasonAsk()">Sang mùa mới</button><button class=cheatb onclick="skipDlg()">Giả lập nhiều năm</button><button class=cheatb onclick="chDo('finish')">Hoàn tất giải đang chọn</button></div></div></div>
  <div class=chg2><div class=card><h3>🔎 Sửa cầu thủ bất kỳ</h3><div style="display:flex;gap:8px"><input id=cq placeholder="Gõ tên cầu thủ hoặc CLB rồi Enter" value="${S.cq||""}" onkeydown="if(event.key==='Enter')chSearch()"><button class=cheatb onclick=chSearch()>Tìm</button></div>
  ${res.length?`<div class=chl>${res.map(x=>`<div class="${x.id===p.id?"on":""}" onclick="chPick(${x.id})"><span>${pb(x.pos)} ${x.name}</span><span class=mu>${nmt(x.club)} · ${x.age}t</span><b class=num>${x.ovr}</b></div>`).join("")}</div>`:q?`<p class=mu>Không tìm thấy.</p>`:""}
  <p class=hint style="margin:10px 0 0">Đang chỉnh: <b>${p.name}</b> (${nmt(p.club)})</p><div class=chf>${fld("e",p)}</div><div class=chq style="margin:0"><button class=cheatb onclick=chApply()>💾 Áp dụng</button><button class=ghost onclick=chDel()>🗑 Xóa cầu thủ</button></div></div>
  <div class=card><h3>✨ Tạo cầu thủ mới</h3><p class=hint style="margin:0">Tạo cầu thủ tùy chỉnh và đưa thẳng vào CLB chọn bên dưới. Nếu là CLB của bạn mà Đội 1 đã đủ ${SQ} người thì cầu thủ xuống Đội hình 2.</p><div class=chf>${fld("n",nw)}</div><div class=chq style="margin:0"><button class=cheatb onclick=chCreate()>✨ Tạo cầu thủ</button><button class=ghost onclick=chRandName()>🎲 Tên ngẫu nhiên</button></div></div></div>
  <div class=card style="margin-top:14px;border-color:var(--red)"><h3 style="color:var(--red)">⚠️ Vùng nguy hiểm</h3><button class=ghost onclick=resetAll()>↺ Reset toàn bộ về mùa 2026</button></div></div>`;
}
const TB={club:[["squad","📋","Đội hình",vTeam],["mk","💶","Chuyển nhượng",vMk],["cp","🏆","Giải đấu",vCp],["ch","🧪","Cheat",vCh]],nat:[["squad",flag("vn",18),"Đội tuyển",vTeam],["nat","🛂","Nhập tịch",vNat],["cp","🏆","Giải đấu",vCp],["rk","📊","BXH thế giới",vRank],["ch","🧪","Cheat",vCh]]};
function mainComp(){const nat=S.mode==="nat",L=C.filter(x=>(x.g==="Đội tuyển")===nat&&x.t.some(u)&&!x.opt&&!done(x));return L.find(x=>x.id===S.comp)||L[0]}
function playNext(){const c=mainComp();if(!c)return newSeasonAsk();S.comp=c.id;S.tab="cp";render();playRound()}
function nxt(){const c=mainComp();if(!c)return`<div><b>Mùa giải đã kết thúc</b><small class=mu>Bấm Mùa mới để tiếp tục</small></div>`;const st=S.cm[c.id],um=nextUM(c);
  return`<span class=nxl>${logo(c,38)}</span><div><b>${c.n} · ${stageName(c,st)}</b><small class=mu>${um?nm(um[0])+" – "+nm(um[1]):c.k==="w"&&st.ph==="g"&&!st.drawn?"Lễ bốc thăm đang chờ bạn":"Đội bạn nghỉ ở lượt này"}</small></div>`}
// ---------- HIỆU ỨNG CHUYỂN ĐỘNG MƯỢT ----------
let FL="";
function flipPos(){if(!document.querySelectorAll)return{};const m={sig:S.mode+S.tab+S.comp+(S.qc||"")+(S.rf||"")};document.querySelectorAll("[data-k]").forEach(e=>{const r=e.getBoundingClientRect();m[e.dataset.k]=[r.left,r.top,e.textContent]});return m}
function flipRun(old){if(!document.querySelectorAll||typeof matchMedia==="function"&&matchMedia("(prefers-reduced-motion:reduce)").matches)return;const sig=S.mode+S.tab+S.comp+(S.qc||"")+(S.rf||"");if(old.sig!==sig)return;
  document.querySelectorAll("[data-k]").forEach(e=>{const o=old[e.dataset.k];if(!o)return;const r=e.getBoundingClientRect(),dx=o[0]-r.left,dy=o[1]-r.top;
    if(Math.abs(dx)>1||Math.abs(dy)>1){e.style.transition="none";e.style.transform=`translate(${dx}px,${dy}px)`;e.getBoundingClientRect();e.style.transition="transform .75s cubic-bezier(.2,.8,.2,1)";e.style.transform=""}
    if(o[2]!==e.textContent)e.classList.add("flash")})}
function render(){
  const old=flipPos(),nat=S.mode==="nat",e=E[S.club],clubs=Object.keys(E).filter(i=>!E[i][2]),T=TB[S.mode],c=mainComp();
  $("#hd").innerHTML=`<div class=brand>${crest(nat?"vn":S.club,54)}<div><h1>${nat?"Đội tuyển Việt Nam":e[0]}</h1><p>Mùa ${S.season}/${String(S.season+1).slice(2)} · Sức mạnh đội hình ${ovr(nat?"vn":S.club)}</p></div></div>
  <div class=nx>${nxt()}</div>
  <div class=hs><div class=md><button class="${nat?"":"on"}" onclick="setMode('club')">⚽ CLB</button><button class="${nat?"on":""}" onclick="setMode('nat')">${flag("vn",16)} ĐTQG</button></div><div><small>Ngân sách</small><b class=num>${money(S.budget)}</b></div><button class=cont onclick=playNext()>${c?"▶ Tiếp tục":"⏩ Mùa mới"}</button></div>`;
  $("#nav").innerHTML=T.map(t=>`<button class="${t[0]} ${t[0]===S.tab?"on":""}" onclick="tab('${t[0]}')"><span class=ic>${t[1]}</span>${t[2]}</button>`).join("")+(nat?"":`<label class=navl>Đổi CLB cầm quân<select onchange="setClub(this.value)">${clubs.map(i=>`<option value=${i} ${i===S.club?"selected":""}>${E[i][0]}</option>`).join("")}</select></label>`);
  $("#nav").insertAdjacentHTML("beforeend",`<div class=navb><button class="ghost sm" onclick=skipDlg()>⏩ Giả lập 100 năm</button><button class="ghost sm" onclick=resetAll()>↺ Reset về mùa 2026</button></div>`);
  $("#main").innerHTML=(T.find(t=>t[0]===S.tab)||T[0])[3]();
  flipRun(old);
}
ensureSquads();render();