# The depth-31 repair square has 167 single-switch extensions, but they do not compose

Start with the [depth-31 repair square](https://github.com/eliottcassidy2000/math/blob/cc98a21c3f25cb1354b5874ad90333f327c2ee9c/research/heraclitus-gilbreath-hub-depth31-two-switch-repair-square.md). A new binary switch is a named unmarked block and one alternative digit. Keep all four original core failure patterns on both settings of the new switch. Also require each noncore depth-31 permissive prime to retain a *single* phase across all eight corners; test any additional primes up to the union cutoff.

Of 244 candidate switches, **225** preserve the four core labels, and **167** also preserve a common noncore phase bank. The remaining 58 are vetoed by exactly 18 distinct primes: 48 switches have one veto, eight have two, and two have three. This is a full census for the named square, not a maximum over squares.

Two individually legal switches need not compose. At (return, block) (1,3) and (28,2), take the alternative 0→1 at both. All 16 tapes still have their prescribed core labels, but their union covers every residue mod **1151**. Neither added switch by itself covers that prime. By contrast, switching 0→1 at (1,1) and (1,2) does give a legal 16-corner box. Both 16-corner unions have 5,605 offsets, so the union size does not distinguish them.

The bank is the one in the [anchored phase-box atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/8adb5c3a763ea8cfd7784d8a3b6d8db9720ba05a/abstract-concepts/gilbreath-eighteen-anchor-largest-fixed-phase-extension.md), but with an extra condition absent from that earlier all-on count: named *failures* must survive as well as passes. For passes, adding a choice can only remove common phases. For named failures it is necessary to check individual corners; full coverage by their union does not prove full coverage by every corner. Neither test proves an actual prime run.

## Three archive connections

- [Triangular towers](https://github.com/eliottcassidy2000/math/blob/20094eb01acb95dc9230c5169dcb72a99d7b9a6b/07-reflections/two-triangular-towers-the-unique-shared-block-and-the-pell-bridge-s712.md): endpoint equality is sharper than equality of aggregate sums; the two 5,605-offset unions likewise differ in endpoint residues.
- [Simplex–cuboid work](https://github.com/eliottcassidy2000/math/blob/dd228b265c0bfd3bb391369cd225587921577c10/05-knowledge/results/simplex_cuboid_hilbert.out): splitting the cube into ordered simplices motivates retaining the full marked corner, not a pooled cube size. Only this elementary decomposition is used, not the file's Dehn conjectures.
- [Two-arc K4 selector and dyadic toothpicks](https://github.com/eliottcassidy2000/math/blob/fac47c0fafed9bc692c8f4e3b33a9b5ff9537e8f/research/k4-toothpick-chan-pak-and-signed-partner-read.md): a pair of switches can preserve a coarse read while losing a finer one. Here the core labels are exactly preserved while the noncore shared phase disappears.

## Standalone replay (JavaScript)

```js

function shortest(a,b,H,x0,ps){
 const d=Math.floor((H-b-x0)/a)+1,W=ps.reduce((n,p)=>n*p),N=d*W,ok=new Uint8Array(W);
 const m=(z)=>(z%W+W)%W;for(let r=0;r<W;r++)ok[r]=ps.every(p=>r%p);
 // Solve one parity chart; reversed, negated visits give the twin chart.
 const A=Array.from({length:N},()=>[]),B=Array.from({length:N},()=>[]);
 for(let j=0;j<d;j++)for(let r=0;r<W;r++){
  const x=x0+a*j,e=j%2;if(!ok[m(r-2*x)]||!ok[m(r+2*b*e)]||!ok[m(r+2*x+2*b)])continue;
  for(const k of [j-1,j+1])if(k>=0&&k<d){
   const y=x0+a*k,z=m(r+2*(x+y)+2*b),ee=k%2;
   if(!ok[m(z-2*y)]||!ok[m(z+2*b*ee)]||!ok[m(z+2*y+2*b)])continue;
   const s=j*W+r,t=k*W+z;A[s].push(t);B[t].push(s);
  }
 }
 const order=[],seen=new Uint8Array(N);
 function forest(s){seen[s]=1;for(const u of A[s])if(!seen[u])forest(u);order.push(s);}
 for(let s=0;s<N;s++)if(!seen[s])forest(s);
 const label=new Int32Array(N).fill(-1),comps=[];
 for(let i=order.length-1;i>=0;i--){const s=order[i];if(label[s]>=0)continue;const stack=[s];label[s]=comps.length;for(const u of stack)for(const v of B[u])if(label[v]<0){label[v]=comps.length;stack.push(v);}comps.push(stack);}
 let best=1e9,cert=null,starts=0;const stamp=new Uint32Array(N),dist=new Uint16Array(N),pre=new Int32Array(N),Q=new Int32Array(N);
 for(const C of comps)if(C.length>1)for(const s of C){starts++;
  let qh=0,qt=0;Q[qt++]=s;stamp[s]=starts;dist[s]=0;
  while(qh<qt){const u=Q[qh++],D=dist[u]+1;if(D>=best)break;
   for(const v of A[u])if(label[u]===label[v]){
    if(v===s){best=D;cert=[];let x=u;while(x!==s){cert.push(x);x=pre[x];}cert.push(s);cert.reverse();break;}
    if(stamp[v]!==starts){stamp[v]=starts;dist[v]=D;pre[v]=u;Q[qt++]=v;}
   }
  }
 }
 const j=cert?.map(n=>Math.floor(n/W)),x=j?.map(j=>x0+a*j);
 const gaps=x?.flatMap((y,i)=>j[i]%2?[y+b,y]:[y,y+b]);
 return {A,all:comps,d,W,starts,comps:comps.filter(c=>c.length>1).map(x=>x.length),best:cert?best:null,startsAt:cert?.[0],gaps,advance:gaps?.reduce((s,h)=>s+2*h,0)};
}

const {A,all:components,W}=shortest(15,162,291,9,[7,11,13]);
const C=new Set(components.find(c=>c.length>1)),r=5092,x=u=>9+15*Math.floor(u/W),e=u=>Math.floor(u/W)%2;
const words=[];function go(u,S){for(const t of A[u])if(C.has(t)){if(t===r)words.push(S.slice());else go(t,[...S,t]);}}go(r,[r]);
const marks=words[0].filter(t=>words.every(w=>w.includes(t)));
const blocks=[];
for(let i=0;i<marks.length;i++){
 const choices=new Set;let base=0;
 for(const w of words){
  const l=w.indexOf(marks[i]),h=i+1<marks.length?w.indexOf(marks[i+1]):w.length;
  base=w.slice(0,l).reduce((n,u)=>n+4*x(u)+324,0);choices.add(w.slice(l,h).join(","));
 }
 blocks.push([...choices].map(q=>{let P=base;const O=[P];for(const n of q.split(",").map(Number)){
   O.push(P+2*(x(n)+162*e(n)));P+=4*x(n)+324;O.push(P);
 }return O;}));
}
if(words.length!==108||marks.length!==69||blocks.filter(B=>B.length>1).map(B=>B.length).join()!=="3,3,2,2,3")throw Error("factor");

const O=blocks.reduce((S,B)=>S.flatMap(s=>B.map(x=>Array.from(new Set([...s,...x])))),[[]]);
function gen(m){const all=[],P=[];for(let p=2;p<=180*m+1;p++)if(P.every(q=>p%q)){P.push(p);if(p<17)continue;const R=Array.from({length:p},()=>[]);O.forEach((w,i)=>{const bad=new Uint8Array(p);for(const o of w)bad[(p-o%p)%p]=1;for(let r=0;r<p;r++)if(!bad[r])R[r].push(i);}); const H=R.map((_,r)=>Array.from({length:m},(_,j)=>R[(r+60060*j)%p])).filter(h=>h.every(q=>q.length));if(H.length)all.push({p,H,n:H.reduce((s,h)=>s+h.reduce((z,q)=>z*q.length,1),0)});}return all.sort((a,b)=>a.n-b.n||a.p-b.p);}

const WW=[0,27,27,12,3,3,24,36,80,27,5,0,26,0,0,1,72,6,3,10,26,25,0,0,2,32,72,72,0,0,14],core=[853,911,1231],rad=[3,3,2,2,3],S=[36,12,6,3,1];
const rows=(q)=>[0,1,2,3].map(k=>q.map((a,j)=>j===6?a+2*(k>>1):j===7?a+(k&1):a));
const off=q=>[...new Set(q.flatMap((i,j)=>O[i].map(x=>x+60060*j)))];
const U0=rows(WW).map(off), union=a=>[...new Set(a.flat())], U=union(U0);
const target=U0.map(a=>core.map(p=>new Set(a.map(x=>x%p)).size===p));
const P=gen(31).map(x=>x.p),Ps=[];
for(let p=2;p<=U.length+200;p++)if(Ps.every(q=>p%q))Ps.push(p);
const guards=[...P,...Ps.filter(p=>p>5581)].filter(p=>!core.includes(p));
const allowed=guards.map(p=>{const M=new Uint8Array(p).fill(1);for(const o of U)M[o%p]=0;return [p,M,M.reduce((a,b)=>a+b,0)];});
if(allowed.some(x=>!x[2]))throw Error("base");
const Uset=new Set(U);let coreok=[],good=[],veto=[];
for(let j=0;j<31;j++)for(let d=0;d<5;d++)if(d!==4||j!==6&&j!==7){
 const old=Math.floor(WW[j]/S[d])%rad[d];
 for(let v=0;v<rad[d];v++)if(v!==old){const X=WW.slice();X[j]+=(v-old)*S[d];const V0=rows(X).map(off),V=union(V0); if(union([U,V]).length>U.length+200)throw Error('cutoff');
  if(JSON.stringify(V0.map(a=>core.map(p=>new Set(a.map(x=>x%p)).size===p)))!==JSON.stringify(target))continue;
  const t=[j+1,d+1,old,v];coreok.push(t);const add=V.filter(x=>!Uset.has(x));const bad=allowed.filter(([p,M,n])=>new Set(add.map(o=>o%p).filter(r=>M[r])).size===n).map(a=>a[0]);
  if(!bad.length)good.push(t);else veto.push([t,bad]);
 }
}

if(coreok.length!==225||good.length!==167||veto.length!==58||new Set(veto.flatMap(x=>x[1])).size!==18)throw Error("census");
if([1,2,3].map(k=>veto.filter(x=>x[1].length===k).length).join()!=="48,8,2")throw Error("veto");
for(const [g,h,expect] of [[[1,1,0,1],[1,2,0,1],[]],[[1,3,0,1],[28,2,0,1],[1151]]]){
 const L=[];for(let b=0;b<4;b++){
  const X=WW.slice();[g,h].forEach(([j,d,o,v],i)=>{if((b>>i)&1)X[j-1]+=(v-o)*S[d-1];});
  const C=rows(X).map(off);L.push(...C);
  if(JSON.stringify(C.map(a=>core.map(p=>new Set(a.map(x=>x%p)).size===p)))!==JSON.stringify(target))throw Error("core");
 }
 const Y=union(L);
 if(Y.length!==5605||JSON.stringify(guards.filter(p=>new Set(Y.map(o=>o%p)).size===p))!==JSON.stringify(expect))throw Error("joint");
}
```
