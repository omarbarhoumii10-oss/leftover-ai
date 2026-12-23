// Source of leftoverai-mockup.png. Holds the original vector illustrations (pot, ingredients, dish).
// Run `node docs/design/mockup-source.mjs` to write mockup.html next to this file.
import fs from 'fs';
const C={cream:'#FFF8EC',oat:'#F6E3C0',leaf:'#27803F',leafD:'#1B5F2D',sprout:'#BFE08A',tom:'#E8482F',tomD:'#B32C17',carrot:'#FF9B3D',yolk:'#FFCF5C',yolkD:'#D9A02B',ink:'#3A2230',soft:'#6E5560',mint:'#DDF1EB',white:'#FFFFFF'};
const HF="font-family: Poppins, sans-serif";
const eg=(cx,cy,rx,ry,f,x='')=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}" ${x}></ellipse>`;
const p=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}></path>`;
const ln=(d,s,w,x='')=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}></path>`;
const leafS=(r,s=1,c='#3E9A4B')=>`<g transform="translate(50 88) rotate(${r}) scale(${s})">${p('M0 0 C-26 -18 -26 -56 0 -76 C26 -56 26 -18 0 0Z',c)}${ln('M0 4 V-60 M0 -22 L-12 -34 M0 -22 L12 -34 M0 -40 L-9 -50 M0 -40 L9 -50','#8CCB6B',3)}</g>`;
// ingredient art, 100x100, sits on y=90
const I={
tomato:p('M50 26 C72 16 92 32 90 56 C88 78 70 90 50 90 C30 90 12 78 10 56 C8 32 28 16 50 26Z','#E8482F')+p('M90 56 C88 78 70 90 50 90 C36 90 23 84 16 73 C40 84 72 76 82 34 C88 40 91 47 90 56Z','#C93620')+eg(29,44,7,11,'#FF8F75','transform="rotate(28 29 44)"')+p('M50 30 C42 38 32 36 27 31 C35 29 40 26 44 24 C40 20 38 16 39 11 C45 13 49 17 51 21 C54 14 59 11 65 11 C64 17 61 21 57 24 C63 25 68 28 73 33 C64 37 56 36 50 30Z','#3E9A4B'),
eggs:p('M66 30 C80 30 92 52 92 67 C92 81 80 90 66 90 C52 90 42 81 42 67 C42 52 52 30 66 30Z','#E9B27C')+p('M36 22 C52 22 64 46 64 63 C64 80 52 90 36 90 C20 90 8 80 8 63 C8 46 20 22 36 22Z','#F8DDBB')+p('M64 63 C64 80 52 90 36 90 C24 90 15 85 11 76 C32 86 54 74 55 38 C60 46 64 55 64 63Z','#EFC898')+eg(26,46,6,11,'#FFF4E3','transform="rotate(22 26 46)"'),
cheese:p('M8 56 L70 22 C84 26 92 40 92 56Z','#FFE08A')+p('M8 56 H92 V84 Q92 90 86 90 H14 Q8 90 8 84Z','#FFC02E')+eg(30,74,9,8,'#E39E12')+eg(62,68,6,5.5,'#E39E12')+p('M92 72 A9 9 0 0 0 92 88Z','#E39E12')+eg(60,42,8,4,'#F2BC3A'),
rice:p('M14 52 C16 24 36 16 50 16 C66 16 84 24 86 52Z','#FBEBC8')+ln('M30 40l5-3 M44 28l5 3 M60 30l5-3 M70 42l-5-3 M50 42l5 2 M38 48l4-3 M58 50l5-2','#C9A96B',3.4)+p('M8 50 H92 C92 72 78 86 66 88 H34 C22 86 8 72 8 50Z','#3F8F9B')+p('M92 50 C92 72 78 86 66 88 H40 C66 82 78 68 80 50Z','#2F7480')+ln('M20 62 C22 68 26 73 30 76','#8CCAD0',4),
onion:p('M50 12 C53 30 90 34 90 62 C90 80 70 89 50 89 C30 89 10 80 10 62 C10 34 47 30 50 12Z','#B9548A')+p('M90 62 C90 80 70 89 50 89 C40 89 30 87 23 82 C60 86 78 66 66 34 C80 40 90 48 90 62Z','#973F6F')+ln('M44 32 C26 42 22 62 34 82 M51 34 C48 50 48 68 51 84','#DE8FB8',3)+ln('M44 90 l-3 5 M50 90 v6 M56 90 l3 5','#C9A27A',3),
chicken:ln('M62 62 L80 80','#F1D9B5',13)+`<circle cx="86" cy="78" r="8" fill="#F1D9B5"></circle><circle cx="78" cy="87" r="8" fill="#F1D9B5"></circle>`+p('M68 68 C58 78 30 72 18 54 C6 36 14 14 36 12 C60 10 82 44 68 68Z','#D67F3A')+p('M68 68 C58 78 30 72 18 54 C36 66 62 60 62 30 C72 44 75 58 68 68Z','#B8632A')+ln('M26 34 C28 27 33 23 39 23','#F3B27A',6),
pasta:`<g transform="translate(22 6) scale(.68) rotate(14 50 50)">${p('M8 22 Q44 38 50 42 Q56 38 92 22 Q84 50 92 78 Q56 60 50 58 Q44 60 8 78 Q16 50 8 22Z','#EDB23F')}${ln('M42 42 Q50 50 42 58 M58 42 Q50 50 58 58','#C98C1E',4)}</g><g transform="translate(4 32) scale(.8 .72) rotate(-10 50 50)">${p('M8 22 Q44 38 50 42 Q56 38 92 22 Q84 50 92 78 Q56 60 50 58 Q44 60 8 78 Q16 50 8 22Z','#FFD36E')}${ln('M42 42 Q50 50 42 58 M58 42 Q50 50 58 58 M20 36 L32 44 M20 64 L32 56 M80 36 L68 44 M80 64 L68 56','#DE9F2C',4)}</g>`,
spinach:leafS(-38,.86,'#2F8340')+leafS(38,.86,'#2F8340')+leafS(0,1.02,'#49A552'),
carrot:`<g transform="rotate(38 50 50)">${ln('M50 26 C44 16 40 10 36 4 M50 26 V0 M50 26 C56 16 60 10 65 5','#3E9A4B',7)}${p('M33 32 C33 22 67 22 67 32 C67 56 56 92 50 98 C44 92 33 56 33 32Z','#FF8B2B')}${p('M67 32 C67 56 56 92 50 98 C52 76 58 50 56 25 C63 26 67 28 67 32Z','#E06E12')}${ln('M36 44 H46 M54 58 H61 M42 70 H49','#C95C08',3)}</g>`,
mushroom:p('M38 52 H62 C61 66 64 76 67 84 Q68 90 60 90 H40 Q32 90 33 84 C36 76 39 66 38 52Z','#FBE9CF')+p('M54 52 H62 C61 66 64 76 67 84 Q68 90 60 90 H52 C57 78 56 64 54 52Z','#E8CDA4')+p('M8 54 C8 28 28 14 50 14 C72 14 92 28 92 54 Q92 62 82 62 H18 Q8 62 8 54Z','#B97A4B')+eg(34,34,9,6,'#E2AC7D','transform="rotate(-24 34 34)"')+eg(62,30,6,4,'#E2AC7D')+eg(74,46,6,5,'#E2AC7D')};
const ing=(n,s,st='')=>`<svg aria-hidden="true" viewBox="0 0 100 100" width="${s}" height="${s}" style="display: block; flex-shrink: 0; ${st}">${I[n]}</svg>`;
const at=(n,x,y,s=1,r=0)=>`<g transform="translate(${x} ${y}) scale(${s}) rotate(${r} 50 50)">${I[n]}</g>`;
// pot character, 560x430
const pot=(id,items,happy)=>`<clipPath id="${id}"><rect x="0" y="-200" width="560" height="350"></rect><ellipse cx="280" cy="150" rx="190" ry="34"></ellipse></clipPath>`+
 ln('M76 214 C22 208 22 270 82 268 M484 214 C538 208 538 270 478 268','#B92F1B',24)+
 eg(280,150,212,46,'#FF7A5E')+eg(280,150,190,34,'#7A2216')+
 `<g clip-path="url(#${id})">${items}</g>`+
 p('M68 150 A212 46 0 0 0 492 150 L478 344 Q470 412 392 412 H168 Q90 412 82 344Z',C.tom)+
 p('M492 150 L478 344 Q470 412 392 412 H240 C380 404 426 330 432 182 C468 174 492 162 492 150Z','#C93620')+
 ln('M68 152 A212 46 0 0 0 492 152','#FF7A5E',14)+ln('M112 224 L118 320','#FF9C85',12)+
 (happy?ln('M206 280 q18 -24 36 0 M318 280 q18 -24 36 0',C.ink,9):eg(224,270,13,18,C.ink)+eg(336,270,13,18,C.ink)+eg(229,263,4.5,6,'#fff')+eg(341,263,4.5,6,'#fff'))+
 eg(186,308,20,12,'#FF8F75')+eg(374,308,20,12,'#FF8F75')+
 p('M252 298 Q280 306 308 298 Q306 334 280 334 Q254 334 252 298Z',C.ink)+p('M264 324 Q280 314 296 324 Q290 334 280 334 Q270 334 264 324Z','#FF7A5E');
const steam=(x,y,h,d,c='#FFFFFF')=>`<path class="steam" style="animation-delay: ${d}s" d="M${x} ${y} c-26 -${h*.25} 26 -${h*.45} 0 -${h*.7} c-14 -${h*.14} -8 -${h*.24} 0 -${h*.3}" fill="none" stroke="${c}" stroke-width="16" stroke-linecap="round" opacity=".8"></path>`;
const spark=(x,y,s,f)=>p(`M${x} ${y-s} Q${x+s*.16} ${y-s*.16} ${x+s} ${y} Q${x+s*.16} ${y+s*.16} ${x} ${y+s} Q${x-s*.16} ${y+s*.16} ${x-s} ${y} Q${x-s*.16} ${y-s*.16} ${x} ${y-s}Z`,f);
// dish, top down, 400x400, built in 5 stages
let sd=7;const R=()=>(sd=(sd*16807)%2147483647)/2147483647;
const wedge=(x,y,r,s=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${p('M-30 0 A30 30 0 0 0 30 0 Q0 -10 -30 0Z','#D93C25')}${p('M-23 1 A23 22 0 0 0 23 1 Q0 -6 -23 1Z','#FF7A5E')}${eg(-9,8,3,5,'#FFD98C')}${eg(9,8,3,5,'#FFD98C')}</g>`;
const dish=(n,big)=>{sd=7;let o=`<circle cx="200" cy="200" r="194" fill="#FFFDF8"></circle><circle cx="200" cy="200" r="194" fill="none" stroke="#F0DDBB" stroke-width="6"></circle><circle cx="200" cy="200" r="150" fill="#F8EAD0"></circle>`;
 if(n>=3){o+=p('M200 66 C262 58 326 108 334 176 C344 250 300 326 222 334 C140 344 70 288 66 208 C62 128 124 72 200 66Z','#F2A24A')+p('M200 82 C254 74 308 118 316 180 C324 244 284 308 218 316 C146 324 88 276 84 208 C80 142 134 88 200 82Z','#FBBE68');
  for(let i=0;i<(big?170:34);i++){const a=R()*6.28,r=Math.sqrt(R())*122,x=(200+Math.cos(a)*r).toFixed(0),y=(200+Math.sin(a)*r).toFixed(0);o+=eg(x,y,big?8:11,big?3.4:5,i%4?'#FFF0CC':'#F08F35',`transform="rotate(${(R()*180).toFixed(0)} ${x} ${y})"`)}}
 o+=ln('M112 150 q22 -30 50 -16 M270 116 q28 12 26 42 M122 268 q8 30 42 30 M250 290 q34 -4 42 -36 M196 96 q18 -8 32 4','#C9649A',9);
 if(n>=2)o+=wedge(116,206,70)+wedge(160,116,160)+wedge(286,214,-60)+wedge(196,298,8)+wedge(246,106,200,.9);
 if(n>=4)for(const [x,y,r,s] of [[92,170,-40,.62],[300,170,40,.66],[250,322,150,.6],[140,310,210,.6],[214,92,10,.5]])o+=`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${p('M0 36 C-26 18 -26 -20 0 -40 C26 -20 26 18 0 36Z','#2F8340')}${ln('M0 34 V-26','#8CCB6B',4)}</g>`;
 if(n>=5)o+=p('M196 128 C232 118 262 146 268 176 C282 206 262 246 230 252 C204 272 160 262 146 236 C120 218 128 178 148 164 C156 142 174 132 196 128Z','#E9D9BC','transform="translate(4 7)"')+p('M196 128 C232 118 262 146 268 176 C282 206 262 246 230 252 C204 272 160 262 146 236 C120 218 128 178 148 164 C156 142 174 132 196 128Z','#FFFFFF')+`${[[182,176],[230,212]].map(([x,y])=>`<circle cx="${x}" cy="${y+3}" r="28" fill="#FFB21F"></circle><circle cx="${x}" cy="${y}" r="26" fill="#FFC73D"></circle><ellipse cx="${x-9}" cy="${y-10}" rx="8" ry="5" fill="#FFF0B8" transform="rotate(-30 ${x-9} ${y-10})"></ellipse>`).join("")}`;
 return o};
const mark=(s=44)=>`<svg aria-hidden="true" viewBox="0 0 48 48" width="${s}" height="${s}" style="display: block">${ln('M8 27 C1 26 1 35 9 34 M40 27 C47 26 47 35 39 34','#B92F1B',4)}${p('M7 20 H41 L39 37 Q38 44 31 44 H17 Q10 44 9 37Z',C.tom)}<rect x="4" y="17" width="40" height="7" rx="3.5" fill="#FF7A5E"></rect>${p('M24 16 C14 14 12 6 14 2 C22 2 26 8 24 16Z','#3E9A4B')}${p('M25 16 C26 9 31 6 36 7 C36 13 31 17 25 16Z','#7DBB55')}${eg(18,31,2,2.8,C.ink)}${eg(30,31,2,2.8,C.ink)}${ln('M21 36 q3 3 6 0',C.ink,2)}</svg>`;
const logo=(col=C.ink,ai=C.leaf)=>`<div style="display: flex; align-items: center; gap: 12px">${mark()}<span style="${HF}; font-weight: 700; font-size: 27px; letter-spacing: -0.02em; color: ${col}">Leftover<span style="color: ${ai}">AI</span></span></div>`;
const btn=(t,o={})=>{const{bg=C.leaf,ed=C.leafD,fg='#FFFFFF',h=64,fs=20,px=32,x='',icon=''}=o;return `<button type="button" style="${HF}; font-weight: 600; font-size: ${fs}px; line-height: 1; color: ${fg}; background: ${bg}; border: 0; border-radius: ${Math.min(h*.36,36)}px; height: ${h}px; padding: 0 ${px}px; display: inline-flex; align-items: center; justify-content: center; gap: 12px; white-space: nowrap; box-shadow: 0 ${h>90?9:6}px 0 ${ed}; cursor: pointer; ${x}">${icon}${t}</button>`};
const check=(s,c='#fff',w=4)=>`<svg aria-hidden="true" viewBox="0 0 24 24" width="${s}" height="${s}">${ln('M5 13l5 5 9-11',c,w)}</svg>`;
const steps=(n,fg,on,onfg,dim)=>`<ol style="list-style: none; margin: 0; padding: 6px; display: flex; gap: 4px; background: ${dim}; border-radius: 24px">${['Fridge','Pot','Dish'].map((t,i)=>`<li style="display: flex; align-items: center; gap: 8px; height: 40px; padding: 0 20px; border-radius: 18px; ${HF}; font-weight: 600; font-size: 16px; ${i===n?`background: ${on}; color: ${onfg}`:`color: ${fg}`}">${i<n?check(18,fg,3.4):''}${t}</li>`).join('')}</ol>`;
const bar=(l,m,r)=>`<header style="height: 96px; padding: 0 64px; display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; position: relative">${l}${m}<div style="justify-self: end">${r}</div></header>`;
const cap=(t,d)=>`<div style="display: flex; align-items: baseline; gap: 16px; padding: 0 8px 20px"><h2 style="margin: 0; ${HF}; font-weight: 700; font-size: 26px; color: ${C.ink}">${t}</h2><p style="margin: 0; font-size: 18px; color: ${C.soft}">${d}</p></div>`;
const screen=(t,d,bg,inner)=>`<section>${cap(t,d)}<div style="position: relative; width: 1600px; height: 900px; border-radius: 40px; overflow: hidden; background: ${bg}; box-shadow: 0 30px 60px -24px rgba(94,52,20,.35)">${inner}</div></section>`;
const H=(t,s,c=C.ink,x='',tag='h3')=>`<${tag} style="margin: 0; ${HF}; font-weight: 700; font-size: ${s}px; line-height: 1.08; letter-spacing: -0.03em; color: ${c}; ${x}">${t}</${tag}>`;
const P=(t,s=20,c=C.soft,x='')=>`<p style="margin: 0; font-size: ${s}px; line-height: 1.5; color: ${c}; ${x}">${t}</p>`;

/* 1 HOME */
const jar=(x,y,c,l)=>`<rect x="${x}" y="${y}" width="44" height="60" rx="10" fill="${c}"></rect><rect x="${x+4}" y="${y-12}" width="36" height="14" rx="5" fill="${l}"></rect><rect x="${x+7}" y="${y+18}" width="30" height="24" rx="4" fill="#FFF8EC"></rect>`;
const fridge=`<svg role="img" aria-label="An open fridge full of leftovers, with a smiling red cooking pot beside it" viewBox="0 0 800 800" width="800" height="800" style="position: absolute; right: 40px; top: 64px">
${eg(420,764,370,26,'#E5C48D')}
<rect x="210" y="742" width="44" height="24" rx="8" fill="#3F7F78"></rect><rect x="480" y="742" width="44" height="24" rx="8" fill="#3F7F78"></rect>
<rect x="180" y="20" width="380" height="732" rx="44" fill="#6DB8AC"></rect><rect x="206" y="46" width="328" height="680" rx="26" fill="#F2FBF8"></rect><rect x="206" y="46" width="328" height="60" rx="26" fill="#FFFFFF"></rect>
<rect x="320" y="58" width="100" height="12" rx="6" fill="#FFE9A8"></rect>
${at('eggs',222,96,1)}${at('cheese',324,92,1.04)}${at('mushroom',436,104,.92)}<rect x="206" y="186" width="328" height="12" fill="#B5DDD5"></rect>
${at('rice',220,240,1.14)}${at('onion',340,266,.88)}${at('tomato',432,262,.94)}<rect x="206" y="344" width="328" height="12" fill="#B5DDD5"></rect>
${at('chicken',222,408,1.06,-8)}${at('pasta',328,410,1.02)}${at('tomato',440,434,.76)}<rect x="206" y="500" width="328" height="12" fill="#B5DDD5"></rect>
${at('spinach',226,530,1.1)}${at('spinach',290,544,1)}${at('carrot',382,536,1)}${at('carrot',432,540,.96,-24)}
<rect x="222" y="600" width="146" height="112" rx="18" fill="#C4E8DF"></rect><rect x="376" y="600" width="146" height="112" rx="18" fill="#C4E8DF"></rect><rect x="268" y="622" width="54" height="12" rx="6" fill="#6DB8AC"></rect><rect x="422" y="622" width="54" height="12" rx="6" fill="#6DB8AC"></rect>
${p('M556 40 L748 6 Q776 4 776 32 V752 Q776 780 748 776 L556 738Z','#4F9C90')}${p('M556 40 L728 10 Q752 8 752 34 V748 Q752 772 728 770 L556 738Z','#8CCDC2')}${p('M574 66 L716 44 Q732 42 732 60 V726 Q732 742 716 740 L574 716Z','#F2FBF8')}
${jar(594,166,'#E8482F','#3A2230')}${jar(650,160,'#FFC02E','#B92F1B')}${p('M574 200 L732 194 V244 L574 244Z','#B5DDD5')}
${p('M598 372 V338 Q606 330 606 312 H624 Q624 330 632 338 V420 H598Z','#7DBB55')}<rect x="603" y="300" width="24" height="14" rx="4" fill="#27803F"></rect>${p('M650 348 L668 322 H704 L716 348 V430 H650Z','#D5E9F3')}${p('M650 372 H716 V404 H650Z','#6FB3D2')}${p('M574 400 L732 400 V452 L574 446Z','#B5DDD5')}
${jar(604,560,'#B9548A','#3A2230')}${jar(662,562,'#49A552','#FFCF5C')}${p('M574 596 L732 602 V656 L574 644Z','#B5DDD5')}
<g transform="translate(48 512) scale(.62)">${steam(70,40,120,0,'#F3DDB4')}${steam(160,10,130,.6,'#F3DDB4')}${pot('pc1',at('mushroom',250,42,1.25,6)+at('spinach',92,60,1.25,-14)+at('carrot',180,58,1.3,8)+at('onion',345,66,1.2,10))}</g></svg>`;
const feat=(ic,t,d)=>`<li style="display: flex; gap: 16px; align-items: center">${ic}<div><strong style="${HF}; font-weight: 600; font-size: 18px; white-space: nowrap; color: ${C.ink}">${t}</strong>${P(d,16,C.soft,'white-space: nowrap')}</div></li>`;
const zero=`<svg aria-hidden="true" viewBox="0 0 100 100" width="56" height="56" style="flex-shrink: 0">${p('M22 34 H78 L72 84 Q71 92 63 92 H37 Q29 92 28 84Z','#6DB8AC')}<rect x="16" y="22" width="68" height="14" rx="7" fill="#3F7F78"></rect><rect x="40" y="12" width="20" height="14" rx="6" fill="#3F7F78"></rect>${p('M50 78 C34 70 34 54 48 46 C64 50 66 68 50 78Z','#F2FBF8')}${ln('M50 76 V60','#3F7F78',3)}</svg>`;
const book=`<svg aria-hidden="true" viewBox="0 0 100 100" width="56" height="56" style="flex-shrink: 0"><rect x="16" y="14" width="66" height="76" rx="10" fill="#B9548A"></rect><rect x="16" y="14" width="14" height="76" rx="7" fill="#973F6F"></rect>${spark(56,50,22,C.yolk)}${spark(72,28,8,'#FFF8EC')}</svg>`;
const s1=screen('Home','One promise, one button.',C.cream,`
<div style="position: absolute; left: 0; right: 0; bottom: 0; height: 196px; background: ${C.oat}"></div>${fridge}
${bar(logo(),'',"").replace('<div style="justify-self: end"></div>','')}
<div style="position: absolute; left: 64px; top: 172px; width: 760px; display: flex; flex-direction: column; align-items: flex-start; gap: 28px">
${H('Turn your leftovers into dinner.<br><span style="color: '+C.leaf+'">Waste nothing.</span>',76,C.ink,'','h1')}
${P('Pick what’s in your fridge, drop it in the pot, and get a recipe that uses it up.',22,C.soft,'max-width: 560px')}
${btn('Open my fridge',{h:80,fs:25,px:44,x:'margin-top: 8px'})}</div>
<ul style="list-style: none; position: absolute; left: 64px; bottom: 52px; width: 790px; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, auto); justify-content: start; gap: 26px">
${feat(ing('rice',56),'Use what you have','No shopping trip')}${feat(zero,'Zero waste','Oldest food goes first')}${feat(book,'AI recipes','For odd fridges')}</ul>`);

/* 2 FRIDGE */
const G=[['tomato','Tomatoes','2 left','Use today',1],['eggs','Eggs','2 left','3 days',1],['cheese','Cheese','Half a block','1 week',0],['rice','Cooked rice','1 bowl','Use today',1],['onion','Onion','1 left','5 days',1],['chicken','Chicken','1 drumstick','Tomorrow',0],['pasta','Pasta','Half a bag','Months',0],['spinach','Spinach','1 handful','Use today',1],['carrot','Carrots','3 left','1 week',0],['mushroom','Mushrooms','4 left','Tomorrow',0]];
const tag=(t)=>{const u=t==='Use today',m=t==='Tomorrow';return `<span style="font-size: 14px; font-weight: 600; line-height: 1; padding: 7px 10px; border-radius: 10px; background: ${u?'#FFE1DA':m?'#FFEBC2':'#E6F3E4'}; color: ${u?'#A32512':m?'#7A4B00':'#1F6732'}">${t}</span>`};
const card=([k,n,q,d,s],w='')=>`<button type="button" aria-pressed="${!!s}" style="position: relative; ${w} height: 264px; border: 0; border-radius: 28px; background: #FFFFFF; padding: 26px 12px 20px; display: flex; flex-direction: column; align-items: center; gap: 4px; font-family: Inter, sans-serif; cursor: pointer; ${s?`box-shadow: 0 0 0 4px ${C.leaf}, 0 16px 24px -10px rgba(27,95,45,.45); transform: translateY(-8px)`:'box-shadow: 0 8px 18px -8px rgba(40,90,82,.3)'}">${s?`<span style="position: absolute; top: -12px; right: -10px; width: 40px; height: 40px; border-radius: 20px; background: ${C.leaf}; display: flex; align-items: center; justify-content: center; border: 4px solid #FFFFFF; box-sizing: border-box">${check(20)}</span>`:''}${ing(k,104)}<strong style="${HF}; font-weight: 600; font-size: 19px; color: ${C.ink}; margin-top: 8px">${n}</strong><span style="font-size: 15px; color: ${C.soft}; margin-bottom: 8px">${q}</span>${tag(d)}</button>`;
const shelf=a=>`<div><div style="display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 24px; padding: 0 20px 6px">${a.map(x=>card(x)).join('')}</div><div style="height: 16px; border-radius: 8px; background: #A9D8CE; box-shadow: 0 10px 14px -6px rgba(40,90,82,.25)"></div></div>`;
const sel=G.filter(x=>x[4]);
const basket=`<svg role="img" aria-label="A basket holding tomatoes, eggs, rice, onion and spinach" viewBox="0 0 340 250" width="340" height="250" style="display: block; margin: 0 auto">${ln('M52 140 C52 -24 288 -24 288 140','#B8743A',14)}${at('spinach',38,46,1.05,-16)}${at('rice',110,34,1.1)}${at('onion',208,42,1.05,12)}${at('tomato',66,82,.95)}${at('eggs',168,80,1)}
${p('M28 140 H312 L290 226 Q286 242 270 242 H70 Q54 242 50 226Z','#D9964F')}${ln('M42 172 H298 M50 204 H290','#B8743A',7)}${ln('M84 146 L94 238 M127 146 L132 238 M170 146 V238 M213 146 L208 238 M256 146 L246 238','#EDB673',7)}<rect x="16" y="126" width="308" height="26" rx="13" fill="#B8743A"></rect></svg>`;
const s2=screen('The fridge','Tap what you’ve got. It hops into the basket.',C.mint,`${bar(logo(),steps(0,'#2F5F58','#FFFFFF',C.ink,'#C4E4DC'),'')}
<div style="position: absolute; left: 64px; top: 112px; width: 1060px; display: flex; flex-direction: column; gap: 40px">
<div style="display: flex; align-items: center; justify-content: space-between; gap: 32px; padding: 0 20px">${H('What needs eating?',46,C.ink,'white-space: nowrap')}
<div style="display: flex; align-items: center; gap: 12px; width: 440px; height: 64px; box-sizing: border-box; padding: 0 8px 0 20px; background: #FFFFFF; border-radius: 23px; box-shadow: 0 8px 18px -8px rgba(40,90,82,.3)"><svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" style="flex-shrink: 0">${ln('M16 16l5 5 M18 10.5a7.5 7.5 0 1 1 -15 0a7.5 7.5 0 0 1 15 0',C.soft,2.6)}</svg><input type="text" aria-label="Add another ingredient" placeholder="Add something else, like half a lemon" style="flex: 1; min-width: 0; border: 0; background: transparent; font-family: Inter, sans-serif; font-size: 17px; color: ${C.ink}"><button type="button" aria-label="Add ingredient" style="width: 48px; height: 48px; border: 0; border-radius: 17px; background: ${C.sprout}; display: flex; align-items: center; justify-content: center; cursor: pointer"><svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24">${ln('M12 5v14 M5 12h14',C.leafD,3)}</svg></button></div></div>
${shelf(G.slice(0,5))}${shelf(G.slice(5))}</div>
<aside style="position: absolute; right: 64px; top: 112px; width: 372px; height: 724px; box-sizing: border-box; padding: 28px 28px 34px; border-radius: 36px; background: ${C.cream}; box-shadow: 0 20px 36px -16px rgba(40,90,82,.35); display: flex; flex-direction: column">
${basket}${H('5 in your basket',27,C.ink,'margin-top: 20px')}
<ul style="list-style: none; margin: 16px 0 0; padding: 0; display: flex; flex-wrap: wrap; gap: 10px">${sel.map(x=>`<li><button type="button" aria-label="Remove ${x[1]}" style="height: 46px; padding: 0 14px 0 8px; display: flex; align-items: center; gap: 7px; border: 0; border-radius: 17px; background: ${C.oat}; font-family: Inter, sans-serif; font-size: 16px; font-weight: 600; color: ${C.ink}; cursor: pointer">${ing(x[0],30)}${x[1]}<svg aria-hidden="true" viewBox="0 0 24 24" width="15" height="15">${ln('M5 5l14 14 M19 5L5 19',C.soft,3.4)}</svg></button></li>`).join('')}</ul>
${btn('Take it to the pot',{h:72,fs:21,x:'width: 100%; margin-top: auto'})}</aside>`);

/* 3 POT */
const slot=(k,n,st)=>`<li style="width: 124px; display: flex; flex-direction: column; align-items: center; gap: 8px"><div style="position: relative; width: 112px; height: 104px; border-radius: 26px; display: flex; align-items: center; justify-content: center; box-sizing: border-box; ${st?`background: #FFFFFF`:`border: 4px dashed #A8671A`}">${st?ing(k,74)+`<span style="position: absolute; right: -8px; top: -8px; width: 32px; height: 32px; border-radius: 16px; background: ${C.leaf}; display: flex; align-items: center; justify-content: center">${check(17)}</span>`:''}</div><span style="font-size: 16px; font-weight: 600; color: ${C.ink}">${n}</span></li>`;
const hand=`<svg aria-hidden="true" viewBox="0 0 64 72" width="78" height="88" style="position: absolute; left: 1090px; top: 268px">${`<path d="M20 34 V12 Q20 5 26 5 Q32 5 32 12 V28 Q34 24 39 26 Q42 27 42 31 Q45 28 49 30 Q52 32 51 36 Q56 34 58 39 V50 Q58 67 42 67 H34 Q26 67 21 59 L9 42 Q6 36 11 34 Q15 32 20 38Z" fill="#FFFFFF" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"></path>`}</svg>`;
const s3=screen('The pot','Drag, drop, cook. This is the game part.',C.yolk,`
<div style="position: absolute; left: 0; right: 0; bottom: 0; height: 262px; background: #F5AE4C"></div><div style="position: absolute; left: 0; right: 0; bottom: 246px; height: 16px; background: #FFE3A0"></div>
${bar(logo(C.ink,C.leafD),steps(1,'#5C3A10','#FFFFFF',C.ink,'#F5BC48'),'')}
<div style="position: absolute; left: 64px; top: 168px; width: 390px; display: flex; flex-direction: column; gap: 20px">${H('One more and it’s dinner',56)}${P('Four in the pot. Drop the tomatoes in to finish it off.',21,'#54343F')}</div>
<svg role="img" aria-label="The cooking pot, steaming, with rice, eggs, onion and spinach inside" viewBox="0 0 700 640" width="700" height="640" style="position: absolute; left: 450px; top: 82px">
${eg(350,588,270,34,'#4A2F3D')}${eg(350,580,270,34,'#6E5560')}${eg(350,578,214,22,'#FF7A3D')}
<g transform="translate(56 158)">${steam(170,16,120,0)}${steam(260,-6,120,.6)}${steam(345,16,120,1.1)}${pot('pc2',at('spinach',74,28,1.35,-14)+at('spinach',360,52,1.1,24)+at('rice',160,34,1.45)+at('onion',290,50,1.25,8)+at('eggs',236,82,1.05,-6))}</g>
${ln('M614 630 C690 520 690 330 600 250','#A8671A',6,'stroke-dasharray="2 18"')}
${spark(480,120,20,'#FFFFFF')}${spark(668,160,15,'#FFFFFF')}${spark(120,190,17,'#FFFFFF')}${spark(500,190,10,C.tom)}</svg>
<div style="position: absolute; left: 962px; top: 178px; transform: rotate(-14deg); filter: drop-shadow(0 22px 14px rgba(122,60,10,.35))">${ing('tomato',164)}</div>${hand}
<ul style="list-style: none; position: absolute; left: 460px; bottom: 22px; margin: 0; padding: 0; display: flex; gap: 14px">${slot('rice','Rice',1)}${slot('eggs','Eggs',1)}${slot('onion','Onion',1)}${slot('spinach','Spinach',1)}${slot('tomato','Tomatoes',0)}</ul>
<div style="position: absolute; right: 64px; top: 168px; width: 344px; box-sizing: border-box; padding: 24px; border-radius: 32px; background: ${C.cream}; box-shadow: 0 20px 32px -16px rgba(122,60,10,.4); display: flex; flex-direction: column; gap: 14px">
<div style="display: flex; align-items: center; gap: 16px"><svg aria-hidden="true" viewBox="0 0 400 400" width="92" height="92" style="flex-shrink: 0">${dish(5)}</svg><div>${P('Smells like',16)}${H('Sunny tomato fried rice',21,C.ink,'letter-spacing: -0.01em; line-height: 1.25','h4')}</div></div>
<div style="display: flex; gap: 6px" role="img" aria-label="4 of 5 ingredients added">${[1,1,1,1,0].map(x=>`<span style="flex: 1; height: 14px; border-radius: 7px; background: ${x?C.leaf:C.oat}"></span>`).join('')}</div>
${P('From our recipe book. If nothing matches, AI writes you a new one.',16)}</div>
<div style="position: absolute; right: 64px; bottom: 74px">${btn('Cook it!',{h:124,fs:42,px:0,x:'width: 344px'})}</div>`);

/* 4 DISH */
const ST=[['Soften the onion in a little oil','4 min'],['Add tomatoes and let them burst','5 min'],['Toss in the cold rice until it crisps','4 min'],['Fold the spinach through','1 min'],['Fry the eggs and lay them on top','3 min']];
let conf='';sd=41;const cc=[C.yolk,C.carrot,'#FF7A5E',C.sprout,'#FFFFFF'];for(let i=0;i<44;i++){const x=(22+R()*770).toFixed(0),y=(12+R()*480).toFixed(0),r=(R()*180).toFixed(0);if(Math.hypot(x-400,y-262)<250)continue;conf+=i%3?`<rect x="${x}" y="${y}" width="18" height="9" rx="3" fill="${cc[i%5]}" transform="rotate(${r} ${x} ${y})"></rect>`:`<circle cx="${x}" cy="${y}" r="6" fill="${cc[i%5]}"></circle>`}
const scal=Array.from({length:16},(_,i)=>{const a=i*Math.PI/8;return `<circle cx="${(90+Math.cos(a)*70).toFixed(1)}" cy="${(90+Math.sin(a)*70).toFixed(1)}" r="17" fill="${C.yolk}"></circle>`}).join('')+`<circle cx="90" cy="90" r="74" fill="${C.yolk}"></circle>`;
const badge=(s=180)=>`<div style="position: relative; width: ${s}px; height: ${s}px; display: flex; flex-direction: column; align-items: center; justify-content: center"><svg aria-hidden="true" viewBox="0 0 180 180" width="${s}" height="${s}" style="position: absolute; inset: 0">${scal}</svg><strong style="position: relative; ${HF}; font-weight: 700; font-size: ${s*.21}px; line-height: 1.1; letter-spacing: -0.03em; color: ${C.ink}">780 g</strong><span style="position: relative; font-weight: 600; font-size: ${Math.max(14,s*.09)}px; color: ${C.ink}">waste saved</span></div>`;
const s4=screen('The dish','The reveal: a recipe, and a small victory.',C.leaf,`${bar(logo('#FFFFFF',C.yolk),steps(2,'#FFFFFF','#FFFFFF',C.ink,C.leafD),'')}
<svg aria-hidden="true" viewBox="0 0 820 520" width="820" height="520" style="position: absolute; left: 34px; top: 196px">${conf}</svg>
<div style="position: absolute; left: 64px; top: 112px; width: 780px">${H('Sunny tomato fried rice',60,'#FFFFFF','white-space: nowrap')}</div>
<svg role="img" aria-label="A plate of golden tomato fried rice with spinach and a fried egg on top" viewBox="0 0 400 400" width="484" height="484" style="position: absolute; left: 192px; top: 206px; filter: drop-shadow(0 26px 22px rgba(8,45,18,.45))">${dish(5,1)}</svg>
<div style="position: absolute; left: 596px; top: 214px; transform: rotate(9deg)">${badge(184)}</div>
<div style="position: absolute; left: 64px; top: 724px; width: 760px; display: flex; align-items: center; justify-content: space-between; gap: 28px"><p style="margin: 0; ${HF}; font-weight: 600; font-size: 25px; line-height: 1.32; color: #FFFFFF; width: 372px">You just saved these ingredients from the bin!</p><div style="display: flex; gap: 6px; padding: 14px 18px; border-radius: 28px; background: ${C.cream}">${sel.map(x=>ing(x[0],58)).join('')}</div></div>
<div style="position: absolute; right: 64px; top: 112px; width: 616px; height: 724px; box-sizing: border-box; border-radius: 36px; background: ${C.cream}; padding: 32px 32px 38px; display: flex; flex-direction: column; box-shadow: 0 24px 40px -18px rgba(8,45,18,.5)">
<div style="display: flex; justify-content: space-between; align-items: center">${H('Ready in 17 minutes',30)}<button type="button" style="height: 48px; padding: 0 18px 0 14px; border: 0; border-radius: 17px; background: ${C.oat}; display: flex; align-items: center; gap: 8px; ${HF}; font-weight: 600; font-size: 16px; color: ${C.ink}; cursor: pointer"><svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20">${p('M7 4.5 Q7 3 8.4 3.8 L19.5 10.8 Q21 12 19.5 13.2 L8.4 20.2 Q7 21 7 19.5Z',C.ink)}</svg>Replay</button></div>
<ol style="list-style: none; margin: 18px 0 0; padding: 0; display: flex; flex-direction: column">${ST.map(([t,m],i)=>`<li style="height: 98px; display: flex; align-items: center; gap: 20px; ${i?'border-top: 2px solid #F3E3C6':''}"><svg aria-hidden="true" viewBox="0 0 400 400" width="82" height="82" style="flex-shrink: 0">${dish(i+1)}</svg><span style="flex: 1; min-width: 0; font-size: 19px; font-weight: 500; line-height: 1.35; color: ${C.ink}">${i+1}. ${t}</span><span style="${HF}; font-weight: 600; font-size: 18px; color: ${C.leafD}; white-space: nowrap">${m}</span></li>`).join('')}</ol>
<div style="margin-top: auto; display: flex; gap: 16px">${btn('Start cooking',{h:72,fs:21,x:'flex: 1'})}${btn('Save recipe',{h:72,fs:21,bg:'#FFFFFF',fg:C.ink,ed:'#E5CFA6'})}</div></div>`);

/* 5 SYSTEM */
const PAL=[['Cream','#FFF8EC'],['Oat','#F6E3C0'],['Yolk','#FFCF5C'],['Carrot','#FF9B3D'],['Tomato','#E8482F'],['Sprout','#BFE08A'],['Leaf','#27803F'],['Fridge mint','#DDF1EB'],['Plum grey','#6E5560'],['Aubergine','#3A2230']];
const sub=t=>`<h3 style="margin: 0 0 20px; ${HF}; font-weight: 600; font-size: 20px; color: ${C.ink}">${t}</h3>`;
const s5=`<section>${cap('Design system','The pieces every screen is made of.')}<div style="width: 1600px; box-sizing: border-box; padding: 52px 56px 56px; border-radius: 40px; background: ${C.cream}; box-shadow: 0 30px 60px -24px rgba(94,52,20,.35)">
<div style="display: grid; grid-template-columns: repeat(10, minmax(0, 1fr)); gap: 14px">${PAL.map(([n,h])=>`<div><div style="height: 112px; border-radius: 24px; background: ${h}; ${h==='#FFF8EC'?'box-shadow: inset 0 0 0 2px #F0DDBB':''}"></div><div style="${HF}; font-weight: 600; font-size: 16px; color: ${C.ink}; margin-top: 12px">${n}</div><div style="font-size: 15px; color: ${C.soft}; margin-top: 2px">${h}</div></div>`).join('')}</div>
<div style="display: grid; grid-template-columns: 400px 464px 1fr; gap: 56px; margin-top: 48px">
<div>${sub('Typography')}<div style="${HF}; font-weight: 700; font-size: 60px; line-height: 1.05; letter-spacing: -0.03em; color: ${C.ink}">Poppins</div>${P('Bold 76, 56, 46 for headings.<br>SemiBold 25 to 16 for buttons and labels.',16,C.soft,'margin-top: 8px')}<div style="font-size: 32px; font-weight: 500; color: ${C.ink}; margin-top: 20px">Inter</div>${P('Regular 22 to 16 for everything you read while your hands are messy.',16,C.soft,'margin-top: 4px')}</div>
<div>${sub('Buttons')}<div style="display: flex; flex-wrap: wrap; gap: 24px 16px; align-items: center">${btn('Primary',{x:'width: 144px',px:0})}${btn('Pressed',{x:`width: 144px; transform: translateY(4px); box-shadow: 0 2px 0 ${C.leafD}`,px:0})}${btn('Disabled',{x:'width: 144px; cursor: default',px:0,bg:'#EADFCB',ed:'#D8C9AC',fg:C.soft})}${btn('Secondary',{x:'width: 160px; border: 2px solid #F0DDBB',px:0,bg:'#FFFFFF',ed:'#E5CFA6',fg:C.ink})}<button type="button" style="height: 48px; padding: 0 20px; border: 0; border-radius: 17px; background: ${C.oat}; ${HF}; font-weight: 600; font-size: 16px; color: ${C.ink}">Quiet</button></div>${P('Buttons have a thick edge and sink 4 px when pressed.',16,C.soft,'margin-top: 28px')}</div>
<div>${sub('Cards')}<div style="display: flex; gap: 22px; align-items: flex-start">${card(G[2],'width: 160px;')}${card(G[0],'width: 160px;').replace('translateY(-8px)','none')}<div style="flex-shrink: 0; margin: 48px 0 0 -4px">${badge(136)}</div></div></div>
</div></div></section>`;
const Ht=+process.argv[2]||4985;
const html=`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>LeftoverAI, all screens</title>
</head>
<body>
<x-dc>
<helmet>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&amp;family=Poppins:wght@600;700&amp;display=swap">
<style>
body{margin:0}
a{color:#27803F}a:hover{color:#1B5F2D}
button:focus-visible,input:focus-visible{outline:4px solid #3A2230;outline-offset:3px}
input::placeholder{color:#6E5560;opacity:1}
.steam{animation:steam 3.2s ease-in-out infinite}
@keyframes steam{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}
@media (prefers-reduced-motion:reduce){.steam{animation:none}}
</style>
</helmet>
<main style="width: 1760px; height: ${Ht}px; box-sizing: border-box; padding: 72px 80px 88px; background: #FBEBCF; font-family: Inter, sans-serif; color: ${C.ink}; display: flex; flex-direction: column; gap: 72px">
${[s1,s2,s3,s4,s5].join('\n')}
</main>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":1760,"height":${Ht}}}'>
class Component extends DCLogic {
renderVals() { return {}; }
}
</script>
</body>
</html>`;
fs.writeFileSync(new URL('./mockup.html', import.meta.url), html);
