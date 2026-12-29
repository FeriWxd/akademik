/* Ortaq hissə: vəziyyət, suallar, axıcı yeniləmə, keçidlər */
const $=i=>document.getElementById(i),R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[R(0,a.length-1)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),low=s=>s.toLocaleLowerCase('az');
const ek=n=>({2:'yə',3:'ə',5:'ə',6:'ya',7:'yə',8:'ə',9:'a',30:'a',60:'a',100:'ə',130:'a',150:'yə',200:'ə',300:'ə',400:'ə'})[n];
const AY=['yanvar','fevral','mart','aprel','may','iyun','iyul','avqust','sentyabr','oktyabr','noyabr','dekabr'],fmt=d=>d.getDate()+' '+AY[d.getMonth()];
const add=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n),now=()=>new Date(Date.now()+(S.skew||0)*864e5),today=()=>add(now(),0);
const iso8=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'),pd=s=>{const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c)};
const SKY=typeof Sky==='undefined'?{mount(){},set(){},cheer(){},off(){},state:{}}:Sky,MINI=!!window.MINI,still=matchMedia('(prefers-reduced-motion:reduce)').matches;

const KEY='akademik-sayt-3';
const S0={role:null,name:'Fidan',goal:80,plan:'free',per:'m12',min:30,hero:[],les:{k:0,ph:'ex',d:[0,0,0,0],test:null},did:{},mist:[{g:'faiz',ok:0},{g:'kok',ok:1},{g:'r2',ok:0}],day:0,share:0,note:[],pays:[],pick:'std',who:'ozum',skew:0,big:0,city:null,wait:{},fav:[],as:null,t0:'',gs:null,cur:null,prog:{},hw:{},open:{},blk:{},thr:{},tpls:[],exams:null,xr:{},ext:null,att:{},exc:{},leave:[],bnote:{}};
let S=structuredClone(S0);
const save=()=>{if(!MINI)try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
const PLAN={free:{n:'Ödənişsiz',ay:0,t:'Tanış olmaq üçün',f:['Diaqnostika və səviyyə','İlk 6 mövzunun dərsi','Səhv dəftəri']},std:{n:'Standart',ay:32,t:'Əksər şagirdlər üçün',f:['Bütün mövzular, günlük plan','Həftəlik imtahan','Valideynə həftəlik hesabat']},pre:{n:'Premium',ay:65,t:'100 bal hədəfləyənlər üçün',f:['Standartın hamısı','Müəllimlə həftəlik görüş','Yazılı həllərin yoxlanması']}};
/* Endirim yalnız uzun müddət seçənə verilir: müqayisə həmişə real aylıq qiymətlədir */
const PER={m1:{n:'1 ay',k:1,d:0},m3:{n:'3 ay',k:3,d:10},m12:{n:'12 ay',k:12,d:25}},per0=p=>PER[p]?p:'m12',r2=x=>Math.round(x*100)/100,cost=(p,q)=>r2(PLAN[p].ay*PER[per0(q)].k*(1-PER[per0(q)].d/100)),pmon=(p,q)=>r2(PLAN[p].ay*(1-PER[per0(q)].d/100)),psav=(p,q)=>r2(PLAN[p].ay*PER[per0(q)].k-cost(p,q)),nfm=x=>Number.isInteger(x)?String(x):x.toFixed(2).replace('.',',');

/* Bölənlərin sayı dərsi */
const PW=(p,e)=>e===1?`${p}`:`${p}<sup>${e}</sup>`;
const fac=f=>f.map(([p,e])=>PW(p,e)).join(' · ');
const val=f=>f.reduce((m,[p,e])=>m*p**e,1);
const mk=()=>{for(;;){const f=[[2,R(1,5)],[pick([3,3,5]),R(1,3)]];if(R(0,2)===0)f.push([7,1]);if(f[0][1]!==f[1][1]&&val(f)<=900&&val(f)>=20)return f}};
const cnt=f=>f.reduce((m,[,e])=>m*(e+1),1);
const PR=[2,3,5,7,11,13,17,19,23];
const RU=[
 {n:'Sadə vuruqlar',gen(){const f=mk(),n=val(f),k=R(0,1),[p,e]=f[k],o=f[1-k][1];return{q:`${n} ədədini sadə vuruqlara ayır. ${p}-${{2:'nin',3:'ün',5:'in'}[p]} üstü neçədir?`,a:e,
   bad:{[o]:`Bu, ${f[1-k][0]} vuruğunun üstüdür. Sual ${p} haqqındadır.`,[e-1]:`Bir bölmə çatmır. ${n/p**(e-1)} hələ ${p}-${ek(p)} bölünür.`,[p**e]:`Bu, qüvvətin qiymətidir. Üst isə ${p}-${{2:'nin',3:'ün',5:'in'}[p]} neçə dəfə vurulduğunu göstərir.`},
   sol:[`${n} = ${fac(f)}`,`${p} vuruğunun üstü: ${e}`]}}},
 {n:'Bölənlərin sayı',gen(){const f=mk(),n=val(f),a=cnt(f),es=f.map(x=>x[1]);const b={};b[es.reduce((x,y)=>x*y)]='Üstləri olduğu kimi vurmusan. Vurmazdan əvvəl hər üstə 1 əlavə et.';b[es.reduce((x,y)=>x+y)]='Üstləri toplamısan. Hər üstə 1 əlavə edib vurmaq lazımdır.';b[es.reduce((x,y)=>x+y+1,0)]='1 əlavə etmisən, amma vurmaq əvəzinə toplamısan.';b[a-1]='Biri qalıb: 1-i və ya ədədin özünü saymamısan.';b[a-2]='1 və ədədin özü də böləndir. Onları da say.';
   return{q:`${n} ədədinin neçə natural böləni var?`,a,bad:b,sol:[`${n} = ${fac(f)}`,`${es.map(e=>`(${e} + 1)`).join(' · ')} = ${a}`]}}},
 {n:'Tək və cüt bölənlər',gen(){const f=mk(),n=val(f),all=cnt(f),odd=cnt(f.slice(1)),even=all-odd,k=R(0,1),a=k?even:odd,b={};b[all]='Bu, bütün bölənlərin sayıdır. Sual yalnız '+(k?'cütlər':'təklər')+' haqqındadır.';b[k?odd:even]=k?'Bu, tək bölənlərin sayıdır.':'Bu, cüt bölənlərin sayıdır.';if(!k)b[odd-1]='1 də tək böləndir, onu unutma.';delete b[a];
   return{q:`${n} ədədinin neçə <b>${k?'cüt':'tək'}</b> natural böləni var?`,a,bad:b,sol:[`${n} = ${fac(f)}`,`Tək bölənlərdə 2 vuruğu yoxdur: ${f.slice(1).map(x=>`(${x[1]} + 1)`).join(' · ')} = ${odd}`,...(k?[`Cütlər: ${all} − ${odd} = ${even}`]:[])]}}},
 {n:'Düz 3 böləni olanlar',gen(){const N=pick([30,60,100,130,150,200,300,400]),a=PR.filter(p=>p*p<=N).length,r=Math.floor(Math.sqrt(N)),b={};b[r]='Bütün tam kvadratları saymısan. Məsələn, 16-nın 5 böləni var. Yalnız sadə ədədin kvadratı uyğundur.';b[r-1]='1-i çıxmısan, düzdür. Amma 16 və 36 kimi kvadratlar da çıxmalıdır.';b[a+1]='Yəqin 1-i də saymısan. 1-in cəmi bir böləni var.';b[a-1]='Biri qalıb. 2-nin kvadratını, 4-ü yoxla.';
   return{q:`1-dən ${N}-${ek(N)} qədər düz 3 natural böləni olan neçə ədəd var?`,a,bad:b,sol:[`Düz 3 böləni olan ədəd sadə ədədin kvadratıdır.`,PR.filter(p=>p*p<=N).map(p=>p*p).join(', ')+`: cəmi ${a} ədəd`]}}}];
const HARD=()=>{const b=R(1,3),x=R(3,6);return{q:`n = 2<sup>x</sup> · ${PW(3,b)} ədədinin ${(x+1)*(b+1)} natural böləni var. x neçədir?`,a:x,bad:{},sol:[`(x + 1) · ${b+1} = ${(x+1)*(b+1)}`,`x + 1 = ${x+1}, x = ${x}`]}};
let ga=3,gb=2;
const gridHTML=(a,b,m)=>{let h=`<div class="grid" style="grid-template-columns:repeat(${b+2},auto)"><span class="h"></span>`;for(let j=0;j<=b;j++)h+=`<span class="h">3<sup>${j}</sup></span>`;for(let i=0;i<=a;i++){h+=`<span class="h">2<sup>${i}</sup></span>`;for(let j=0;j<=b;j++)h+=`<span class="${m&&i===0?'odd':'hit'}">${2**i*3**j}</span>`}return h+'</div>'};
const stepper=`<div class="stp"><span>2-nin üstü</span><button type="button" data-act="grid" data-g="a-" aria-label="2-nin üstünü azalt">−</button><button type="button" data-act="grid" data-g="a+" aria-label="2-nin üstünü artır">+</button><span>3-ün üstü</span><button type="button" data-act="grid" data-g="b-" aria-label="3-ün üstünü azalt">−</button><button type="button" data-act="grid" data-g="b+" aria-label="3-ün üstünü artır">+</button></div>`;
const EX=[
 ()=>`<h2>Ədədi sadə vuruqlara ayır</h2><p>Ən kiçik sadə ədəddən başla: bölünür, böl. Bölünmür, növbəti sadə ədədə keç. 1 qalana qədər davam et.</p><div class="lad"><span>72</span><span>2</span><span>36</span><span>2</span><span>18</span><span>2</span><span>9</span><span>3</span><span>3</span><span>3</span><span>1</span><span></span></div><p class="math">72 = 2<sup>3</sup> · 3<sup>2</sup></p><p class="mut">2 üç dəfə, 3 iki dəfə çıxdı. Üstlər bunu göstərir.</p>`,
 ()=>`<h2>Üstlərə 1 əlavə et, sonra vur</h2><p>Hər bölən bir 2 qüvvəti ilə bir 3 qüvvətinin hasilidir. Cədvəldə bütün bölənlər görünür. Üstləri dəyiş və bax.</p>${stepper}${gridHTML(ga,gb,0)}<p class="math">${2**ga*3**gb} = ${PW(2,ga)} · ${PW(3,gb)}<br>(${ga} + 1) · (${gb} + 1) = ${(ga+1)*(gb+1)} bölən</p><p class="mut">1 niyə əlavə olunur? Çünki 2-ni heç götürməmək də olar: 2<sup>0</sup> = 1.</p>`,
 ()=>`<h2>Tək bölənlərdə 2 vuruğu yoxdur</h2><p>Sarı sətir 2<sup>0</sup> sətridir, yəni 2 iştirak etmir. Tək bölənlərin hamısı oradadır.</p>${stepper}${gridHTML(ga,gb,1)}<p class="math">Tək: ${gb} + 1 = ${gb+1}<br>Cüt: ${(ga+1)*(gb+1)} − ${gb+1} = ${ga*(gb+1)}</p>`,
 ()=>`<h2>Düz 3 bölən: sadə ədədin kvadratı</h2><p>Bölənlərin sayı 3 olsun deyə tək bir sadə vuruq qalmalı, üstü də 2 olmalıdır: 2 + 1 = 3.</p><p class="math">49 = 7<sup>2</sup>, bölənləri: 1, 7, 49</p><p class="math">36 = 2<sup>2</sup> · 3<sup>2</sup>, bölənləri 9 dənədir</p><p class="mut">Ona görə 4, 9, 25, 49, 121 uyğundur, 16 və 36 isə yox.</p>`];

/* Hər generator: sual, cavab, tipik səhvlər və izah */
const GEN={
 faiz:{n:'Faiz',f(){const p=pick([10,20,25,30]),k=pick([40,60,80,120]),d=k*p/100;return{q:`Qiyməti ${k} manat olan mal ${p}% ucuzlaşdı. Yeni qiymət neçə manatdır?`,a:k-d,bad:{[d]:'Bu, endirimin məbləğidir. Onu ilk qiymətdən çıxmaq qalıb.',[k-p]:'Faizi manat kimi çıxmısan. Əvvəl qiymətin faizini tap.',[k+d]:'Artırmısan. Ucuzlaşanda çıxmaq lazımdır.'},sol:[`${k} manatın ${p}%-i: ${d} manat`,`${k} − ${d} = ${k-d}`]}}},
 ekob:{n:'ƏBOB və ƏKOB',f(){const[a,b,g]=pick([[12,18,6],[18,24,6],[15,20,5],[24,36,12],[20,30,10],[16,24,8],[30,45,15]]),e=a*b/g;return{q:`${a} və ${b} ədədlərinin ƏKOB-u neçədir?`,a:e,bad:{[a*b]:'Hasil həmişə ortaq bölünəndir, amma ən kiçiyi deyil. Onu ƏBOB-a böl.',[g]:'Bu, ƏBOB-dur, yəni ən böyük ortaq bölən.'},sol:[`ƏBOB(${a}, ${b}) = ${g}`,`${a} · ${b} : ${g} = ${e}`]}}},
 kok:{n:'Kvadrat kök',f(){const m=R(2,5),n=m+R(1,3);return{q:`√${2*m*m} + √${2*n*n} = k√2 olarsa, k neçədir?`,a:m+n,bad:{[m*n]:'Əmsalları vurmusan. Oxşar köklər toplananda əmsallar toplanır.',[m*m+n*n]:'Kvadratı kökdən çıxarmağı unutmusan.'},sol:[`√${2*m*m} = ${m}√2, √${2*n*n} = ${n}√2`,`${m} + ${n} = ${m+n}`]}}},
 kvad:{n:'Kvadrat tənlik',f(){const x=R(2,5),y=x+R(1,4);return{q:`x<sup>2</sup> − ${x+y}x + ${x*y} = 0 tənliyinin böyük kökü neçədir?`,a:y,bad:{[x]:'Bu da kökdür, amma kiçiyidir.',[x+y]:'Bu, köklərin cəmidir.',[x*y]:'Bu, köklərin hasilidir.'},sol:[`Cəmi ${x+y}, hasili ${x*y} olan ədədlər: ${x} və ${y}`,`Böyüyü ${y}`]}}},
 pif:{n:'Pifaqor teoremi',f(){const[a,b,c]=pick([[3,4,5],[6,8,10],[5,12,13],[8,15,17],[9,12,15]]);return{q:`Katetləri ${a} sm və ${b} sm olan düzbucaqlı üçbucağın hipotenuzu neçə sm-dir?`,a:c,bad:{[a+b]:'Katetləri toplamısan. Kvadratlarını toplayıb kök almaq lazımdır.',[c*c]:'Bu, hipotenuzun kvadratıdır. Kök almaq qalıb.'},sol:[`${a}<sup>2</sup> + ${b}<sup>2</sup> = ${c*c}`,`√${c*c} = ${c}`]}}},
 bucaq:{n:'Üçbucağın bucaqları',f(){const a=R(35,70),b=R(40,75);return{q:`Üçbucağın iki bucağı ${a}° və ${b}°-dir. Üçüncü bucaq neçə dərəcədir?`,a:180-a-b,bad:{[a+b]:'Bu, iki bucağın cəmidir. Onu 180-dən çıx.',[360-a-b]:'Üçbucaqda cəm 180 dərəcədir, 360 deyil.'},sol:[`180 − ${a} − ${b} = ${180-a-b}`]}}},
 tenl:{n:'Xətti tənlik',f(){const a=R(3,8),x=R(3,9),b=R(4,15);return{q:`${a}x + ${b} = ${a*x+b} olarsa, x neçədir?`,a:x,bad:{[a*x]:`Bu, ${a}x-in qiymətidir. ${a}-${{3:'ə',4:'ə',5:'ə',6:'ya',7:'yə',8:'ə'}[a]} bölmək qalıb.`},sol:[`${a}x = ${a*x}`,`x = ${x}`]}}}};
RU.forEach((r,k)=>GEN['r'+k]={n:r.n,f:r.gen});
for(const k in GEN){const f=GEN[k].f;GEN[k].f=()=>{const q=f();delete q.bad[q.a];return{...q,g:k}}}
const why=(q,v)=>q.bad[v]||'Cavab düz deyil. Həllin hər addımını öz yazdığınla tutuşdur.';

/* İzometrik blok (mövzu yolu üçün) */
const U=34,P=(x,y,z)=>`${((x-y)*.866*U).toFixed(1)},${((x+y)*.5*U-z*U).toFixed(1)}`;
const C3={w:['#ffffff','#c9d1ff','#a9b5fb'],y:['#ffd166','#f0a30a','#cf8500'],b:['#93a1ff','#5b6dff','#2435b5'],c:['#ff8ba1','#f2506e','#c9264a'],k:['#26307a','#161d55','#0c1136'],g:['#cfd6f7','#b0baea','#97a3dc']};
const cube=(x,y,z,w,d,h,c)=>{const[t,l,r]=C3[c]||c;return`<polygon points="${P(x,y+d,z)} ${P(x+w,y+d,z)} ${P(x+w,y+d,z+h)} ${P(x,y+d,z+h)}" fill="${l}"/><polygon points="${P(x+w,y,z)} ${P(x+w,y+d,z)} ${P(x+w,y+d,z+h)} ${P(x+w,y,z+h)}" fill="${r}"/><polygon points="${P(x,y,z+h)} ${P(x+w,y,z+h)} ${P(x+w,y+d,z+h)} ${P(x,y+d,z+h)}" fill="${t}"/>`};
const block=c=>`<svg viewBox="-34 -34 68 72" aria-hidden="true">${cube(0,0,0,1,1,.55,c)}</svg>`;


/* Axıcı yeniləmə: yalnız dəyişən hissə dəyişir, zolaqlar və rənglər sürüşərək keçir */
function morph(a,b){if(a.nodeType!==b.nodeType||a.nodeName!==b.nodeName||(a.nodeType===1&&(a.dataset.k||'')!==(b.dataset.k||''))){a.replaceWith(b);return}
  if(a.nodeType===3){if(a.data!==b.data)a.data=b.data;return}if(a.nodeType!==1||a.hasAttribute('data-keep'))return;
  for(const t of[...a.attributes])if(!b.hasAttribute(t.name))a.removeAttribute(t.name);for(const t of b.attributes)if(a.getAttribute(t.name)!==t.value)a.setAttribute(t.name,t.value);
  if(a.nodeName==='INPUT'){if(a.type==='checkbox')a.checked=b.checked;else if(a.value!==b.value)a.value=b.value}if(a.nodeName==='TEXTAREA')return;
  const sv=a.nodeName==='SELECT'?b.value:null,x=[...a.childNodes],y=[...b.childNodes];y.forEach((n,i)=>x[i]?morph(x[i],n):a.append(n));x.slice(y.length).forEach(n=>n.remove());if(sv!==null)a.value=sv}
const fill=(el,h)=>{const t=document.createElement(el.nodeName);t.innerHTML=h;const x=[...el.childNodes],y=[...t.childNodes];y.forEach((n,i)=>x[i]?morph(x[i],n):el.append(n));x.slice(y.length).forEach(n=>n.remove())};

/* Bildiriş, vərəq, konfet */
let tT;const toast=t=>{$('toast').textContent=t;$('toast').className='on';clearTimeout(tT);tT=setTimeout(()=>$('toast').className='',2400)};
const sheet=h=>{$('dlg').innerHTML=`<div class="grab"></div><button type="button" class="x" data-act="close" aria-label="Bağla">✕</button><div class="g">${h}</div>`;if(!$('dlg').open)$('dlg').showModal()};
const copy=async t=>{try{await navigator.clipboard.writeText(t);toast('Kopyalandı')}catch{toast('Mətni seçib özün kopyala')}};
const burst=()=>{if(still||MINI)return;const w=innerWidth/2,h=innerHeight*.45;for(let i=0;i<34;i++){const e=document.createElement('i');e.className='cf';e.style.cssText=`left:${w}px;top:${h}px;background:${['#ffc23d','#ff6b6b','#4a5cff','#35d39a'][i%4]}`;document.body.append(e);const a=Math.random()*6.283,v=90+Math.random()*220;e.animate([{transform:'none',opacity:1},{transform:`translate(${Math.cos(a)*v}px,${Math.sin(a)*v-90}px) rotate(${v}deg)`,opacity:1,offset:.45},{transform:`translate(${Math.cos(a)*v*1.2}px,${Math.sin(a)*v+240}px) rotate(${v*3}deg)`,opacity:0}],{duration:1100+Math.random()*500,easing:'cubic-bezier(.2,.7,.4,1)'}).onfinish=()=>e.remove()}};
const seg=(act,arr,cur,lab)=>`<div class="seg" role="group" aria-label="${lab}" style="--n:${arr.length};--i:${Math.max(0,arr.findIndex(x=>x[0]===cur))}">${arr.map(([v,l])=>`<button type="button" data-act="${act}" data-v="${v}" aria-pressed="${v===cur}">${l}</button>`).join('')}</div>`;
/* Nümunədə rahat gəzmək üçün: ana səhifə, rol dəyişmə, çıxış */
const dbar=r=>MINI?'':`<div class="dbar"><button type="button" class="dl" data-act="go" data-v="ana" aria-label="Ana səhifə">${LGS}</button><div role="group" aria-label="Kimin ekranı">${[['sagird','Şagird'],['valideyn','Valideyn'],['muellim','Müəllim']].map(([k,n])=>`<button type="button" data-act="role2" data-v="${k}" ${k===r?'aria-current="true"':''}>${n}</button>`).join('')}</div><button type="button" class="dx" data-act="out">Çıxış</button></div>`;
const demo=()=>MINI?'':'<p class="demo">Nümunə: məlumatlar uydurmadır</p>';
/* Loqo: zirvə kimi "A", ortasında saytın sarı bloku */
const LGM='<path d="M13.500 49.500 28.700 17.500c1.400-2.900 5.200-2.900 6.600 0L50.500 49.500" fill="none" stroke="#fff" stroke-width="8.200" stroke-linecap="round" stroke-linejoin="round"/><path d="M32 31.500 40.600 36.400 32 41.400 23.400 36.400z" fill="#ffe39a"/><path d="M23.400 36.400 32 41.400V51.200L23.400 46.200z" fill="#ffc23d"/><path d="M40.600 36.400 32 41.400V51.200L40.600 46.200z" fill="#e99f16"/>';
const LGS='<svg viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="lgg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#7484ff"/><stop offset=".55" stop-color="#4656f4"/><stop offset="1" stop-color="#2a36cf"/></linearGradient><linearGradient id="lgh" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fff" stop-opacity=".34"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient></defs><rect width="64" height="64" rx="20" fill="url(#lgg)"/><rect x="1.500" y="1.500" width="61" height="61" rx="18.500" fill="url(#lgh)"/><rect x="1" y="1" width="62" height="62" rx="19" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="1.500"/>'+LGM+'</svg>';
const logo=`<button class="logo" type="button" data-act="go" data-v="ana">${LGS}<span>Akademik</span></button>`;
const ICO={ev:'M4 11l8-7 8 7v9H4z',yol:'M6 20c8 0 12-4 6-8S8 4 18 4',sehv:'M5 4h14v16H5zM9 9h6M9 14h4',men:'M12 4a4 4 0 110 8 4 4 0 010-8zM4 21c0-5 4-7 8-7s8 2 8 7',qrup:'M8 5a3.500 3.500 0 110 7 3.500 3.500 0 010-7zM2 20c0-4 3-6 6-6s6 2 6 6M16 6a3 3 0 010 6M17 14c3 .5 5 2.500 5 6',sual:'M9 9a3 3 0 116 0c0 2-3 2-3 5M12 18v.1',imt:'M5 5h14v15H5zM9 3v4M15 3v4M5 10h14',hami:'M5 5h5v5H5zM14 5h5v5h-5zM5 14h5v5H5zM14 14h5v5h-5z',baza:'M5 4h14v5H5zM5 13h14v7H5zM9 16h6'};
const ic=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${ICO[k]}"/></svg>`;
const tabs=(arr,cur)=>`<nav class="tabs" aria-label="Bölmələr">${arr.map(([v,n,i])=>`<button type="button" data-act="go" data-v="${v}" ${v===cur?'aria-current="page"':''}>${ic(i)}<span>${n}</span></button>`).join('')}</nav>`;

/* Keçidlər: V = səhifə, AF = səhifədən sonra, ACT = düymə, FORM = forma, CH = dəyişmə */
const V={},AF={},ACT={},FORM={},CH={};let cur='';
const go=h=>{if(location.hash.slice(1)===h)nav();else location.hash=h};
function render(fresh){const h=location.hash.slice(1),v=V[h]?h:'ana',ch=v!==cur;if(ch||fresh){SKY.off();if(typeof Map3!=='undefined')Map3.off()}cur=v;document.documentElement.classList.toggle('big',!!S.big&&/^sagird/.test(v));if(ch||fresh){$('app').innerHTML=V[v]();scrollTo({top:0,behavior:'instant'})}else fill($('app'),V[v]());AF[v]?.(ch||fresh)}
const nav=()=>{if($('dlg').open)$('dlg').close();if(document.startViewTransition&&!still&&!MINI&&document.visibilityState==='visible')document.startViewTransition(()=>render(1));else render(1)};
ACT.close=()=>$('dlg').close();ACT.go=e=>go(e.dataset.v);ACT.copy=e=>copy(e.closest('.g').querySelector('.msg')?.textContent||'');ACT.out=()=>{S.role=S.as=null;save();go('ana')};ACT.role2=e=>{S.role=e.dataset.v;S.as=null;save();go(S.role)};
ACT.scroll=e=>$(e.dataset.v)?.scrollIntoView({behavior:still?'auto':'smooth',block:e.dataset.b||'start'});
document.addEventListener('click',e=>{if(e.target===$('dlg'))return $('dlg').close();const b=e.target.closest('[data-act]');if(b&&!b.disabled)ACT[b.dataset.act]?.(b,e)});
document.addEventListener('submit',e=>{const f=e.target.closest('[data-form]');if(f){e.preventDefault();FORM[f.dataset.form]?.(f)}});
document.addEventListener('change',e=>{const f=e.target.closest('[data-ch]');if(f)CH[f.dataset.ch]?.(f)});
addEventListener('hashchange',nav);
if(MINI)addEventListener('message',e=>{if(e.source===parent&&typeof e.data?.v==='string'&&V[e.data.v])location.hash=e.data.v});
function boot(){const start=d=>{try{const o=d?.les?d:MINI?null:JSON.parse(localStorage.getItem(KEY)||'null');if(o)S={...structuredClone(S0),...o}}catch{}window.seed0?.();render(1)};const hot=MINI?null:window.claude?.hot;hot?.snapshot?.(()=>S);hot?.ready?hot.ready(start):start(hot?.data)}
