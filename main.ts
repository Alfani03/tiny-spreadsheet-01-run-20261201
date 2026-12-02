import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const isE=v=>v&&v[0]=='#';
const TK=/\s*(\d+(?:\.\d+)?)|("[^"]*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z]+)|(<>|<=|>=|[-+*/^&=<>%(),])/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function P(s,rf){const t=[];let m,i=0;TK.lastIndex=0;while(m=TK.exec(s))t.push(m);
const o=v=>t[i]?.[5]==v,b=(n,x)=>()=>{let a=n();while(x.includes(t[i]?.[5]))a=['b',t[i++][5],a,n()];return a},r=()=>{const e=t[i++];
if(e[1])return['l',+e[1]];if(e[2])return['l',e[2].slice(1,-1)];
if(e[3]){const[p,q=p]=e[3].replaceAll('$','').split(':').map(at);for(let x=p[0];x<=q[0];x++)for(let y=p[1];y<=q[1];y++)rf.push([x,y]);return['g',[p[0],p[1],q[0],q[1]],p==q];}
if(e[4]){const w=e[4].toUpperCase(),a=[];if(o('(')){for(i++;!o(')');o(',')&&i++)a.push(c());i++;return['f',w,a];}return w=='TRUE'?['l',true]:w=='FALSE'?['l',false]:['l','#NAME?'];}
const k=c();i++;return k;},u=()=>o('-')?(i++,['b','-',['l',0],u()]):o('+')?(i++,u()):r(),p=()=>{let a=u();for(;o('%');i++)a=['b','/',a,['l',100]];return a},c=b(b(b(b(b(p,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);return c();}
function W(s){const C=[];
for(const l of s.split('\n'))if(l){const[f,v]=l.split('\t'),[c,r]=at(f),x={c,r,f};
if(v[0]=='=')x.a=P(v.slice(1),x.d=[]);else x.v=v[0]=="'"?v.slice(1):v=='TRUE'?true:v=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(v)?+v:v;C[r*32+c]=x;}
const F=C.filter(x=>x&&x.a);
for(const f of F)f.d=f.d.map(k=>C[k[1]*32+k[0]]).filter(g=>g&&g.a);
for(const f of F){const seen=new Set([f]),st=[...f.d];for(const w of st){if(w==f){f.y=1;break;}if(!seen.has(w)){seen.add(w);st.push(...w.d);}}}
const G=(c,r)=>{const x=C[r*32+c];return!x?null:!x.a?x.v:x.y?'#CIRC!':x.v??(x.v=V(x.a)??0);};
const N=v=>typeof v=='number'?v:v===null?0:isE(v)?v:typeof v=='boolean'?+v:(s=>{s=s.trim();const p=s.endsWith('%');if(p)s=s.slice(0,-1).trim();return/^[-+.\deE]+$/.test(s)&&+s==+s?+s/(p?100:1):'#VALUE!';})(v);
const T=v=>typeof v=='string'?v:v===null?'':typeof v=='boolean'?v?'TRUE':'FALSE':String(+v.toPrecision(15));
const B=v=>typeof v=='boolean'?v:isE(v)?v:v===null?false:typeof v=='number'?v!=0:(u=>u=='TRUE'||u=='FALSE'?u=='TRUE':'#VALUE!')(v.toUpperCase());
const K=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const bl=(v,t)=>v===null?(typeof t=='number'?0:typeof t=='string'?'':false):v;
const R=(a,b)=>{a=bl(a,b);b=bl(b,a);const x=K(a),y=K(b);if(x!=y)return x<y?-1:1;if(x==1)return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0;return a<b?-1:a>b?1:0;};
const H=x=>isFinite(x)?x:'#NUM!';
const rc=n=>n[0]=='g'?n[1]:null;
const A=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(G(c,r));return o;};
const U=a=>{const o=[];for(const n of a){const q=rc(n);if(q){for(const v of A(q)){if(isE(v))return v;if(typeof v=='number')o.push(v);}}else{const v=N(V(n));if(isE(v))return v;o.push(v);}}return o;};
const L=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||isE(x)||K(x)!=K(v))continue;const o=R(x,v);if(t==0){if(o==0)return k;}else if(t==1?o<=0:o>=0)f=k;else break;}return f;};
const D=x=>(v=>isE(v)?v:Math.trunc(v))(N(V(x)));
const S=(a,l)=>{if(!a.length||a.length>2)return'#VALUE!';const t=T(V(a[0]));if(isE(t))return t;const n=a.length==2?D(a[1]):1;if(isE(n))return n;if(n<0)return'#VALUE!';return l?t.slice(0,n):n?t.slice(-n):'';};
const Y2=(a,k)=>{if(a.length!=1)return'#VALUE!';let n=N(V(a[0]));if(isE(n))return n;n=Math.floor(n);if(n<61||n>2958465)return'#NUM!';const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];};
const sm=a=>{const x=U(a);return isE(x)?x:H(x.reduce((s,y)=>s+y,0));};
const ex=(a,h)=>{const x=U(a);return isE(x)?x:x.length?(h?Math.max(...x):Math.min(...x)):0;};
const lk=(a,n)=>{if(a.length<n|a.length>n+1)return'#VALUE!';const v=V(a[0]);if(isE(v))return v;if(v===null)return'#N/A';const q=rc(a[1]);if(!q)return'#VALUE!';return[v,q];};
const FN={
SUM:a=>sm(a),
AVERAGE:a=>{const x=U(a);if(isE(x))return x;return x.length?H(x.reduce((s,y)=>s+y,0)/x.length):'#DIV/0!';},
MIN:a=>ex(a,0),
MAX:a=>ex(a,1),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of A(q))if(typeof v=='number')n++;continue;}const v=V(x);if(v!==null&&!isE(N(v)))n++;}return n;},
IF:a=>{if(a.length<2|a.length>3)return'#VALUE!';const c=B(V(a[0]));if(isE(c))return c;return c?V(a[1]):a.length==3?V(a[2]):false;},
VLOOKUP:a=>{const w=lk(a,3);if(isE(w))return w;const[v,q]=w;const col=D(a[2]);if(isE(col))return col;const ap=a.length==4?B(V(a[3])):true;if(isE(ap))return ap;if(col<1)return'#VALUE!';if(col>q[2]-q[0]+1)return'#REF!';const k=L(v,A([q[0],q[1],q[0],q[3]]),ap?1:0);return k<0?'#N/A':G(q[0]+col-1,q[1]+k);},
INDEX:a=>{if(a.length<2|a.length>3)return'#VALUE!';const q=rc(a[0]);if(!q)return'#VALUE!';let row=D(a[1]);if(isE(row))return row;let col=1;if(a.length==3){col=D(a[2]);if(isE(col))return col;}else if(q[1]==q[3]){col=row;row=1;}if(row<1||col<1)return'#VALUE!';if(row>q[3]-q[1]+1||col>q[2]-q[0]+1)return'#REF!';return G(q[0]+col-1,q[1]+row-1);},
MATCH:a=>{const w=lk(a,2);if(isE(w))return w;const[v,q]=w;let t=1;if(a.length==3){t=D(a[2]);if(isE(t))return t;t=Math.sign(t);}if(q[1]!=q[3]&&q[0]!=q[2])return'#N/A';const k=L(v,A(q),t);return k<0?'#N/A':k+1;},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?A(q):[V(x)]){const t=T(v);if(isE(t))return t;s+=t;}}return s;},
LEFT:a=>S(a,1),
RIGHT:a=>S(a,0),
LEN:a=>{if(a.length!=1)return'#VALUE!';const t=T(V(a[0]));return isE(t)?t:t.length;},
DATE:a=>{if(a.length!=3)return'#VALUE!';const p=a.map(D);const e=p.find(isE);if(e)return e;const[y,m,d]=p;if(y<1900||y>9999)return'#NUM!';const s=Date.UTC(y,m-1,d)/864e5+25569;return s>=61&&s<=2958465?s:'#NUM!';},
YEAR:a=>Y2(a,0),
MONTH:a=>Y2(a,1),
DAY:a=>Y2(a,2),
};
const V=n=>n[0]=='l'?n[1]:n[0]=='g'?n[2]?G(n[1][0],n[1][1]):'#VALUE!':n[0]=='f'?FN[n[1]]?FN[n[1]](n[2]):'#NAME?':Z(n[1],V(n[2]),V(n[3]));
function Z(op,a,b){
if(op=='&'){const s=T(a),t=T(b);return isE(s)?s:isE(t)?t:s+t;}
if('<>='.includes(op[0])){if(isE(a))return a;if(isE(b))return b;const o=R(a,b);return{'=':o==0,'<>':o!=0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op];}
const x=N(a),y=N(b);if(isE(x))return x;if(isE(y))return y;
if(op!='/'&&op!='^')return H(op=='+'?x+y:op=='-'?x-y:x*y);
if(op=='/')return y==0?'#DIV/0!':H(x/y);
if(x==0&&y<=0)return y==0?'#NUM!':'#DIV/0!';
return H(x**y);
}
const fm=v=>isE(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):String(v);
return F.map(f=>f.f+'\t'+fm(G(f.c,f.r))).join('\n');
}
for(const id of fs.readdirSync(I)){const d=O+'/'+id;fs.mkdirSync(d,{recursive:true});fs.writeFileSync(d+'/values.txt',W(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));}
