import*as s from'node:fs';
const I='/input',O='/output',F=c=>({e:c}),X=v=>v&&v.e,fl=Math.floor,nn=v=>typeof v=='number',ns=v=>typeof v=='string',nb=v=>typeof v=='boolean';
const ev=F('#VALUE!'),ed=F('#DIV/0!'),er=F('#REF!'),en=F('#N/A'),eu=F('#NUM!');
const R=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;let m,TOP;
const N=v=>nn(v)?v:v==null?0:X(v)?v:nb(v)?v?1:0:(m=R.exec(v))?m[2]?+m[1]/100:+m[1]:ev;
const T=v=>ns(v)?v:v==null?'':X(v)?v:nb(v)?v?'TRUE':'FALSE':v==0?'0':''+ +v.toPrecision(15);
const B=v=>nb(v)?v:X(v)?v:v==null?false:nn(v)?v!=0:({TRUE:true,FALSE:false}[v.toUpperCase()]??ev);
const K=v=>nn(v)?0:ns(v)?1:2;
const C=(a,b)=>{a=a??(nn(b)?0:ns(b)?'':!1);b=b??(nn(a)?0:ns(a)?'':!1);const x=K(a),y=K(b);if(x!=y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase();return a<b?-1:a>b?1:0;}return(a=+a)<(b=+b)?-1:a>b?1:0;};
const J=x=>isFinite(x)?x:eu;
const TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function parse(src){const ts=[];let i=0;TOK.lastIndex=0;
while(m=TOK.exec(src))ts.push(m);
const op=v=>ts[i]?.[5]===v;
const bin=(n,o)=>()=>{let a=n();while(o.includes(ts[i]?.[5]))a=['b',ts[i++][5],a,n()];return a;};
const prim=()=>{const t=ts[i++];
if(t[1])return['l',+t[1]];
if(t[2])return['l',t[2].slice(1,-1).replaceAll('""','"')];
if(t[3]){const[p,q=p]=t[3].replaceAll('$','').split(':').map(z=>[z.charCodeAt(0)-64,+z.slice(1)]);return['g',{c1:Math.min(p[0],q[0]),r1:Math.min(p[1],q[1]),c2:Math.max(p[0],q[0]),r2:Math.max(p[1],q[1])},p===q];}
if(t[4]){const w=t[4].toUpperCase(),a=[];if(!op('('))return['l',{TRUE:true,FALSE:false}[w]??F('#NAME?')];for(i++;!op(')');op(',')&&i++)a.push(cmp());i++;return['f',w,a];}
const e=cmp();return++i,e;};
const un=()=>op('-')?(i++,['b','-',['l',0],un()]):op('+')?(i++,un()):prim();
const pct=()=>{let a=un();for(;op('%');i++)a=['b','/',a,['l',100]];return a;};
const cmp=bin(bin(bin(bin(bin(pct,'^'),'*/'),'+-'),'&'),'<=<>=');
return cmp();}
function wb(text){const M={},ord=[];
for(const line of text.split('\n'))if(line){const[ref,s]=line.split('\t'),c=ref.charCodeAt(0)-64,r=+ref.slice(1),x={c,r};
if(s[0]=='='){x.a=parse(s.slice(1));x.f=1;ord.push([ref,c,r]);}
else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
M[r*32+c]=x;}
const G=(c,r)=>{const x=M[r*32+c];if(!x)return null;if(!x.f)return x.v;if(x.v!==undefined)return x.v;if(x.b)return F('#CIRC!');const o=TOP;TOP=x;x.b=1;const v=V(x.a);x.b=0;TOP=o;return x.v=x.y?F('#CIRC!'):v??0;};
const Rc=n=>n[0]=='g'?n[1]:null;
const A=(q,f)=>{TOP.y|=TOP.c>=q.c1&&TOP.c<=q.c2&&TOP.r>=q.r1&&TOP.r<=q.r2;const o=[];for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;c++){if(f&&c>q.c1)break;o.push(G(c,r));}return o;};
const L=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||X(x)||K(x)!=K(v))continue;const o=C(x,v);if(t==0){if(o==0)return k;}else if(t>0?o<=0:o>=0)f=k;else break;}return f;};
const Cn=(a,l,h)=>a.length>=l&&a.length<=h;
const I2=v=>(x=>X(x)?x:Math.trunc(x))(N(V(v)));
const Z=(a,g)=>{const o=[];for(const n of a){const q=Rc(n);if(q)for(const v of A(q)){if(X(v))return v;if(nn(v))o.push(v);}else{const v=N(V(n));if(X(v))return v;o.push(v);}}return g(o);};
const S2=(a,l)=>{if(!Cn(a,1,2))return ev;const t=T(V(a[0]));if(X(t))return t;let n=a[1]?I2(a[1]):1;if(X(n))return n;if(n<0)return ev;return l?t.slice(0,n):n==0?'':t.slice(-n);};
const P2=(a,k)=>{if(!Cn(a,1,1))return ev;let n=N(V(a[0]));if(X(n))return n;n=fl(n);if(n<61||n>2958465)return eu;const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];};
const W={SUM:a=>Z(a,x=>J(x.reduce((s,y)=>s+y,0))),AVERAGE:a=>Z(a,x=>x.length?J(x.reduce((s,y)=>s+y,0)/x.length):ed),MIN:a=>Z(a,x=>x.length?x.reduce((m,y)=>y<m?y:m):0),MAX:a=>Z(a,x=>x.length?x.reduce((m,y)=>y>m?y:m):0),
COUNT:a=>{let n=0;for(const x of a){const q=Rc(x);if(q){for(const v of A(q))if(nn(v))n++;}else{const v=V(x);if(nn(v)||nb(v)||(ns(v)&&!X(N(v))))n++;}}return n;},
IF:a=>{if(!Cn(a,2,3))return ev;const c=B(V(a[0]));if(X(c))return c;return c?V(a[1]):a[2]?V(a[2]):false;},
VLOOKUP:a=>{if(!Cn(a,3,4))return ev;const v=V(a[0]);if(X(v))return v;if(v==null)return en;const q=Rc(a[1]);if(!q)return ev;let c=I2(a[2]);if(X(c))return c;let p=a[3]?B(V(a[3])):true;if(X(p))return p;if(c<1)return ev;if(c>q.c2-q.c1+1)return er;const k=L(v,A(q,1),p?1:0);return k<0?en:G(q.c1+c-1,q.r1+k);},
INDEX:a=>{if(!Cn(a,2,3))return ev;const q=Rc(a[0]);if(!q)return ev;let r=I2(a[1]);if(X(r))return r;let c=1;if(a[2]){c=I2(a[2]);if(X(c))return c;}else if(q.r1==q.r2&&q.c2>q.c1){c=r;r=1;}if(r<1||c<1)return ev;if(r>q.r2-q.r1+1||c>q.c2-q.c1+1)return er;return G(q.c1+c-1,q.r1+r-1);},
MATCH:a=>{if(!Cn(a,2,3))return ev;const v=V(a[0]);if(X(v))return v;if(v==null)return en;const q=Rc(a[1]);if(!q)return ev;let t=1;if(a[2]){t=I2(a[2]);if(X(t))return t;t=Math.sign(t);}if(q.r1!=q.r2&&q.c1!=q.c2)return en;const k=L(v,A(q),t);return k<0?en:k+1;},
CONCAT:a=>{let s='';for(const n of a){const q=Rc(n);for(const v of q?A(q):[V(n)]){const t=T(v);if(X(t))return t;s+=t;}}return s;},
LEFT:a=>S2(a,1),RIGHT:a=>S2(a,0),
LEN:a=>{if(!Cn(a,1,1))return ev;const t=T(V(a[0]));return X(t)?t:t.length;},
DATE:a=>{if(!Cn(a,3,3))return ev;const p=[];for(const n of a){const x=I2(n);if(X(x))return x;p.push(x);}if(p[0]<1900||p[0]>9999)return eu;const t=p[0]*12+p[1]-1,yy=fl(t/12),d=new Date(0);d.setUTCFullYear(yy,t-yy*12,1);const s=d/864e5+25569+p[2]-1;return s<61||s>2958465||s!=s?eu:s;},
YEAR:a=>P2(a,0),MONTH:a=>P2(a,1),DAY:a=>P2(a,2)};
const Y=(op,a,b)=>{if(op=='&'){const s=T(a);if(X(s))return s;const t=T(b);return X(t)?t:s+t;}
if('<>='.includes(op[0])){if(X(a))return a;if(X(b))return b;const o=C(a,b);return op=='='?o==0:op=='<>'?o!=0:op=='<'?o<0:op=='>'?o>0:op=='<='?o<=0:o>=0;}
const x=N(a);if(X(x))return x;const y=N(b);if(X(y))return y;
if(op=='/')return y==0?ed:J(x/y);
if(op=='^'){if(x==0&&y<=0)return y?ed:eu;const p=x**y;return p!=p?eu:J(p);}
return J(op=='+'?x+y:op=='-'?x-y:x*y);};
function V(n){const k=n[0];return k=='l'?n[1]:k=='g'?n[2]?G(n[1].c1,n[1].r1):ev:k=='f'?(W[n[1]]||(a=>F('#NAME?')))(n[2]):Y(n[1],V(n[2]),V(n[3]));}
const fmt=v=>X(v)?v.e:ns(v)?JSON.stringify(v):nb(v)?v?'TRUE':'FALSE':String(v||0);
return ord.map(a=>`${a[0]}\t${fmt(G(a[1],a[2]))}\n`).join('');}
for(const id of s.readdirSync(I)){s.mkdirSync(`${O}/${id}`,{recursive:true});s.writeFileSync(`${O}/${id}/values.txt`,wb(s.readFileSync(`${I}/${id}/workbook.txt`,'utf8')));}
