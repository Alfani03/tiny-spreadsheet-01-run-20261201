import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const isE=v=>v&&typeof v.e=='string';
const A0={e:'#VALUE!'},B0={e:'#DIV/0!'},C0={e:'#N/A'},D0={e:'#REF!'},E0={e:'#NUM!'},F0={e:'#CIRC!'},G0={e:'#NAME?'};
const at=y=>[y.charCodeAt(0)-64,+y.slice(1)];
let RF;
const TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)|([A-Za-z_]\w*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function P(s){const t=[];let m;TOK.lastIndex=0;while(TOK.lastIndex<s.length&&(m=TOK.exec(s)))t.push(m);let i=0;const o=v=>t[i]?.[5]===v;
const pr={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const R=()=>{const x=t[i++];if(x[1])return['l',+x[1]];if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]){const z=x[3].replaceAll('$','').split(':'),a=at(z[0]),b=z[1]?at(z[1]):a,q={c1:Math.min(a[0],b[0]),r1:Math.min(a[1],b[1]),c2:Math.max(a[0],b[0]),r2:Math.max(a[1],b[1])};RF.push(q);return['g',q,!z[1]]}
if(x[4]){const w=x[4].toUpperCase();if(o('(')){const a=[];for(i++;!o(')');o(',')&&i++)a.push(E(1));i++;return['f',w,a]}if(w==='TRUE'||w==='FALSE')return['l',w==='TRUE'];return['m',w]}
const e=E(1);i++;return e};
const E=p=>{let a;if(o('-')||o('+'))a=['n',t[i++][5],E(6)];else a=R();for(;o('%');i++)a=['p',a];while(t[i]&&pr[t[i][5]]>=p)a=['b',t[i][5],a,E(pr[t[i++][5]]+1)];return a};
return E(1)}
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v=='number'?v:v===null?0:isE(v)?v:typeof v=='boolean'?+v:(m=>m?+m[1]/(m[2]?100:1):A0)(NT.exec(v));
const T=v=>typeof v=='string'?v:v===null?'':isE(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15);
const K=v=>typeof v=='boolean'?v:isE(v)?v:v===null?false:typeof v=='number'?v!==0:(u=>u=='TRUE'?true:u=='FALSE'?false:A0)(v.toUpperCase());
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const bl=(v,w)=>v===null?(typeof w=='number'?0:typeof w=='string'?'':false):v;
const cmp=(a,b)=>{a=bl(a,b);b=bl(b,a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const E9=Date.UTC(1899,11,30);
function wb(s){
const M=[];
for(const l of s.split('\n')){if(!l)continue;const t=l.indexOf('\t'),f=l.slice(0,t),[c,r]=at(f),x={c,r,f},v=l.slice(t+1);
if(v[0]==='='){RF=[];x.a=P(v.slice(1));x.refs=RF}else x.v=v[0]==="'"?v.slice(1):v==='TRUE'||v==='FALSE'?v==='TRUE':/^-?\d+(\.\d+)?$/.test(v)?+v:v;
M[r*32+c]=x}
const F=M.filter(x=>x&&x.a);
const X=new Set();
for(const f of F){const S=new Set([f]),st=[f];while(st.length){const w=st.pop();for(const z of w.refs)for(const g of F)if(g.c>=z.c1&&g.c<=z.c2&&g.r>=z.r1&&g.r<=z.r2){if(g===f){X.add(f);break}if(!S.has(g))S.add(g),st.push(g)}}}
const g=(c,r)=>{const x=M[r*32+c];if(!x)return null;if(!x.a)return x.v;if(X.has(x))return F0;if(x.v===undefined)x.v=ev(x.a)??0;return x.v};
const rc=n=>n[0]==='g'?n[1]:null;
const A=q=>{const o=[];for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;c++)o.push(g(c,r));return o};
const ns=a=>{const o=[];for(const n of a){const q=rc(n);for(const v of q?A(q):[N(ev(n))]){if(isE(v))return v;if(typeof v=='number')o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||isE(x)||rk(x)!==rk(v))continue;const o=cmp(x,v);if(t?o*t<=0:o===0){if(t)f=k;else return k}else if(t)break}return f};
const Z=a=>{const v=N(ev(a));return isE(v)?v:Math.trunc(v)};
const H={
SUM:a=>{const x=ns(a);return isE(x)?x:x.reduce((s,y)=>s+y,0)},
AVERAGE:a=>{const x=ns(a);return isE(x)?x:x.length?x.reduce((s,y)=>s+y,0)/x.length:B0},
MIN:a=>{const x=ns(a);return isE(x)?x:x.length?Math.min(...x):0},
MAX:a=>{const x=ns(a);return isE(x)?x:x.length?Math.max(...x):0},
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of A(q))n+=typeof v=='number'}else{const v=ev(x);n+=typeof v=='number'||typeof v=='boolean'||(typeof v=='string'&&!isE(N(v)))}}return n},
IF:a=>{const c=K(ev(a[0]));if(isE(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false},
VLOOKUP:a=>{const v=ev(a[0]);const q=rc(a[1]);const c=Z(a[2]);if(isE(c))return c;const p=a.length===4?K(ev(a[3])):true;if(isE(p))return p;if(c<1)return A0;if(c>q.c2-q.c1+1)return D0;const k=lk(v,A({...q,c2:q.c1}),p?1:0);return k<0?C0:g(q.c1+c-1,q.r1+k)},
INDEX:a=>{const q=rc(a[0]);let r=Z(a[1]);if(isE(r))return r;let c=1;if(a.length===3){c=Z(a[2]);if(isE(c))return c}else if(q.r1===q.r2&&q.c2>q.c1){c=r;r=1}if(r<1||c<1)return A0;if(r>q.r2-q.r1+1||c>q.c2-q.c1+1)return D0;return g(q.c1+c-1,q.r1+r-1)},
MATCH:a=>{const v=ev(a[0]);const q=rc(a[1]);let t=1;if(a.length===3){t=Z(a[2]);if(isE(t))return t;t=Math.sign(t)}const k=lk(v,A(q),t);return k<0?C0:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?A(q):[ev(x)]){const t=T(v);if(isE(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{const t=T(ev(a[0]));return isE(t)?t:t.length},
DATE:a=>{const p=a.map(Z);for(const y of p)if(isE(y))return y;const[y,m,d]=p;if(y<1900||y>9999)return E0;return(Date.UTC(y,m-1,d)-E9)/864e5},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function sd(a,l){const t=T(ev(a[0]));if(isE(t))return t;const n=a.length===2?Z(a[1]):1;if(isE(n))return n;return l?t.slice(0,n):n===0?'':t.slice(-n)}
function pt(a,k){let n=N(ev(a[0]));if(isE(n))return n;n=Math.floor(n);const d=new Date(E9+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
function ev(n){switch(n[0]){
case 'l':return n[1];
case 'g':return n[2]?g(n[1].c1,n[1].r1):A0;
case 'm':return G0;
case 'n':{const v=ev(n[2]);if(n[1]==='+')return v;const x=N(v);return isE(x)?x:-x||0}
case 'p':{const x=N(ev(n[1]));return isE(x)?x:x/100}
case 'f':{const f=H[n[1]];return f?f(n[2]):G0}
case 'b':return bn(n[1],ev(n[2]),ev(n[3]))}}
function bn(op,a,b){
if(op==='&'){const s=T(a);if(isE(s))return s;const t=T(b);return isE(t)?t:s+t}
if(op==='='||op[0]==='<'||op[0]==='>'){if(isE(a))return a;if(isE(b))return b;const o=cmp(a,b);return op==='='?o===0:op==='<>'?o!==0:op==='<'?o<0:op==='>'?o>0:op==='<='?o<=0:o>=0}
const x=N(a);if(isE(x))return x;const y=N(b);if(isE(y))return y;
if(op==='+')return x+y;if(op==='-')return x-y;if(op==='*')return x*y;
if(op==='/')return y===0?B0:x/y;
if(x===0&&y===0)return E0;if(x===0&&y<0)return B0;
const p=Math.pow(x,y);return Number.isNaN(p)?E0:p}
const fm=v=>isE(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):v||0;
return F.map(x=>`${x.f}\t${fm(g(x.c,x.r))}\n`).join('')}
for(const id of readdirSync(I)){const o=O+'/'+id;mkdirSync(o,{recursive:true});writeFileSync(o+'/values.txt',wb(readFileSync(I+'/'+id+'/workbook.txt')+''))}
