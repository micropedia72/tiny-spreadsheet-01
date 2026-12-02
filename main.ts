import*as F from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',U=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const E=c=>({e:c}),X=v=>v&&typeof v==='object'&&'e'in v,fl=Math.floor,q='#VALUE!',w='#NUM!';
const Z=x=>Number.isFinite(x)?x:E(w);
const T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const A=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function P(src){const ts=[];let m,i=0;T.lastIndex=0;while(T.lastIndex<src.length&&(m=T.exec(src)))ts.push(m);
const op=v=>ts[i]?.[5]===v;
const b=(n,o)=>()=>{let a=n();while(ts[i]&&o.includes(ts[i][5]))a=['b',ts[i++][5],a,n()];return a};
const prim=()=>{const t=ts[i++];if(t[1])return['l',+t[1]];if(t[2])return['l',t[2].slice(1,-1).replaceAll('""','"')];
if(t[3]){const[p,s=p]=t[3].replaceAll('$','').split(':').map(A);return['g',{c1:Math.min(p[0],s[0]),r1:Math.min(p[1],s[1]),c2:Math.max(p[0],s[0]),r2:Math.max(p[1],s[1])},p===s]}
if(t[4]){const v=t[4].toUpperCase(),a=[];if(!op('('))return v==='TRUE'?['l',true]:v==='FALSE'?['l',false]:['m',v];for(i++;!op(')');op(',')&&i++)a.push(cmp());i++;return['f',v,a]}
const e=cmp();i++;return e};
const un=()=>(op('-')||op('+')?['n',ts[i++][5],un()]:prim());
const pct=()=>{let a=un();for(;op('%');i++)a=['p',a];return a};
const cmp=b(b(b(b(b(pct,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);return cmp()}
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>{if(typeof v==='number')return v;if(v===null)return 0;if(X(v))return v;if(typeof v==='boolean')return v?1:0;const m=NT.exec(v);return m?(m[2]==='%'?+m[1]/100:+m[1]):E(q)};
const S=v=>{if(typeof v==='string')return v;if(v===null)return '';if(X(v))return v;if(typeof v==='boolean')return v?'TRUE':'FALSE';return v===0?'0':String(+v.toPrecision(15))};
const B=v=>{if(typeof v==='boolean')return v;if(X(v))return v;if(v===null)return false;if(typeof v==='number')return v!==0;const u=v.toUpperCase();return u==='TRUE'?true:u==='FALSE'?false:E(q)};
const R=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const O=(a,b)=>{if(a===null||b===null){if(a===null&&b===null)return 0;if(a===null)a=typeof b==='number'?0:typeof b==='string'?'':false;else b=typeof a==='number'?0:typeof a==='string'?'':false}
const ra=R(a),rb=R(b);if(ra!==rb)return ra<rb?-1:1;if(ra===1){const x=a.toLowerCase(),y=b.toLowerCase();return x<y?-1:x>y?1:0}const x=Number(a),y=Number(b);return x<y?-1:x>y?1:0};
function W(text){const cells=new Map(),order=[];
for(const line of text.split('\n')){if(!line)continue;const[ref,s]=line.split('\t'),[c,r]=A(ref),x={c,r};
if(s[0]==='='){x.ast=P(s.slice(1));order.push(ref)}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:s==+s?+s:s;cells.set(r*32+c,x)}
const a=[...cells.values()].filter(x=>x.ast);
const nm=(n,sg,rc)=>{if(n[0]==='g'){if(n[2])sg.push(n[1]);else rc.push(n[1])}else if(n[0]==='b'){nm(n[2],sg,rc);nm(n[3],sg,rc)}else if(n[0]==='n')nm(n[2],sg,rc);else if(n[0]==='p')nm(n[1],sg,rc);else if(n[0]==='f')for(const z of n[2])nm(z,sg,rc)};
const dp=new Map();
for(const f of a){const sg=[],rc=[];nm(f.ast,sg,rc);const o=new Set();
for(const s of sg){const g=cells.get(s.r1*32+s.c1);if(g&&g.ast)o.add(g)}
for(const y of rc)for(const g of a)if(g.c>=y.c1&&g.c<=y.c2&&g.r>=y.r1&&g.r<=y.r2)o.add(g);dp.set(f,o)}
const ci=new Set();
for(const f of a){const sn=new Set(),st=[...dp.get(f)];while(st.length){const y=st.pop();if(y===f){ci.add(f);break}if(!sn.has(y)){sn.add(y);st.push(...dp.get(y))}}}
const G=(c,r)=>{const x=cells.get(r*32+c);if(!x)return null;if(!x.ast)return x.v;if(ci.has(x))return E('#CIRC!');
if(!('v' in x))x.v=$(x.ast)??0;return x.v};
const Q=n=>n[0]==='g'?n[1]:null;
const L=y=>{const o=[];for(let r=y.r1;r<=y.r2;r++)for(let c=y.c1;c<=y.c2;c++)o.push(G(c,r));return o};
const M=a=>{const o=[];for(const n of a){const y=Q(n);if(y){for(const v of L(y)){if(X(v))return v;if(typeof v==='number')o.push(v)}}else{const v=N($(n));if(X(v))return v;o.push(v)}}return o};
const K=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||v===null||X(x)||X(v)||R(x)!==R(v))continue;const o=O(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const H=v=>X(v)?v:Math.trunc(v),sm=x=>x.reduce((s,y)=>s+y,0);
function V(a,l){const t=S($(a[0]));if(X(t))return t;const n=a.length===2?H(N($(a[1]))):1;if(X(n))return n;if(n<0)return E(q);return l?t.slice(0,n):n===0?'':t.slice(-n)}
function Y(a,k){let n=N($(a[0]));if(X(n))return n;n=fl(n);if(n<61||n>2958465)return E(w);const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
const Fn={SUM(a){const x=M(a);return X(x)?x:Z(sm(x))},
AVERAGE(a){const x=M(a);if(X(x))return x;return x.length?Z(sm(x)/x.length):E('#DIV/0!')},
MIN(a){const x=M(a);if(X(x))return x;let m=x.length?x[0]:0;for(const y of x)if(y<m)m=y;return m},
MAX(a){const x=M(a);if(X(x))return x;let m=x.length?x[0]:0;for(const y of x)if(y>m)m=y;return m},
COUNT(a){let n=0;for(const y of a){const r=Q(y);if(r){for(const v of L(r))if(typeof v==='number')n++}else{const v=$(y);if(typeof v==='number')n++;else if(typeof v==='boolean'||(typeof v==='string'&&!X(N(v))))n++}}return n},
IF(a){if(a.length<2||a.length>3)return E(q);const c=B($(a[0]));if(X(c))return c;return c?$(a[1]):a.length===3?$(a[2]):false},
VLOOKUP(a){if(a.length<3||a.length>4)return E(q);const v=$(a[0]);if(X(v))return v;if(v===null)return E('#N/A');const y=Q(a[1]);if(!y)return E(q);const col=H(N($(a[2])));if(X(col))return col;const ap=a.length===4?B($(a[3])):true;if(X(ap))return ap;if(col<1)return E(q);if(col>y.c2-y.c1+1)return E('#REF!');const k=K(v,L({c1:y.c1,r1:y.r1,c2:y.c1,r2:y.r2}),ap?1:0);return k<0?E('#N/A'):G(y.c1+col-1,y.r1+k)},
INDEX(a){if(a.length<2||a.length>3)return E(q);const y=Q(a[0]);if(!y)return E(q);let row=H(N($(a[1])));if(X(row))return row;let col=1;if(a.length===3){col=H(N($(a[2])));if(X(col))return col}else if(y.r1===y.r2&&y.c2>y.c1){col=row;row=1}if(row<1||col<1)return E(q);if(row>y.r2-y.r1+1||col>y.c2-y.c1+1)return E('#REF!');return G(y.c1+col-1,y.r1+row-1)},
MATCH(a){if(a.length<2||a.length>3)return E(q);const v=$(a[0]);if(X(v))return v;if(v===null)return E('#N/A');const y=Q(a[1]);if(!y)return E(q);let t=1;if(a.length===3){t=H(N($(a[2])));if(X(t))return t;t=Math.sign(t)}if(y.r1!==y.r2&&y.c1!==y.c2)return E('#N/A');const k=K(v,L(y),t);return k<0?E('#N/A'):k+1},
CONCAT(a){let s='';for(const n of a){const y=Q(n);for(const v of y?L(y):[$(n)]){const t=S(v);if(X(t))return t;s+=t}}return s},
LEFT:a=>V(a,true),RIGHT:a=>V(a,false),
LEN(a){const t=S($(a[0]));return X(t)?t:t.length},
DATE(a){if(a.length!==3)return E(q);const p=a.map(n=>H(N($(n))));for(const x of p)if(X(x))return x;const[y,m,d]=p;if(y<1900||y>9999)return E(w);const mo=y*12+m-1,yy=fl(mo/12),s=Math.round(Date.UTC(yy,mo-yy*12,1)/864e5)+25569+d-1;return s<61||s>2958465?E(w):s},
YEAR:a=>Y(a,0),MONTH:a=>Y(a,1),DAY:a=>Y(a,2)};
function J(o,a,b){if(o==='&'){const s=S(a);if(X(s))return s;const t=S(b);return X(t)?t:s+t}
if(o==='='||o==='<>'||o==='<'||o==='>'||o==='<='||o==='>='){if(X(a))return a;if(X(b))return b;const c=O(a,b);return{'=':c===0,'<>':c!==0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o]}
const x=N(a);if(X(x))return x;const y=N(b);if(X(y))return y;if(o!=='^')return o==='/'?(y===0?E('#DIV/0!'):Z(x/y)):Z({'+':x+y,'-':x-y,'*':x*y}[o]);if(x===0&&y===0)return E(w);if(x===0&&y<0)return E('#DIV/0!');const p=Math.pow(x,y);return Number.isNaN(p)?E(w):Z(p)}
function $(n){switch(n[0]){case 'l':return n[1];case 'm':return E('#NAME?');case 'g':return n[2]?G(n[1].c1,n[1].r1):E(q);
case 'n':{if(n[1]==='+')return $(n[2]);const x=N($(n[2]));return X(x)?x:-x||0}
case 'p':{const x=N($(n[1]));return X(x)?x:x/100}
case 'f':{const f=Fn[n[1]];return f?f(n[2]):E('#NAME?')}
case 'b':return J(n[1],$(n[2]),$(n[3]))}}
return order.map(ref=>{const[c,r]=A(ref),v=G(c,r);return ref+'\t'+(X(v)?v.e:typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):String(v))+'\n'}).join('')}
for(const id of F.readdirSync(I).sort()){F.mkdirSync(U+'/'+id,{recursive:true});F.writeFileSync(U+'/'+id+'/values.txt',W(F.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
