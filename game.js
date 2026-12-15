const $=s=>document.querySelector(s);
const FM={3:"Đỉnh cao",1:"Tốt",0:"Ổn định","-2":"Sa sút"};
const FIC={3:"🔥",1:"⬆️",0:"➡️","-2":"⬇️"};
const BIG=["real","mancity","barca","arsenal","liverpool","mu"];
const SAVE="fmmini_v2";
let P=RAW.map(r=>({id:r[0],name:r[1],orig:r[2],club:r[3],pos:r[4],nat:r[5],oNat:r[6],age:r[7],ovr:r[8],form:r[9],st:r[10],price:r[11],yrs:r[12]}));
let S={club:"cahn",budget:15,season:2026,tab:"squad",comp:"vl",cm:{},log:[],win:false,free:false,sel:1,q:""};
try{const d=JSON.parse(localStorage.getItem(SAVE));if(d){P=d.P;S=d.S}}catch(e){}
const save=()=>{try{localStorage.setItem(SAVE,JSON.stringify({P,S}))}catch(e){}};
let tt;const toast=m=>{const t=$("#toast");t.textContent=m;t.className="on";clearTimeout(tt);tt=setTimeout(()=>t.className="",2800)};
const money=m=>"€"+(m>=1000?(m/1000).toFixed(2)+"B":m.toFixed(1)+"M");
const nm=id=>E[id]?(E[id][2]?E[id][2]+" ":"")+E[id][0]:"Tự do";
const squad=id=>P.filter(p=>p.club===id);
const eff=p=>Math.min(99,p.ovr+p.form);
const isVN=p=>p.nat===VNAME;
const u=id=>id===S.club||id==="vn";
const rnd=a=>a[Math.floor(Math.random()*a.length)];

function ovr(id){
  if(id==="vn"){const a=P.filter(isVN).map(eff).sort((x,y)=>y-x).slice(0,11);while(a.length<11)a.push(62);return Math.round(a.reduce((s,x)=>s+x,0)/11)}
  const sq=squad(id);if(sq.length<3)return E[id][1];
  return Math.round(E[id][1]*.4+.6*sq.reduce((s,p)=>s+eff(p),0)/sq.length);
}

// ---------- ENGINE GIẢI ĐẤU ----------
function pow2(n){let s=1;while(s<n)s*=2;return s}
function initComp(c){
  if(c.k==="c")return{alive:[...c.t],hist:[],champ:null};
  let t=[...c.t];if(t.length%2)t.push(null);
  const n=t.length,rounds=[];
  for(let r=0;r<n-1;r++){const m=[];for(let i=0;i<n/2;i++){const a=t[i],b=t[n-1-i];if(a&&b)m.push(r%2?[b,a]:[a,b])}rounds.push(m);t.splice(1,0,t.pop())}
  return{r:0,rounds,tab:Object.fromEntries(c.t.map(x=>[x,{w:0,d:0,l:0,gf:0,ga:0}])),hist:[],champ:null};
}
C.forEach(c=>{if(!S.cm[c.id])S.cm[c.id]=initComp(c)});
const pts=s=>s.w*3+s.d;
const sorted=st=>Object.entries(st.tab).sort((a,b)=>pts(b[1])-pts(a[1])||(b[1].gf-b[1].ga)-(a[1].gf-a[1].ga)||b[1].gf-a[1].gf);
const done=c=>!!S.cm[c.id].champ;

function pois(l){const L=Math.exp(-Math.max(.15,Math.min(4.5,l)));let k=0,p=1;do{k++;p*=Math.random()}while(p>L);return k-1}
function sim(a,b,ko){
  const x=ovr(a),y=ovr(b);let ga=pois(1.3+(x-y)/14),gb=pois(1.1+(y-x)/14);
  if(S.win){if(u(a)&&!u(b)){ga=5;gb=0}else if(u(b)&&!u(a)){gb=5;ga=0}}
  return{a,b,ga,gb,pen:ko&&ga===gb?(Math.random()<.5+(x-y)/100?a:b):null};
}
function userNote(r,c){
  const my=u(r.a)?r.a:u(r.b)?r.b:null;if(!my)return;
  const f=my===r.a?r.ga:r.gb,g=my===r.a?r.gb:r.ga;
  const pool=my==="vn"?P.filter(isVN):squad(my);
  const sc=[];for(let i=0;i<f;i++){const p=rnd(pool.length?pool:[{name:"Tiền đạo"}]);sc.push(`${p.name} ${Math.floor(Math.random()*89)+1}'`)}
  const w=f>g||r.pen===my;S.budget+=f>g?1.5:f===g?.5:0;
  S.log.unshift(`<b>[${c.n}] ${nm(r.a)} ${r.ga}-${r.gb} ${nm(r.b)}</b>${r.pen?` (pen: ${nm(r.pen)} thắng)`:""} ${w?"✅":f===g?"🟰":"❌"}${sc.length?`<br><span class=mu>⚽ ${sc.join(", ")}</span>`:""}`);
  if(my!=="vn")squad(my).forEach(p=>p.st=Math.max(50,p.st-4));
}
function step(c,quiet){
  const st=S.cm[c.id];if(st.champ)return;
  if(c.k==="l"){
    const res=st.rounds[st.r].map(([a,b])=>sim(a,b,0));
    res.forEach(r=>{const A=st.tab[r.a],B=st.tab[r.b];A.gf+=r.ga;A.ga+=r.gb;B.gf+=r.gb;B.ga+=r.ga;
      if(r.ga>r.gb){A.w++;B.l++}else if(r.ga<r.gb){B.w++;A.l++}else{A.d++;B.d++}
      userNote(r,c)});
    st.hist.push({n:"Vòng "+(st.r+1),res});st.r++;
    if(st.r>=st.rounds.length)st.champ=sorted(st)[0][0];
  }else{
    const s=pow2(st.alive.length);let pool=[...st.alive],by=[];
    if(s>pool.length){pool.sort((a,b)=>ovr(b)-ovr(a));by=pool.splice(0,s-pool.length)}
    pool.sort(()=>Math.random()-.5);
    const res=[];for(let i=0;i<pool.length;i+=2)res.push(sim(pool[i],pool[i+1],1));
    res.forEach(r=>userNote(r,c));
    st.alive=[...by,...res.map(r=>r.pen||(r.ga>r.gb?r.a:r.b))];
    st.hist.push({n:s===2?"Chung kết":s===4?"Bán kết":s===8?"Tứ kết":"Vòng "+s+" đội",res,by});
    if(st.alive.length===1)st.champ=st.alive[0];
  }
  if(st.champ&&u(st.champ)){S.budget+=c.pz;toast(`🏆 ${nm(st.champ)} vô địch ${c.n}! Thưởng ${money(c.pz)}`)}
  S.log=S.log.slice(0,40);
}
function playRound(){const c=C.find(x=>x.id===S.comp);step(c);save();render()}
function playAll(){const c=C.find(x=>x.id===S.comp);while(!done(c))step(c);save();render()}
function resetComp(){const c=C.find(x=>x.id===S.comp);S.cm[c.id]=initComp(c);save();render()}
function newSeason(){
  S.season++;P.forEach(p=>{p.age++;p.st=100;if(!isVN(p)&&VL.includes(p.club))p.yrs++});
  C.forEach(c=>S.cm[c.id]=initComp(c));S.log=[];save();render();toast(`Bắt đầu mùa giải ${S.season}/${String(S.season+1).slice(2)}. Cầu thủ ngoại ở V-League cộng thêm 1 năm cư trú.`);
}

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
function buy(id){const p=P.find(x=>x.id===id);if(S.budget<p.price)return toast(`Thiếu tiền: cần ${money(p.price)}, CLB có ${money(S.budget)}.`);S.budget-=p.price;p.club=S.club;save();render();toast(`Đã mua ${p.name}.`)}
function sell(id){const p=P.find(x=>x.id===id);S.budget+=p.price*.8;p.club="fa";save();render();toast(`Đã bán ${p.name}, thu ${money(p.price*.8)}.`)}
function rest(){if(S.budget<.2)return toast("Không đủ €0.2M.");S.budget-=.2;squad(S.club).forEach(p=>p.st=100);save();render()}
function pickComp(id){S.comp=id;render()}
function cheat(k,v){
  if(k==="money")S.budget+=v;
  if(k==="max")squad(S.club).forEach(p=>{p.ovr=99;p.form=3;p.st=100});
  if(k==="free")S.free=true;
  if(k==="win")S.win=!S.win;
  if(k==="apply"){const p=P.find(x=>x.id===S.sel);p.ovr=Math.min(99,Math.max(1,+$("#c-ovr").value||p.ovr));p.form=+$("#c-form").value;p.name=$("#c-name").value.trim()||p.name;toast("Đã cập nhật "+p.name)}
  if(k==="reset"&&confirm("Xóa toàn bộ tiến trình?")){localStorage.removeItem(SAVE);location.reload();return}
  save();render();
}

// ---------- GIAO DIỆN ----------
const pb=p=>`<span class="b ${p}">${p}</span>`;
const natb=p=>isVN(p)?`<span class="b vn">${p.oNat!==VNAME?"★ ":""}Việt Nam</span>`:p.nat;
const stam=v=>`<span class=sb><i style="width:${v}%"></i></span> ${v}%`;

function vSquad(){
  const l=squad(S.club).sort((a,b)=>b.ovr-a.ovr);
  return`<div class=bar><h2>Đội hình</h2><button onclick=rest()>Hồi thể lực toàn đội (−€0.2M)</button></div>
  <div class="card tw"><table><tr><th>Cầu thủ<th>Vị trí<th>Quốc tịch<th class=r>Tuổi<th class=r>OVR<th>Phong độ<th>Thể lực<th></tr>
  ${l.map(p=>`<tr><td><b>${p.name}</b>${p.name!==p.orig?`<br><small class=mu>${p.orig}</small>`:""}<td>${pb(p.pos)}<td>${natb(p)}<td class=r>${p.age}<td class=r><b class=num style="font-size:18px">${p.ovr}</b> <small class=mu>(${eff(p)})</small><td>${FIC[p.form]} ${FM[p.form]}<td>${stam(p.st)}<td><button class="sm pri" onclick=sell(${p.id})>Bán +${money(p.price*.8)}</button></tr>`).join("")||`<tr><td colspan=8 class=mu>CLB chưa có cầu thủ. Sang tab Chuyển nhượng để mua.</tr>`}</table></div>`;
}
function vNat(){
  const l=natCands().sort((a,b)=>b.yrs-a.yrs);
  return`<div class=bar><h2>Hồ sơ nhập tịch</h2></div>
  <p class=hint>Ngoại binh ở CLB của bạn hoặc đang đá V-League có thể xin quốc tịch Việt Nam để được triệu tập lên ĐTQG. Điều kiện: cư trú đủ 5 năm, hoặc là cầu thủ của chính CLB bạn (CLB bảo lãnh). Lệ phí €0.5M. Sau mỗi mùa giải, ngoại binh ở V-League tích thêm 1 năm cư trú.</p>
  <div class=grid>${l.map(p=>{const ok=S.free||p.yrs>=5||p.club===S.club,pc=Math.min(100,p.yrs/5*100);
    return`<div class="card pp"><div class=row><h3>${p.name}</h3>${pb(p.pos)}</div>
    <div class=row><span class=mu>${p.oNat} · ${p.age} tuổi · ${nm(p.club)}</span></div>
    <div class=row><span class="big num">${eff(p)}</span><span class=mu style="text-align:right">OVR hiện tại</span></div>
    <div class=pb><i style="width:${S.free?100:pc}%"></i></div>
    <div class="row mu"><span>${S.free?"Mở khóa bằng Cheat":p.yrs>=5?"Đủ 5 năm cư trú":`Cư trú ${p.yrs}/5 năm`}</span><span>${!S.free&&p.yrs<5&&p.club===S.club?"CLB bảo lãnh":""}</span></div>
    <button class=gold style="width:100%;margin-top:8px" ${ok?"":"disabled"} onclick=natOpen(${p.id})>${ok?"Làm thủ tục nhập tịch":"Chưa đủ điều kiện"}</button></div>`}).join("")||`<p class=mu>Không còn ngoại binh nào để nhập tịch. Mua thêm ngoại binh ở tab Chuyển nhượng.</p>`}</div>`;
}
function mkRows(){
  const q=S.q.toLowerCase();
  return P.filter(p=>p.club!==S.club&&(p.name+p.orig+nm(p.club)).toLowerCase().includes(q)).sort((a,b)=>eff(b)-eff(a)).slice(0,60)
  .map(p=>`<tr><td><b>${p.name}</b><td>${nm(p.club)}<td>${pb(p.pos)}<td>${natb(p)}<td class=r><b class=num style="font-size:18px">${p.ovr}</b> <small class=mu>${FM[p.form]}</small><td class=r>${money(p.price)}<td><button class="sm pri" onclick=buy(${p.id})>Mua</button></tr>`).join("");
}
function mk(v){S.q=v;$("#mkb").innerHTML=mkRows()}
function vMk(){
  return`<div class=bar><h2>Chuyển nhượng</h2><input style="max-width:280px" placeholder="Tìm cầu thủ hoặc CLB…" value="${S.q}" oninput="mk(this.value)"></div>
  <div class="card tw"><table><tr><th>Cầu thủ<th>CLB<th>Vị trí<th>Quốc tịch<th class=r>OVR<th class=r>Giá<th></tr><tbody id=mkb>${mkRows()}</tbody></table></div>`;
}
function vVN(){
  const l=P.filter(isVN).sort((a,b)=>eff(b)-eff(a)),nat=l.filter(p=>p.oNat!==VNAME).length;
  return`<div class=bar><div><h2>Đội tuyển Việt Nam</h2><p class=hint style="margin:0">Tự động triệu tập 11 cầu thủ quốc tịch Việt Nam có chỉ số cao nhất, gồm cả cầu thủ nhập tịch.</p></div>
  <div style="text-align:right"><span class="num" style="font-size:34px;color:var(--gold)">${ovr("vn")}</span><br><small class=mu>${nat} cầu thủ nhập tịch</small></div></div>
  <div class=bar><span class=mu>Các giải ĐT Việt Nam tham dự:</span><span>${C.filter(c=>c.t.includes("vn")).map(c=>`<button class="sm ghost" onclick="S.comp='${c.id}';tab('cp')">${c.n}</button> `).join("")}</span></div>
  <div class="card tw"><table><tr><th>Cầu thủ<th>Tên gốc<th>CLB<th>Vị trí<th class=r>OVR<th>Trạng thái</tr>
  ${l.map((p,i)=>`<tr><td><b>${p.name}</b><td>${p.oNat!==VNAME?p.orig:"–"}<td>${nm(p.club)}<td>${pb(p.pos)}<td class=r><b class=num style="font-size:18px">${eff(p)}</b><td>${p.oNat!==VNAME?'<span class="b vn">★ Nhập tịch</span> ':""}${i<11?"Đá chính":"Dự bị"}</tr>`).join("")}</table></div>`;
}
const rrow=(r,hl)=>`<div class="${u(r.a)||u(r.b)?"me":""}"><span>${nm(r.a)}</span><b>${r.ga}-${r.gb}${r.pen?"*":""}</b><span style="text-align:right">${nm(r.b)}</span></div>`;
function vCp(){
  const c=C.find(x=>x.id===S.comp),st=S.cm[c.id],g=[...new Set(C.map(x=>x.g))],mine=c.t.some(u);
  const list=g.map(n=>`<h4>${n}</h4>`+C.filter(x=>x.g===n).map(x=>`<button class="${x.id===S.comp?"on":""}" onclick="pickComp('${x.id}')">${x.t.some(u)?'<span class=dot>●</span> ':""}${x.n}</button>`).join("")).join("");
  let body="";
  if(c.k==="l"){
    const last=st.hist[st.hist.length-1],nx=st.rounds[st.r];
    body=`<div class="card tw"><table><tr><th>#<th>CLB<th class=r>Trận<th class=r>T<th class=r>H<th class=r>B<th class=r>HS<th class=r>Điểm</tr>
    ${sorted(st).map(([id,s],i)=>`<tr class="${u(id)?"me":""}"><td>${i+1}<td>${nm(id)}<td class=r>${s.w+s.d+s.l}<td class=r>${s.w}<td class=r>${s.d}<td class=r>${s.l}<td class=r>${s.gf-s.ga}<td class=r><b class=num style="font-size:18px">${pts(s)}</b></tr>`).join("")}</table></div>
    ${last?`<h3 style="margin:16px 0 0">${last.n}</h3><div class=rs>${last.res.map(rrow).join("")}</div>`:""}
    ${nx?`<h3 style="margin:16px 0 0">Vòng tiếp theo: ${st.r+1}</h3><div class=rs>${nx.map(([a,b])=>`<div class="${u(a)||u(b)?"me":""}"><span>${nm(a)}</span><span class=mu>vs</span><span style="text-align:right">${nm(b)}</span></div>`).join("")}</div>`:""}`;
  }else{
    body=st.hist.length?`<div class=br>${st.hist.map(h=>`<div><h3>${h.n}</h3><div class=rs style="grid-template-columns:1fr">${h.res.map(rrow).join("")}${(h.by||[]).map(id=>`<div class="${u(id)?"me":""}"><span>${nm(id)}</span><span class=mu>Miễn đấu</span></div>`).join("")}</div></div>`).join("")}</div><p class=mu style="font-size:12px">* thắng loạt luân lưu</p>`
    :`<p class=hint>Loại trực tiếp, ${c.t.length} đội. Hòa sau 90 phút sẽ đá luân lưu.</p><div class=rs>${c.t.map(id=>`<div class="${u(id)?"me":""}"><span>${nm(id)}</span><b>${ovr(id)}</b></div>`).join("")}</div>`;
  }
  const d=!!st.champ;
  return`<div class=cp><div class=cl>${list}</div><div>
  <div class=bar><div><h2>${c.n}</h2><span class=mu>${c.k==="l"?"Đấu vòng tròn":"Loại trực tiếp"} · Thưởng vô địch ${money(c.pz)} · ${mine?"Bạn tham dự":"Bạn không tham dự (mô phỏng)"}</span></div>
  <div style="display:flex;gap:8px;flex-wrap:wrap"><button class=pri onclick=playRound() ${d?"disabled":""}>Đá vòng tiếp theo</button><button onclick=playAll() ${d?"disabled":""}>Mô phỏng hết giải</button><button class=ghost onclick=resetComp()>Làm lại giải</button></div></div>
  ${d?`<div class=champ>🏆 Vô địch: ${nm(st.champ)}</div>`:""}${body}
  <h3 style="margin:18px 0 8px">Nhật ký trận của bạn</h3><div class=log>${S.log.map(l=>`<p>${l}</p>`).join("")||`<span class=mu>Chưa có trận nào. Chọn một giải có dấu ● và bấm Đá vòng tiếp theo.</span>`}</div></div></div>`;
}
function vCh(){
  const p=P.find(x=>x.id===S.sel)||P[0];
  return`<div class=ch><div class=bar><h2 style="color:var(--cheat)">Cheat & Test</h2><button class=ghost onclick="cheat('reset')">Xóa save, chơi lại</button></div>
  <div class=cg><button class=cheatb onclick="cheat('money',100)">+€100M</button><button class=cheatb onclick="cheat('money',1000)">+€1,000M</button><button class=cheatb onclick="cheat('max')">Max OVR 99 toàn đội</button>
  <button class=cheatb onclick="cheat('free')" ${S.free?"disabled":""}>${S.free?"Đã mở khóa nhập tịch":"Bỏ điều kiện nhập tịch"}</button><button class=cheatb onclick="cheat('win')">Auto thắng 5-0: ${S.win?"BẬT":"TẮT"}</button><button class=cheatb onclick=newSeason()>Sang mùa giải mới</button></div>
  <div class=card><h3 style="margin-bottom:10px">Chỉnh cầu thủ bất kỳ</h3>
  <select onchange="S.sel=+this.value;render()">${P.map(x=>`<option value=${x.id} ${x.id===p.id?"selected":""}>${x.name} (${nm(x.club)})</option>`).join("")}</select>
  <div class=cg style="margin-top:10px"><label>OVR (1–99)<input id=c-ovr type=number min=1 max=99 value=${p.ovr}></label>
  <label>Phong độ<select id=c-form>${Object.entries(FM).map(([k,v])=>`<option value=${k} ${+k===p.form?"selected":""}>${FIC[k]} ${v}</option>`).join("")}</select></label>
  <label>Tên<input id=c-name value="${p.name}"></label></div><button class=cheatb onclick="cheat('apply')">Áp dụng</button></div></div>`;
}
const TABS=[["squad","Đội hình",vSquad],["nat","Nhập tịch",vNat],["mk","Chuyển nhượng",vMk],["vn","Đội tuyển VN",vVN],["cp","Giải đấu",vCp],["ch","Cheat",vCh]];
function render(){
  const e=E[S.club],ini=e[0].replace(/[^\p{L}\s]/gu,"").split(/\s+/).map(w=>w[0]).join("").slice(0,3).toUpperCase();
  const clubs=Object.keys(E).filter(i=>!E[i][2]);
  $("#hd").innerHTML=`<div class=brand><span class="crest num">${ini}</span><div><h1>${e[0]}</h1><p>Mùa ${S.season}/${String(S.season+1).slice(2)} · Sức mạnh đội hình ${ovr(S.club)}</p></div></div>
  <div class=hs><div><small>Ngân sách</small><b class=num>${money(S.budget)}</b></div><div><small>Đổi CLB cầm quân</small><select onchange="setClub(this.value)">${clubs.map(i=>`<option value=${i} ${i===S.club?"selected":""}>${E[i][0]}</option>`).join("")}</select></div></div>`;
  $("#nav").innerHTML=TABS.map(t=>`<button class="${t[0]} ${t[0]===S.tab?"on":""}" onclick="tab('${t[0]}')">${t[1]}</button>`).join("");
  $("#main").innerHTML=TABS.find(t=>t[0]===S.tab)[2]();
}
render();
