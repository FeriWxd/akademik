/* Şagird: bir ekran, bir iş */
const ST4=[['sagird','Bu gün','ev'],['sagird-yol','Yol','yol'],['sagird-ev','Tapşırıq','sehv'],['sagird-imt','İmtahan','imt'],['sagird-hami','Hamısı','hami']];
const asBar=()=>S.as?`<div class="asb">${esc(ME().n)} profilinə baxırsan <button type="button" data-act="asout">Panelə qayıt</button></div>`:'';
const nt=()=>S.day?'dy':'nt';thm=nt;const app=(t,h,c='')=>`<div class="app ${nt()} ${c}">${tabs(ST4,t)}<main>${dbar('sagird')}${asBar()}${h}${demo()}</main></div>`;
const EXAM=()=>{const d=pd('2027-04-11');return d<today()?add(today(),100):d},left=()=>Math.round((EXAM()-today())/864e5);
const dn=()=>S.les.d.filter(Boolean).length,ball=()=>Math.round(lastB(ME())??0);
const did=()=>{const k=iso8(today());if(S.did.k!==k)S.did={k};return S.did},ndid=()=>Object.keys(did()).length-1;
const TASKS=()=>[{id:'warm',n:'5 təkrar sual',s:'5 dəqiqə',m:10},{id:'mist',n:'Səhvlərini bağla',s:S.mist.length?`${S.mist.length} sual`:'dəftər boşdur',m:10},{id:'les',n:'Bölənlərin sayı',s:'dərs, 20 dəqiqə',m:30},{id:'ev',n:'Ev tapşırığı',s:'12 sual',m:30},{id:'duel',n:'Tural ilə duel',s:'5 sual',m:60}].filter(t=>t.m<=S.min);
const climb=()=>Math.min(.9,.14+dn()*.12+ndid()*.045+(S.les.test?.ok>=4?.1:0));let lastP=null;
V.sagird=()=>{const d=did(),t=TASKS(),nx=t.find(x=>!d[x.id]);return`<div class="app hm ${nt()}">${tabs(ST4,'sagird')}<div class="hs" id="hs" data-keep><img class="rb0" src="img/robot.png" alt=""></div><main>${dbar('sagird')}<div class="hi1">${asBar()}<h1>Salam, ${esc(S.as?sn(ME()):S.name)}</h1><p>İmtahana ${left()} gün. ${ndid()?7:6} gündür ara vermirsən.</p></div>
<div class="now"><div class="rw"><p class="lab">${nx?'Növbəti':'Bu günlük bitdi'}</p><button type="button" class="pill" data-act="time">${S.min} dəqiqə</button></div><h2>${nx?nx.n:'Sabah görüşərik'}</h2>${nx?`<button type="button" class="cta" data-act="task" data-v="${nx.id}">Başla</button>`:'<p>Robot sabahkı pillədə səni gözləyir.</p>'}<div class="tl">${t.map(x=>`<button type="button" data-act="task" data-v="${x.id}" class="${d[x.id]?'d':x===nx?'c':''}"><i>${d[x.id]?'✓':''}</i><span>${x.n}</span><span class="mut">${d[x.id]?'bitdi':x.s}</span></button>`).join('')}</div></div>${nxX()}<button type="button" class="card qt" data-act="soz"><p class="lab">Günün sözü</p><p class="q">${QT[qi()]}</p></button>${demo()}</main></div>`};
AF.sagird=f=>{if(!f)return;const p=climb();SKY.mount($('hs'),'home',lastP??p);if(lastP!==null&&p>lastP)setTimeout(()=>{if(cur==='sagird'){SKY.set(p);SKY.cheer()}},650);else SKY.set(p);lastP=p};
ACT.time=()=>sheet(`<h2>Bu gün nə qədər vaxtın var?</h2>${[[10,'10 dəqiqə','Seriya qırılmır, qalanı sabaha keçir'],[30,'30 dəqiqə','Təkrar və yeni mövzu'],[60,'60 dəqiqə','Üstəlik dostla duel']].map(x=>`<button type="button" class="opt" data-act="min" data-v="${x[0]}" aria-pressed="${S.min===x[0]}"><b>${x[1]}</b><span>${x[2]}</span></button>`).join('')}`);
ACT.min=e=>{S.min=+e.dataset.v;save();$('dlg').close();render()};
const MIX=['faiz','ekob','kok','kvad','pif','bucaq','tenl'];
ACT.task=e=>{if(ro())return;const k=e.dataset.v;if(k==='ev')return go('sagird-ev');if(k==='gun')return run({n:1,gen:()=>seeded('g'+iso8(today()),()=>GEN[pick(Object.keys(GL))].f()),id:'gun',end:r=>`<h1>${r.ok?'Bu günün sualı səndədir':'Sabah yenisi gəlir'}</h1>`});if(k==='warm')return run({n:5,gen:i=>GEN[MIX[(i+left())%7]].f(),id:'warm'});
  if(k==='duel')return run({n:5,gen:i=>GEN[MIX[(i*2+left())%7]].f(),id:'duel',end:r=>`<h1>${r.ok>3?'Qalib gəldin':r.ok===3?'Heç-heçə':'Bu dəfə Tural qazandı'}</h1><p class="num"><b>${r.ok} : 3</b></p><p>Tural nümunə rəqibdir. Real saytda dostun eyni sualları başqa rəqəmlərlə yazacaq.</p>`});
  if(k==='mist'){if(!S.mist.length){did().mist=1;save();return render()}return fixAll()}go('sagird-ders')};

const addMist=g=>{const m=S.mist.find(x=>x.g===g);if(m)m.ok=0;else S.mist.push({g,ok:0})};

let Q=null;
function run(o){Q={i:0,ok:0,v:null,back:'sagird',...o};Q.q=Q.gen(0);kv='';go('sagird-sual')}
V['sagird-sual']=()=>{if(!Q)return app('sagird','<h1>Sual seçilməyib</h1><button type="button" class="cta" data-act="go" data-v="sagird">Bu günə qayıt</button>');
  if(Q.i>=Q.n)return full(1,`<div class="fin" data-k="fin"><img class="hi" src="img/robot.png" alt="">${Q.end?Q.end(Q):`<h1>${Q.ok===Q.n?'Hamısı düz':`${Q.n} sualdan ${Q.ok} düz`}</h1><p>${Q.ok===Q.n?'Bunlar artıq səndədir.':'Səhvlər dəftərə düşdü. Yeni rəqəmlərlə qayıdacaqlar.'}</p>`}</div>`,`<div class="ft" data-k="e"><button type="button" class="cta" data-act="go" data-v="${Q.back}">Davam et</button></div>`);
  onAns=ans;const q=Q.q,ok=Q.v!==null&&Q.v!==''&&+Q.v===q.a;return full((Q.i+(Q.v===null?0:1))/Q.n,`<div class="ask" data-k="q${Q.i}"><p class="lab">${GEN[q.g].n}</p><p class="q">${q.q}</p></div>`,Q.v===null?pad():fbk(ok,q,Q.v,Q.i+1<Q.n?'Növbəti':'Bitir','nq'))};
const ans=v=>{Q.v=v;const ok=v!==''&&+v===Q.q.a;if(ok)Q.ok++;else addMist(Q.q.g);Q.res?.(ok,Q.q);save();render()};
ACT.nq=()=>{Q.i++;Q.v=null;kv='';if(Q.i<Q.n)Q.q=Q.gen(Q.i);else{if(Q.id)did()[Q.id]=1;Q.fin?.(Q);save();if(Q.ok>=Q.n*.6)burst()}render()};
ACT.quit=()=>{go(cur==='sagird-sual'&&Q?Q.back:'sagird')};

/* Dərs: izah, sonra ardıcıl 2 düz cavab */
let L=null;
V['sagird-ders']=()=>{const k=S.les.k;if(!L||L.k!==k)L={k,run:0,miss:0,q:RU[k].gen(),v:null};const pr=(k*3+(S.les.ph==='q'?1:0)+Math.min(2,L.run))/12;
  if(S.les.ph==='ex')return full(pr,`<div class="exp" data-k="ex${k}" id="ex">${EX[k]()}</div>`,`<div class="ft" data-k="g"><button type="button" class="cta" data-act="got">Başa düşdüm</button></div>`);
  onAns=lesAns;const q=L.q,ok=L.v!==null&&L.v!==''&&+L.v===q.a,fin=L.run>=2;
  return full(pr,`<div class="ask" data-k="${esc(q.q)}"><p class="lab">${RU[k].n}</p><p class="q">${q.q}</p><div class="dots" role="img" aria-label="Ardıcıl düz ${Math.min(2,L.run)}, cəmi 2"><i class="${L.run>0?'d':'c'}"></i><i class="${L.run>1?'d':''}"></i></div>${L.v===null?'<button type="button" class="lnk" data-act="again">İzaha qayıt</button>':''}</div>`,L.v===null?pad():fbk(ok,q,L.v,fin?(k<3?'Növbəti qayda':'Yekun test'):ok?'Bir dənə də':L.miss>2?'İzaha qayıt':'Oxşar sual','ln',fin?'Bu qayda səndədir':L.miss>2&&!ok?'Bir də izaha baxaq':''))};
ACT.got=()=>{S.les.ph='q';kv='';save();render()};ACT.again=()=>{S.les.ph='ex';save();render()};
const lesAns=v=>{if(L.v!==null)return;L.v=v;if(v!==''&&+v===L.q.a){L.run++;if(L.run>=2){S.les.d[L.k]=1;burst()}}else{L.run=0;L.miss++;addMist('r'+L.k);if(L.miss===3)S.note.unshift({n:S.name,t:`"${RU[L.k].n}" qaydasında 3 dəfə ilişib`})}save();render()};
ACT.ln=()=>{kv='';if(L.run>=2){if(L.k<3){S.les={...S.les,k:L.k+1,ph:'ex'};save();return render()}S.les.ph='ex';S.les.k=0;return run({n:5,gen:i=>GEN['r'+[0,1,2,1,3][i]].f(),id:'les',fin:r=>{S.les.test={ok:r.ok}},end:r=>`<h1>${r.ok>=4?'Mövzu sənindir':'Az qalıb'}</h1><p class="num"><b>${r.ok*20}%</b></p><p>${r.ok>=4?`Dərsdən əvvəl 20% idi (nümunə). ${fmt(add(today(),7))} günü bir də yoxlayacağıq.`:'4 düz cavab lazımdır. Dərsi sabah yeni rəqəmlərlə təkrarla.'}</p>`})}
  if(L.miss>2){L.miss=0;S.les.ph='ex'}L.q=RU[L.k].gen();L.v=null;save();render()};

/* Mövzu yolu */
V['sagird-yol']=()=>{const T=topics(fx),at=prog(ME().gid,fx);return app('sagird-yol',`<h1>Yolun</h1>${seg('fx',[['C','Cəbr'],['H','Həndəsə']],fx,'Fənn')}<p>${T.length} mövzudan ${at} keçilib.</p><div class="road">${T.map(({n},i)=>`<button type="button" data-act="topic" data-v="${i}" class="${i<at?'d':i===at?'c':'l'}" ${i===at?'id="here"':''}><span class="bk">${i===at?'<img src="img/robot.png" alt="">':''}${block(i<at?'y':i===at?'c':S.day?'g':'k')}</span><span class="tn"><b>${n}</b><span>${i<at?'Keçilib':i===at?'Buradasan':i>5&&S.plan==='free'?'Standart planda':'Növbədə'}</span></span></button>`).join('')}</div>`)};
AF['sagird-yol']=f=>{if(f)$('here')?.scrollIntoView({block:'center',behavior:'instant'})};
ACT.topic=e=>{if(ro())return;const i=+e.dataset.v,T=topics(fx),t=T[i],at=prog(ME().gid,fx);if(i<=at&&t.g?.includes('r1'))return go('sagird-ders');if(i<at&&t.g?.length)return run({n:3,gen:k=>GEN[t.g[k%t.g.length]].f(),back:'sagird-yol'});if(i===at)return ACT.evst({dataset:{v:t.id}});if(S.plan==='free')return sheet(`<h2>Bu mövzu Standart plandadır</h2><p>Ödənişsiz planda ilk 6 mövzu açıqdır. Planı özün seç və ya valideyninə link göndər.</p><button type="button" class="cta" data-act="go" data-v="odenis">Plana bax</button>`);toast('Müəllim bu mövzunu hələ açmayıb')};

/* Səhv dəftəri */
V['sagird-sehvler']=()=>app('sagird-hami',S.mist.length?`${bk('sagird-hami',S.mist.length+' səhv qalıb')}<p>İki dəfə düz yaz, silinsin. Sinif yoldaşların bunu görmür.</p><button type="button" class="cta" data-act="fixall">Hamısını həll et</button><div class="ls">${S.mist.map(m=>`<button type="button" data-act="fix" data-v="${m.g}"><b>${GEN[m.g].n}</b><span class="dots"><i class="${m.ok?'d':'c'}"></i><i></i></span></button>`).join('')}</div>`:`${bk('sagird-hami','Dəftər təmizdir')}<p>Yeni səhv edəndə bura düşəcək və həll olunana qədər gözləyəcək.</p>`);
const fixR=(ok,q)=>{const m=S.mist.find(x=>x.g===q.g);if(ok&&m&&++m.ok>1)S.mist=S.mist.filter(x=>x!==m)};
const fixAll=()=>{const l=S.mist.map(m=>m.g);run({n:l.length,gen:i=>GEN[l[i]].f(),id:'mist',res:fixR,back:cur==='sagird'?'sagird':'sagird-sehvler'})};
ACT.fixall=fixAll;ACT.fix=e=>{const g=e.dataset.v;run({n:1,gen:()=>GEN[g].f(),res:fixR,back:'sagird-sehvler'})};

/* Valideyn: bir ekran */
let shown=0,EQ=null;
V.valideyn=()=>{EQ??=GEN.faiz.f();const w=[25,35,0,40,30,20,10],G=['B.e','Ç.a','Ç','C.a','C','Ş','B'],n=esc(S.name);return`<div class="app dy one"><main>${dbar('valideyn')}<p class="lab">Bu həftə</p><h1>${n} yaxşı gedir, tənliklərdə ilişir</h1>
<div class="card"><h2>2 saat 40 dəqiqə işləyib</h2><p>Son nəticə ${ball()} bal, hədəf ${S.goal}.</p><div class="wk">${w.map((x,i)=>`<div><i style="height:${Math.max(5,x*2)}px" class="${x?'':'z'}"></i><span>${G[i]}</span></div>`).join('')}</div><p class="s mut">Yalnız sual həll etdiyi vaxt sayılır. Çərşənbə xəstə idi.</p></div>
<div class="card sun"><p class="lab">Bu axşam soruşun</p><p class="q">${EQ.q}</p>${shown?`<p data-k="a"><b>Cavab ${EQ.a}.</b> ${EQ.sol.join('. ')}. Səhv desə, "necə tapdın?" soruşun.</p>`:'<button type="button" class="cta b" data-act="showa" data-k="b">Cavabı göstər</button>'}</div>
${pdet()}<div class="ls"><button type="button" data-act="tmsg"><b>Müəllimə yazın</b><span>›</span></button><button type="button" data-act="${S.plan==='free'?'go':'stopq'}" data-v="odenis"><b>Plan və ödəniş</b><span>${PLAN[S.plan].n}</span></button><button type="button" data-act="perm" aria-pressed="${!!S.share}"><b>Nəticəni paylaşmağa icazə</b><span class="sw ${S.share?'on':''}"></span></button></div>${demo()}</main></div>`};
ACT.showa=()=>{shown=1;render()};ACT.perm=()=>{S.share=S.share?0:1;save();render()};
ACT.tmsg=()=>sheet(`<h2>Müəllimə mesaj</h2><form class="g" data-form="tm"><label for="tm"><span class="vh">Mesaj</span><textarea id="tm" rows="4">Salam. Kvadrat tənlikdə evdə nə edə bilərik?</textarea></label><button class="cta">Göndər</button></form>`);
FORM.tm=()=>{const v=$('tm').value.trim();if(!v)return;S.note.unshift({n:`${S.name} (valideyn)`,t:v});save();$('dlg').close();toast('Müəllim panelində göründü')};
