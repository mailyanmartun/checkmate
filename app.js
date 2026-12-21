const glyph={w:{k:'♔',q:'♕',r:'♖',b:'♗',n:'♘',p:'♙'},b:{k:'♚',q:'♛',r:'♜',b:'♝',n:'♞',p:'♟'}};
const players=[["Courtois", "COURTOIS", 1], ["Lunin", "LUNIN", 13], ["Asencio", "ASENCIO", 2], ["Militão", "MILITAO", 3], ["Huijsen", "HUIJSEN", 4], ["Trent", "TRENT", 12], ["Konaté", "KONATE", 16], ["Cucurella", "CUCURELLA", 17], ["Carreras", "CARRERAS", 18], ["Rüdiger", "RUDIGER", 22], ["F. Mendy", "MENDY", 23], ["Dumfries", "DUMFRIES", 24], ["Bellingham", "BELLINGHAM", 5], ["Camavinga", "CAMAVINGA", 6], ["Valverde", "VALVERDE", 8], ["Tchouaméni", "TCHOUAMENI", 14], ["Güler", "GULER", 15], ["Bernardo", "BERNARDO", 20], ["Thiago", "THIAGO", 27], ["Brahim", "BRAHIM", 21], ["Vini Jr.", "VINI", 7], ["Endrick", "ENDRICK", 9], ["Mbappé", "MBAPPE", 10], ["Rodrygo", "RODRYGO", 11], ["C. Espí", "ESPI", 19], ["Diomande", "DIOMANDE", 25]];
const barcaStart=players.length;
players.push(...[["Joan García", "https://www.fcbarcelona.com/photo-resources/2026/07/21/76e07caa-8cb7-47bb-8110-f83e5046b65e/01-Joan_Garcia-BLUE.jpg?width=470&height=470", 1], ["Cancelo", "https://www.fcbarcelona.com/photo-resources/2026/11/16/c8ad7067-9d63-43b7-8657-76a33a5cfc3e/2610_FUT_MASC_Web_Fitxes_Jugadors_Banner_16_9_01_Cancelo_B.png?width=470&height=470", 2], ["Balde", "https://www.fcbarcelona.com/photo-resources/2026/07/21/f8b0225c-2508-431c-baca-b66b97ec6e8e/03-Balde-BLUE.jpg?width=470&height=470", 3], ["Cubarsí", "https://www.fcbarcelona.com/photo-resources/2026/11/16/3fd54cdd-21db-4281-9e21-3eeeb31e4046/2610_FUT_MASC_Web_Fitxes_Jugadors_Banner_16_9_01_Cubars-_B.png?width=470&height=470", 5], ["Gavi", "https://www.fcbarcelona.com/photo-resources/2026/07/21/1691acd3-0765-4dfc-9296-a3320c24240a/06-Gavi-BLUE.jpg?width=470&height=470", 6], ["Fermín", "https://www.fcbarcelona.com/photo-resources/2026/11/16/5be41eac-52db-49a3-8870-fc45fdf89d49/2610_FUT_MASC_Web_Fitxes_Jugadors_Banner_16_9_01_Fermin_B.png?width=470&height=470", 7], ["Pedri", "https://www.fcbarcelona.com/photo-resources/2026/11/16/182e1d8a-7642-465c-89d1-62e63c8938ae/2610_FUT_MASC_Web_Fitxes_Jugadors_Banner_16_9_01_Pedri_A-1-.png?width=470&height=470", 8], ["Lamine Yamal", "https://www.fcbarcelona.com/photo-resources/2026/07/21/323ae443-f58c-4e3d-bad5-e026d3175e81/10-Lamine-BLUE.jpg?width=470&height=470", 10], ["Raphinha", "https://www.fcbarcelona.com/photo-resources/2026/07/21/52cf522f-f115-4e64-8b22-6979d3687fae/11-Raphinha-RED.jpg?width=470&height=470", 11], ["Christensen", "https://www.fcbarcelona.com/photo-resources/2026/07/21/7b358e10-138f-4526-8cf8-34a26d6797c8/15-Christensen-RED.jpg?width=470&height=470", 15], ["Gerard Martín", "https://www.fcbarcelona.com/photo-resources/2026/07/21/a37cf202-c22c-416d-87d7-e02cd73e39ad/18-Martin-BLUE.jpg?width=470&height=470", 18], ["Dani Olmo", "https://www.fcbarcelona.com/photo-resources/2026/07/21/a150d470-f7ea-46d9-9f4d-a6295fef9d8d/20-Olmo-BLUE.jpg?width=470&height=470", 20], ["De Jong", "https://www.fcbarcelona.com/photo-resources/2026/07/21/c6f44c49-1532-4041-bf76-0b80d48c2680/21-De_Jong-RED.png?width=470&height=470", 21], ["Marc Bernal", "https://www.fcbarcelona.com/photo-resources/2026/07/21/e026c314-3284-4509-aae8-aac9f929c8e2/22-Bernal-BLUE.jpg?width=470&height=470", 22], ["Koundé", "https://www.fcbarcelona.com/photo-resources/2026/07/21/a51ceaf6-fd5e-495d-8217-322e7c319888/23-Kounde-RED.jpg?width=470&height=470", 23], ["Eric García", "https://www.fcbarcelona.com/photo-resources/2026/07/21/b5cf8356-d686-4b7b-bf99-343f7c2a4454/24-Eric_Garcia-BLUE.jpg?width=470&height=470", 24], ["Gabriel Jesus", "https://www.fcbarcelona.com/photo-resources/2026/09/03/20781c6e-5186-47ce-aa0c-f2d90c4d5085/09-Gabriel_Jesus-red.jpg?width=470&height=470", 9], ["Adeyemi", "https://www.fcbarcelona.com/photo-resources/2026/07/24/d7f6ac8e-1dd3-4cd5-9a79-6d2b1c3b21c0/00-Adeyemi-BLUE.jpg?width=470&height=470", 14], ["Gordon", "https://www.fcbarcelona.com/photo-resources/2026/07/21/e22ebbbd-4707-423c-89f6-4ce7bbc34559/00-Gordon-RED.jpg?width=470&height=470", 17]]);
players.push(...[["Szczęsny", "", 13], ["Xavi Espart", "", 12], ["Brian Fariñas", "", 4], ["Rodri", "", 16], ["Bardghji", "", 19], ["Bisiwu", "", 27]]);
players.push(['Livaković','',25],['Hamza Abdelkarim','',29]);
const homeIds=[3,14,20,22,0,23,12,9,2,4,5,13,15,16,8,7];
const awayIds=[14,2,3,7,0,8,15,9,1,6,4,11,12,16,5,17].map(i=>barcaStart+i);
function initialPlayers(roster){let ids=Array.from({length:8},()=>Array(8).fill(null));[0,1,6,7].forEach((r,j)=>{for(let c=0;c<8;c++)ids[r][c]=j<2?(roster?.away||awayIds)[j*8+c]:(roster?.home||homeIds)[(3-j)*8+c]});return ids}
const files='abcdefgh', other=c=>c==='w'?'b':'w', color=p=>p?.[0], type=p=>p?.[1], inside=(r,c)=>r>=0&&r<8&&c>=0&&c<8;

function initialState(roster){let rows=['rnbqkbnr','pppppppp','        ','        ','        ','        ','PPPPPPPP','RNBQKBNR'];return {b:rows.map(row=>[...row].map(x=>x===' '?null:(x===x.toUpperCase()?'w':'b')+x.toLowerCase())),ids:initialPlayers(roster),turn:'w',rights:'KQkq',ep:null}}
function clone(x){return JSON.parse(JSON.stringify(x))}
function attacked(b,r,c,by){for(let dr=-2;dr<=2;dr++)for(let dc=-2;dc<=2;dc++){if(!dr&&!dc)continue;let y=r+dr,x=c+dc;if(inside(y,x)&&b[y][x]===by+'n'&&Math.abs(dr)*Math.abs(dc)===2)return true}
for(let dr=-1;dr<=1;dr++)for(let dc=-1;dc<=1;dc++){if(!dr&&!dc)continue;let y=r+dr,x=c+dc,d=1;while(inside(y,x)){let p=b[y][x];if(p){if(color(p)===by){let t=type(p);if(t==='q'||(t==='r'&&(!dr||!dc))||(t==='b'&&dr&&dc)||(t==='k'&&d===1)||(t==='p'&&d===1&&dc&&dr===(by==='w'?1:-1)))return true}break}y+=dr;x+=dc;d++}}return false}
function check(st,c){for(let r=0;r<8;r++)for(let f=0;f<8;f++)if(st.b[r][f]===c+'k')return attacked(st.b,r,f,other(c));return true}
function apply(st,m,prom='q'){let n=clone(st),[r,c]=m.from,[y,x]=m.to,p=n.b[r][c],t=type(p);n.b[r][c]=null;n.b[y][x]=p;n.ids[y][x]=n.ids[r][c];n.ids[r][c]=null;if(m.ep)n.b[r][x]=null;if(m.ep)n.ids[r][x]=null;if(m.castle){let rook=x===6?7:0;n.b[r][x===6?5:3]=n.b[r][rook];n.b[r][rook]=null;n.ids[r][x===6?5:3]=n.ids[r][rook];n.ids[r][rook]=null}
if(t==='k')n.rights=n.rights.replace(color(p)==='w'?/[KQ]/g:/[kq]/g,'');
for(let [rr,cc,flag] of [[7,0,'Q'],[7,7,'K'],[0,0,'q'],[0,7,'k']])if((r===rr&&c===cc)||(y===rr&&x===cc))n.rights=n.rights.replace(flag,'');
n.ep=t==='p'&&Math.abs(y-r)===2?[(r+y)/2,c]:null;if(t==='p'&&(y===0||y===7))n.b[y][x]=color(p)+prom;n.turn=other(st.turn);return n}
function pseudo(st,r,c){let b=st.b,p=b[r][c],col=color(p),t=type(p),out=[];function add(y,x,extra={}){if(inside(y,x)&&color(b[y][x])!==col&&type(b[y][x])!=='k')out.push({from:[r,c],to:[y,x],...extra})}
if(t==='p'){let d=col==='w'?-1:1;if(inside(r+d,c)&&!b[r+d][c]){add(r+d,c);if(r===(col==='w'?6:1)&&!b[r+2*d][c])add(r+2*d,c)}for(let x of [c-1,c+1])if(inside(r+d,x)){if(b[r+d][x]&&color(b[r+d][x])!==col)add(r+d,x);else if(st.ep&&st.ep[0]===r+d&&st.ep[1]===x&&b[r][x]===other(col)+'p')add(r+d,x,{ep:true})}return out}
if(t==='n'){for(let [a,z] of [[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]])add(r+a,c+z);return out}
for(let dr=-1;dr<=1;dr++)for(let dc=-1;dc<=1;dc++){if(!dr&&!dc)continue;if(t==='r'&&dr&&dc||t==='b'&&(!dr||!dc))continue;let y=r+dr,x=c+dc;while(inside(y,x)){add(y,x);if(b[y][x]||t==='k')break;y+=dr;x+=dc}}
if(t==='k'&&c===4&&r===(col==='w'?7:0)&&!check(st,col)){for(let side of [0,7]){let flag=col==='w'?(side?'K':'Q'):(side?'k':'q'),dir=side?1:-1;if(st.rights.includes(flag)&&b[r][side]===col+'r'&&(side?[5,6]:[1,2,3]).every(x=>!b[r][x])&&![4+dir,4+2*dir].some(x=>attacked(b,r,x,other(col))))add(r,4+2*dir,{castle:true})}}
return out}
function moves(st,r,c){return pseudo(st,r,c).filter(m=>!check(apply(st,m),color(st.b[r][c])))}
function all(st){let a=[];for(let r=0;r<8;r++)for(let c=0;c<8;c++)if(color(st.b[r][c])===st.turn)a.push(...moves(st,r,c));return a}
function name(pos){return files[pos[1]]+(8-pos[0])}

const MASCOT_SVG="<svg class=\"ron-model\" viewBox=\"0 0 100 160\" aria-hidden=\"true\">\n<defs>\n<linearGradient id=\"skin\" x1=\"0\" x2=\"1\" y1=\"0\" y2=\"1\"><stop stop-color=\"#f6c39b\"/><stop offset=\"1\" stop-color=\"#ba7955\"/></linearGradient>\n<linearGradient id=\"shirt\" x1=\"0\" x2=\"1\" y1=\"0\" y2=\"1\"><stop stop-color=\"#ed5146\"/><stop offset=\"1\" stop-color=\"#a8202b\"/></linearGradient>\n</defs>\n<ellipse cx=\"50\" cy=\"155\" rx=\"28\" ry=\"4\" fill=\"#111d18\" opacity=\".35\"/>\n<g class=\"leg-back\">\n<path d=\"M37 99 L51 101 L45 127 L35 126Z\" fill=\"#e1a47d\"/>\n<g class=\"shin\"><path d=\"M35 123 L46 125 L42 144 L32 143Z\" fill=\"#bf2932\"/><path d=\"M32 140 L43 142 L44 150 Q32 154 22 150 L23 146Z\" fill=\"#f3e7d0\" stroke=\"#39413a\" stroke-width=\"1.5\"/></g>\n</g>\n<g class=\"leg-front\">\n<path d=\"M49 101 L64 99 L65 126 L53 128Z\" fill=\"url(#skin)\"/>\n<g class=\"shin\"><path d=\"M53 124 L65 123 L68 144 L56 146Z\" fill=\"#d7383d\"/><path d=\"M56 141 L68 141 L77 147 Q81 153 68 153 L55 150Z\" fill=\"#f8edd6\" stroke=\"#39413a\" stroke-width=\"1.5\"/></g>\n</g>\n<g class=\"arm-back\"><path d=\"M35 48 Q25 49 23 62 L18 80 Q18 86 24 88 Q29 89 31 82 L39 62Z\" fill=\"url(#skin)\"/><path d=\"M38 43 Q25 43 23 59 L34 65 L44 52Z\" fill=\"#c92e37\"/></g>\n<path d=\"M35 84 L64 84 L69 105 L52 109 L49 101 L45 109 L29 105Z\" fill=\"#243a37\" stroke=\"#152722\" stroke-width=\"1.5\"/>\n<path d=\"M39 40 Q49 36 61 41 L69 48 L63 87 Q49 93 34 87 L30 51Z\" fill=\"url(#shirt)\" stroke=\"#92242a\" stroke-width=\"1.5\"/>\n<path d=\"M39 41 Q49 52 60 41\" fill=\"none\" stroke=\"#e9c69a\" stroke-width=\"3\"/>\n<path d=\"M33 53 L36 82 M65 54 L61 83\" stroke=\"#e95c4e\" stroke-width=\"2\" fill=\"none\"/>\n<text x=\"49\" y=\"75\" text-anchor=\"middle\" fill=\"#ffe4a3\" font-size=\"21\" font-family=\"Arial\" font-weight=\"bold\">7</text>\n<circle cx=\"60\" cy=\"53\" r=\"3\" fill=\"#e7bf6d\"/>\n<g class=\"arm-front\"><path d=\"M61 46 Q73 45 76 60 L81 78 Q82 85 77 88 Q71 91 68 84 L61 65Z\" fill=\"url(#skin)\" stroke=\"#ad704f\" stroke-width=\"1\"/>\n<path d=\"M60 42 Q73 42 76 58 L64 63 L58 50Z\" fill=\"#e43f3c\"/>\n<path d=\"M64 60 L75 56\" stroke=\"#e8c179\" stroke-width=\"3\"/>\n<ellipse cx=\"76\" cy=\"84\" rx=\"5\" ry=\"7\" fill=\"url(#skin)\"/></g>\n<path d=\"M42 31 L57 30 L59 42 Q49 48 40 40Z\" fill=\"url(#skin)\"/>\n<path d=\"M34 14 Q40 3 55 6 Q68 8 68 23 L64 32 Q60 40 51 39 Q39 38 35 27Z\" fill=\"url(#skin)\" stroke=\"#a36a4c\" stroke-width=\"1.2\"/>\n<ellipse cx=\"34\" cy=\"24\" rx=\"4\" ry=\"6\" fill=\"#d99a72\"/>\n<path d=\"M33 21 Q28 11 36 5 Q42 -1 56 2 Q70 2 70 15 Q63 12 60 8 Q47 14 38 13 L37 22Z\" fill=\"#302820\"/>\n<path d=\"M36 8 Q46 2 58 5 M39 10 Q51 4 63 7\" fill=\"none\" stroke=\"#554435\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n<path d=\"M43 18 L50 17 M56 17 L63 18\" stroke=\"#493329\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n<ellipse cx=\"47\" cy=\"21\" rx=\"2\" ry=\"1.6\" fill=\"#302820\"/><ellipse cx=\"60\" cy=\"21\" rx=\"2\" ry=\"1.6\" fill=\"#302820\"/>\n<path d=\"M54 21 L52 27 L56 27\" fill=\"none\" stroke=\"#a96c4b\" stroke-width=\"1.3\"/>\n<path d=\"M46 30 Q53 35 60 29 Q55 38 48 33Z\" fill=\"#804535\"/><path d=\"M48 30 Q54 33 59 30\" stroke=\"#fff1d4\" stroke-width=\"2\" fill=\"none\"/>\n</svg>";
const h=React.createElement;
const {useState,useEffect,useMemo,useRef}=React;
const roleNames={k:'Король',q:'Ферзь',r:'Ладья',b:'Слон',n:'Конь',p:'Пешка'};
const initial=initialState();
function replay(records,roster){let st=initialState(roster);for(const entry of records){let m=all(st).find(v=>String(v.from)===String(entry.m.from)&&String(v.to)===String(entry.m.to));if(m)st=apply(st,m,entry.pr)}return st}
async function request(action,data){let res=await fetch('/api/'+action,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});let j=await res.json();if(!res.ok){let e=Error(j.error||'Ошибка соединения');e.status=res.status;throw e}return j}

const defaultRoster=()=>({home:[...homeIds],away:[...awayIds]});
function loadRoster(){try{let r=JSON.parse(localStorage.getItem('matchday-lineup-v2'));let valid=(a,lo,hi)=>Array.isArray(a)&&a.length===16&&new Set(a).size===16&&a.every(n=>Number.isInteger(n)&&n>=lo&&n<hi);return r&&valid(r.home,0,barcaStart)&&valid(r.away,barcaStart,players.length)?r:defaultRoster()}catch{return defaultRoster()}}
function rememberRoster(r){try{localStorage.setItem('matchday-lineup-v2',JSON.stringify(r))}catch{}}

const legends=[
 {name:'Криштиану Роналду',sport:'Футбол',color:['#ed5146','#a8202b'],skin:['#f6c39b','#ba7955'],style:'ronaldo',quotes:['«Сиии!»','Мне нравится побеждать, потому что я много работаю ради этого.'],source:'https://tribuna.com/en/news/realmadrid-2020-05-29-i-like-to-win-trophies-because-i-work-hard-for-that-cristiano-ronaldos-exclusive-intervie/'},
 {name:'Лионель Месси',sport:'Футбол',color:['#a6d9f5','#4a89bf'],skin:['#f3bf98','#b87956'],style:'messi',quotes:['В жизни есть вещи гораздо важнее результата.','Нужно продолжать стараться и бороться.'],source:'https://www.moneycontrol.com/education/quote-of-the-day-by-football-legend-lionel-messi-there-are-more-important-things-in-life-than-article-13884435.html'},
 {name:'Серена Уильямс',sport:'Теннис',color:['#cb75d7','#73469b'],skin:['#b97752','#71432e'],style:'serena',quotes:['Успех одной женщины должен вдохновлять другую.','Будьте сильными, добрыми и скромными.'],source:'https://time.com/4585961/serena-williams-feminist-open-letter/'},
 {name:'Усэйн Болт',sport:'Лёгкая атлетика',color:['#f6d54d','#2d8d51'],skin:['#b97952','#724329'],style:'bolt',quotes:['Дорога будет непростой. Труд и упорство помогут дойти до цели.'],source:'https://annual-report.puma.com/2019/en/magazine/you-need-to-work-hard-on-your-talent-to-be-the-best-that-you-can-be.html'},
 {name:'Рафаэль Надаль',sport:'Теннис',color:['#ed8543','#a74422'],skin:['#edb68b','#ae7049'],style:'nadal',quotes:['Мой настрой позволяет мне бороться до конца.'],source:'https://rafaelnadalfans.com/2015/09/05/rafael-nadal-interview-us-open-loss-fabio-fognini-presser/'},
 {name:'Леброн Джеймс',sport:'Баскетбол',color:['#f2c64f','#704a98'],skin:['#a76a46','#633a27'],style:'lebron',quotes:['Не бойся ошибаться.','Одного желания мало. Нужно приложить усилия.'],source:'https://www.asapsports.com/show_interview.php?id=157145'}
];
function legendSvg(l){
 let svg=MASCOT_SVG.replace('#ed5146',l.color[0]).replace('#a8202b',l.color[1]).replace('#f6c39b',l.skin[0]).replace('#ba7955',l.skin[1]);
 if(l.style==='messi'||l.style==='lebron')svg=svg.replace('</svg>','<path d="M37 27 Q43 43 55 40 Q65 36 65 28 L59 33 Q52 38 43 31Z" fill="#403128" opacity=".85"/></svg>');
 if(['serena','nadal','lebron'].includes(l.style))svg=svg.replace('</svg>','<path d="M34 14 Q49 9 67 14 L66 18 Q50 14 35 19Z" fill="#f3e7d0"/></svg>');
 if(l.style==='serena')svg=svg.replace('</svg>','<path d="M34 10 Q21 12 23 30 Q24 40 33 43 L36 32Z" fill="#36271f"/></svg>');
 if(l.style==='lebron')svg=svg.replace('</svg>','<circle cx="80" cy="90" r="10" fill="#dd803d" stroke="#5d351b" stroke-width="1.5"/><path d="M70 90 H90 M80 80 V100 M73 83 Q85 89 87 97" fill="none" stroke="#5d351b"/></svg>');
 if(l.style==='serena'||l.style==='nadal')svg=svg.replace('</svg>','<g transform="rotate(18 85 81)" stroke="#d7ddba" fill="none" stroke-width="2"><path d="M78 104 L83 89"/><ellipse cx="85" cy="79" rx="8" ry="12"/><path d="M79 74 H91 M78 79 H92 M79 84 H91 M83 68 V90 M87 68 V90" stroke-width=".8"/></g></svg>');
 return svg;
}
function Mascot(){
 const [idx,setIdx]=useState(0),[choice,setChoice]=useState(-1),[quote,setQuote]=useState(0),[hidden,setHidden]=useState(false);
 const l=legends[idx];
 useEffect(()=>{if(choice!==-1||hidden)return;let id=setInterval(()=>{setIdx(i=>(i+1)%legends.length);setQuote(0)},18000);return()=>clearInterval(id)},[choice,hidden]);
 useEffect(()=>{if(hidden)return;let id=setInterval(()=>setQuote(q=>q+1),8000);return()=>clearInterval(id)},[hidden,idx]);
 return h('div',{className:'mascot-track'+(hidden?' hidden':'')},
  h('div',{className:'mascot-runner'},h('div',{dangerouslySetInnerHTML:{__html:legendSvg(l)}}),h('div',{className:'mascot-bubble','aria-live':'polite'},h('strong',null,l.name),h('span',null,'«'+l.quotes[quote%l.quotes.length].replace(/^«|»$/g,'')+'»'),h('a',{href:l.source,target:'_blank',rel:'noreferrer'},l.sport+' · источник'))),
  !hidden?h('select',{className:'legend-select',value:choice,onChange:e=>{let v=Number(e.target.value);setChoice(v);setIdx(v<0?0:v);setQuote(0)},'aria-label':'Спортивная легенда'},h('option',{value:-1},'Авто · легенды спорта'),...legends.map((v,i)=>h('option',{key:i,value:i},v.name))):null,
  h('button',{className:'mascot-toggle',onClick:()=>setHidden(!hidden),'aria-label':hidden?'Показать легенд':'Скрыть легенд'},hidden?'Легенды':'×'));
}
const paths={
 p:'M25 25 Q32 29 39 25 L37 32 Q36 39 44 47 H20 Q28 39 27 32Z M24 17 A8 8 0 1 0 40 17 A8 8 0 1 0 24 17Z',
 r:'M17 11 H24 V17 H29 V11 H35 V17 H40 V11 H47 V25 L42 29 L43 44 H21 L22 29 L17 25Z',
 n:'M19 46 Q19 35 29 29 L21 31 L15 26 L24 15 L28 9 L32 14 Q49 14 46 32 L43 46Z',
 b:'M32 8 Q48 21 37 29 Q36 36 43 46 H21 Q28 36 27 29 Q16 21 32 8Z',
 q:'M16 20 L24 28 L25 15 L32 26 L39 15 L40 28 L48 20 L42 43 H22Z',
 k:'M29 8 H35 V13 H40 V18 H35 V23 Q49 23 43 35 L40 44 H24 L21 35 Q15 23 29 23 V18 H24 V13 H29Z'
};
function Figure({col,t}){
 let details={n:'M28 20 A2 2 0 1 0 32 20 A2 2 0 1 0 28 20 M19 26 L25 25',b:'M35 14 L28 24',r:'M22 25 H42',q:'M23 37 H41',k:'M25 36 H39',p:'M25 39 H39'};
 return h('svg',{className:'chess-figure '+col,viewBox:'0 0 64 64','aria-hidden':true},
  h('g',{strokeWidth:1.9,strokeLinejoin:'round',strokeLinecap:'round'},h('path',{d:paths[t]}),t==='q'?[16,25,39,48].map((x,i)=>h('circle',{key:x,cx:x,cy:[18,13,13,18][i],r:3})):null,
   h('path',{d:details[t],fill:'none',className:'figure-detail'}),h('path',{d:'M20 44 H44 L47 49 V52 H17 V49Z'}),h('path',{d:'M16 53 H48 L50 57 H14Z'})));
}
const extraPhotos={
  46:'https://www.fcbarcelona.com/photo-resources/2026/11/16/7fa75c4a-a8f5-4124-9b77-749eb2f4e035/2610_FUT_MASC_Web_Fitxes_Jugadors_Banner_16_9_01_Xavi_A.png?width=470&height=470',
  45:'https://www.fcbarcelona.com/photo-resources/2026/07/21/eb96038d-1fc9-4a98-8f40-b81944d057e6/25-Szczesny-RED.jpg?width=470&height=470',
  47:'https://www.fcbarcelona.com/photo-resources/2026/09/03/05fbff19-0b97-49bb-ac8b-92f1c816da51/04-Brian_Farinas-red.jpg?width=470&height=470',
  48:'https://www.fcbarcelona.com/photo-resources/2026/08/18/4ad1a791-ce44-4734-bc29-e8cb8c4cf82e/00-Rodri-grana.png?width=470&height=470',
  49:'https://www.fcbarcelona.com/photo-resources/2026/07/21/bf80b46d-292c-4dea-b240-e63ad38d17b1/28-Bardghji-BLUE.jpg?width=470&height=470',
  50:'https://www.fcbarcelona.com/photo-resources/2026/08/04/63e8788b-a4e5-4d96-9dcb-718e9ef0f9c6/00-Bisiwu-red.jpg?width=470&height=470',
  51:'https://www.fcbarcelona.com/photo-resources/2026/08/26/364ac22a-cb07-44fb-8a38-4eb9385e0eb7/Livakovic-blau.png?width=470&height=470',
  52:'https://www.fcbarcelona.com/photo-resources/2026/09/03/15566d63-53d3-4b35-8077-437adcaa1ed2/29-Hamza-blue.jpg?width=470&height=470'
};
function photoUrl(id){let slug=players[id][1];return id>=barcaStart?(slug||extraPhotos[id]||''):'https://assets.realmadrid.com/is/image/realmadrid/'+slug+'_CARITA_1500X2000?$Desktop$&fit=wrap&wid=288&hei=384'}
function Portrait({id}){
 const [failed,setFailed]=useState(false),src=photoUrl(id);
 return h('span',{className:'portrait '+(id>=barcaStart?'barca':'madrid')},
  h('span',{className:'portrait-fallback','aria-hidden':true},h('svg',{viewBox:'0 0 64 64'},h('circle',{cx:32,cy:23,r:12}),h('path',{d:'M8 61 Q9 40 32 40 Q55 40 56 61Z'}))),
  src&&!failed?h('img',{src,alt:'',onError:()=>setFailed(true),loading:'lazy'}):null);
}
function SquadEditor({roster,onSave,onClose,inRoom}){
 const [draft,setDraft]=useState(()=>({home:[...roster.home],away:[...roster.away]})),[side,setSide]=useState('home'),[slot,setSlot]=useState(0);
 const range=side==='home'?Array.from({length:barcaStart},(_,i)=>i):Array.from({length:players.length-barcaStart},(_,i)=>i+barcaStart);
 const roles=['r','n','b','q','k','b','n','r',...Array(8).fill('p')];
 function change(id){setDraft(old=>{let next={home:[...old.home],away:[...old.away]},a=next[side],j=a.indexOf(id);if(j>=0)a[j]=a[slot];a[slot]=id;return next})}
 return h('div',{className:'promo',role:'dialog','aria-modal':true,'aria-label':'Редактор составов'},h('div',{className:'squad-editor visual-editor'},
  h('div',{className:'editor-heading'},h('div',null,h('h2',null,'Выбор состава'),h('p',null,'Выбери место в составе, затем нажми на фотографию игрока.')),h('button',{className:'close-editor',onClick:onClose,'aria-label':'Закрыть'},'×')),
  h('div',{className:'editor-tabs'},...['home','away'].map(k=>h('button',{key:k,className:'team-tab '+(side===k?'active':''),onClick:()=>{setSide(k);setSlot(0)}},k==='home'?'Real Madrid':'FC Barcelona'))),
  h('h3',null,'На доске'),h('div',{className:'lineup-grid'},...draft[side].map((id,i)=>h('button',{key:i,className:'slot-card '+(slot===i?'active':''),onClick:()=>setSlot(i),'aria-pressed':slot===i},
   h(Portrait,{key:id,id}),h('span',{className:'slot-role'},glyph.w[roles[i]]+' '+roleNames[roles[i]]),h('strong',null,players[id][0])))),
  h('h3',null,'Игроки · место '+(slot+1)+' · '+roleNames[roles[slot]]),
  h('div',{className:'pool-grid'},...range.map(id=>h('button',{key:id,className:'pool-card '+(draft[side][slot]===id?'active':''),onClick:()=>change(id),'aria-pressed':draft[side][slot]===id},
   h(Portrait,{id}),h('strong',null,players[id][0]),h('small',null,draft[side].includes(id)?'В составе':'№ '+players[id][2])))),
  inRoom?h('p',{className:'editor-note'},'Сохранение завершит твоё участие в текущей комнате. Для сетевой игры создай новую комнату.'):null,
  h('div',{className:'editor-actions'},h('button',{className:'action',onClick:()=>setDraft(defaultRoster())},'По умолчанию'),h('button',{className:'action save-editor',onClick:()=>onSave(draft)},'Сохранить и начать'),h('button',{className:'action',onClick:onClose},'Отмена'))));
}
function App(){
 const [roster,setRoster]=useState(loadRoster),[editing,setEditing]=useState(false);
 const [records,setRecords]=useState([]),[selected,select]=useState(null),[room,setRoom]=useState(null),[ready,setReady]=useState(false),[code,setCode]=useState(''),[message,setMessage]=useState(''),[promotion,setPromotion]=useState(null),[busy,setBusy]=useState(false);
 const busyRef=useRef(false),roomRef=useRef(room);roomRef.current=room;
 const state=useMemo(()=>replay(records,roster),[records,roster]);
 const legal=useMemo(()=>selected?moves(state,...selected):[],[state,selected]);
 const options=useMemo(()=>all(state),[state]);
 const checked=check(state,state.turn);
 useEffect(()=>{
  if(!room)return;
  let alive=true;
  async function poll(){
   if(busyRef.current)return;
   try{let j=await request('state',room);if(!alive||busyRef.current)return;setReady(j.ready);if(j.roster)setRoster(old=>JSON.stringify(old)===JSON.stringify(j.roster)?old:j.roster);setRecords(old=>old.length===j.moves.length?old:j.moves);setMessage('Код: '+room.code+' · '+(room.color==='w'?'Белые':'Чёрные')+' · '+(j.ready?'Игра началась':'Ожидание соперника'))}
   catch(e){if(!alive)return;if(e.status===404||e.status===403){setRoom(null);setReady(false);setRecords([]);select(null);setMessage('Комната завершена. Создайте новую.')}else setMessage('Связь потеряна. Повторяем подключение.')}
  }
  poll();let timer=setInterval(poll,1500);return()=>{alive=false;clearInterval(timer)};
 },[room]);
 async function enter(action){
  if(busyRef.current)return;busyRef.current=true;setBusy(true);
  try{let j=await request(action,{code:code.trim().toUpperCase(),roster:action==='create'?roster:undefined});setRecords([]);select(null);setReady(false);setRoom(j);setMessage('Код: '+j.code)}
  catch(e){setMessage(e.message||'Нет соединения')}
  finally{busyRef.current=false;setBusy(false)}
 }
 async function commit(m,pr='q'){
  setPromotion(null);select(null);
  if(!room){setRecords(old=>[...old,{m,pr}]);return}
  if(busyRef.current)return;busyRef.current=true;setBusy(true);
  try{await request('move',{...room,version:records.length,m,pr});let j=await request('state',room);setRecords(j.moves)}
  catch(e){setMessage(e.message||'Нет соединения')}
  finally{busyRef.current=false;setBusy(false)}
 }
 function click(r,c){
  if(promotion||busy||(room&&(!ready||state.turn!==room.color)))return;
  let m=legal.find(v=>v.to[0]===r&&v.to[1]===c);
  if(m){if(type(state.b[m.from[0]][m.from[1]])==='p'&&[0,7].includes(r))setPromotion(m);else commit(m);return}
  select(color(state.b[r][c])===state.turn?[r,c]:null);
 }
 function resetGame(){if(room){setRoom(null);setReady(false);setMessage('Локальная партия')}setRecords([]);select(null);setPromotion(null)}
 function undo(){if(!room){setRecords(old=>old.slice(0,-1));select(null)}}
 const flip=room?.color==='b',coords=(r,c)=>flip?[7-r,7-c]:[r,c];
 const squares=[],tokens=[];
 for(let ri=0;ri<8;ri++)for(let ci=0;ci<8;ci++){
  let [r,c]=coords(ri,ci),p=state.b[r][c],hint=legal.some(m=>m.to[0]===r&&m.to[1]===c),sel=selected?.[0]===r&&selected?.[1]===c;
  let last=records.at(-1)?.m,marked=last&&[last.from,last.to].some(v=>v[0]===r&&v[1]===c);
  squares.push(h('button',{key:r+','+c,className:'sq '+((r+c)%2?'dark':'light')+(sel?' selected':'')+(hint?' hint':'')+(hint&&p?' capture':'')+(marked?' last':''),onClick:()=>click(r,c),'aria-label':name([r,c])},
   ci===0?h('label',{className:'rank'},8-r):null,ri===7?h('label',{className:'file'},files[c]):null));
  if(p){
   let id=state.ids[r][c],col=color(p),t=type(p),[nm,slug,num]=players[id],url=id>=barcaStart?slug:'https://assets.realmadrid.com/is/image/realmadrid/'+slug+'_CARITA_1500X2000?$Desktop$&fit=wrap&wid=288&hei=384';
   tokens.push(h('button',{key:col+'-'+id,className:'token',style:{left:ci*12.5+'%',top:ri*12.5+'%'},onClick:()=>click(r,c),'aria-label':name([r,c])+' '+nm+' '+roleNames[t],title:nm+' · '+roleNames[t]},
    h('span',{className:'player-card '+col},h(Portrait,{key:id,id}),h('span',{className:'role-badge','aria-hidden':true},glyph.w[t]),h('span',{className:'player-name'},nm),h('span',{className:'figure-label'},roleNames[t]))));
  }
 }
 const status=!options.length?(checked?'Мат':'Пат · Ничья'):(state.turn==='w'?'Белые ходят':'Чёрные ходят')+(checked?' · Шах':'');
 return h(React.Fragment,null,
  h('main',null,h('header',null,h('div',null,h('div',{className:'eyebrow'},'⚽  MADRID MATCHDAY · 2026/27'),h('h1',null,'Шахматный стадион'),h('small',null,'Real Madrid · FC Barcelona'))),
   h('section',null,h('div',{id:'board'},...squares,...tokens),
    h('aside',null,h('div',{id:'status'},status),h('small',null,'Выберите фигуру и клетку для хода.'), h('p',null,h('button',{className:'action',onClick:()=>setEditing(true)},'Изменить составы')),
     h('p',null,h('button',{className:'action',onClick:undo,disabled:!!room},'Отменить ход'),h('button',{className:'action',onClick:resetGame},'Новая партия')),
     h('div',{id:'online'},h('strong',null,'Сетевая игра'),h('p',null,h('button',{className:'action',onClick:()=>enter('create'),disabled:busy},'Создать комнату')),
      h('input',{id:'roomCode',value:code,onChange:e=>setCode(e.target.value.toUpperCase()),placeholder:'Код комнаты',maxLength:12}),h('button',{className:'action',onClick:()=>enter('join'),disabled:busy},'Войти'),h('p',{id:'networkStatus',role:'status'},message)),
     h('strong',null,'История ходов'),h('div',{id:'moves'},records.map((e,i)=>(i%2===0?(i/2+1)+'. ':'')+name(e.m.from)+'–'+name(e.m.to)+'  ').join(''))))),
  editing?h(SquadEditor,{roster,inRoom:!!room,onClose:()=>setEditing(false),onSave:r=>{if(room){setRoom(null);setReady(false);setMessage('Состав сохранён. Создай новую комнату для сетевой игры.')}rememberRoster(r);setRoster(r);setRecords([]);select(null);setEditing(false)}}):null,
  promotion?h('div',{className:'promo'},h('div',null,h('p',null,'Выберите превращение пешки'),...['q','r','b','n'].map(t=>h('button',{key:t,className:'action',onClick:()=>commit(promotion,t)},glyph[state.turn][t]+' '+roleNames[t])),h('button',{className:'action',onClick:()=>setPromotion(null)},'Отмена'))):null,
  h(Mascot));
}
ReactDOM.createRoot(document.getElementById('root')).render(h(App));
