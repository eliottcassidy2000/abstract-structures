# Depth-eight mod-8 wall: eleven fixed comparisons and sharp real-prime span 62

Fix the virtual initial gap 1, eight positive even gaps, exact span, and the whole absolute-difference triangle modulo 8. The first seven derived wall heights are certified as 1. Classify the last height as 1 or larger. As in [the exhaustive fold census](https://github.com/eliottcassidy2000/abstract-structures/blob/dff1056db08649d6902c693d22423b9e51ba1d6f/research/gilbreath-virtual-wall-full-residue-alias-sharp-depth-eight.md), each set of nine odd-prime offsets must be wheel-admissible. A comparison at address (r,j), with row zero the input, reports whether input j+1 is strictly smaller than input j; equality is coded as nondecrease.

**Eleven** physical comparison addresses are necessary and sufficient if fixed before the report. The optimum bank is unique:

    (0,4) (0,5) (0,6) (1,4) (1,5) (2,2) (2,3) (2,4) (3,2) (3,3) (4,2)

If the bank can depend on the entire reported residue array and span, the worst case is **six**. These two bounds are unchanged if one only asks to distinguish pairs with a common admissible wheel phase. This extends [Hadamard's mod-16 to mod-64 comparison counts](https://github.com/eliottcassidy2000/math/blob/9c7a36033c047f29d87da038cf8d1ab2ad47e3c5/research/gilbreath-depth-eight-residue-alias-sharp-comparison-banks.md). The singleton difference sets also imply that one erasure cannot be absorbed by reading extra distinct sign addresses alone. Information already contained in the reported residue board does not separate that pair.

For the fixed lower bound, reduce the family of comparison disagreement sets to its inclusion-minimal sets. There are 12: the ten singleton addresses in the displayed bank other than (1,4), and
     
    {(1,4),(5,2)},   {(0,7),(1,4),(2,5)}.
     
These two nonsingleton sets force (1,4) if only one more read is paid. The informed-bank bound follows by the same exact hitting-set check inside each record. In the common-wheel model the numbers of ambiguous records requiring 1,2,3,4,5,6 reads are 550,68,18,20,10,1. The replay uses only disjoint clean/rival pairs in the same public record, and where requested filters their union for admissibility.

## The minimum span is attained on actual consecutive-prime windows

The span-62 minimum for this full mod-8 model is not merely wheel-admissible. Starting at **202,327,241** and **4,203,581**, respectively, the consecutive even gap lists are

    2,4,6,6,2,10,18,14
    2,4,6,6,2,10, 2,30

Prepending the virtual 1 gives terminal heights **1 and 9** and identical residues at every cell mod 8. Both start-to-finish spans are exactly 62. Trial division through the square root of the largest endpoint checks the entire interval, including the skips. This does not make the prepended 1 a genuine prime gap.

An exact segmented scan through starts 400,000,000 finds five mod-8 admissible template pairs with both translates realized and none among the mod-16,32,64 pairs. A finite scan is not an exclusion beyond that range. This is a stronger data lock than matching input residues alone, as in [the mod-24 interior example](https://github.com/eliottcassidy2000/math/blob/9ecb700c1248dddf76166ecb288f98c9f2513474/research/gilbreath-first-odd-prime-wheel-aliases-before-and-after-sign-bit.md).

## Replay (standalone JS)

First invert the folds to regenerate candidate pairs. A bubble-up disagreement set is the subset of physical signs that differ. The extra segmented scan is optional: call result with true to reproduce the 400-million enumeration; by default it prints the sign banks, enough to validate the structural conclusions.

```js
function result(doPrimeScan=false){
const R=(G)=>{const a=[G];while(a.at(-1).length>1){const b=a.at(-1);a.push(b.slice(1).map((x,i)=>Math.abs(x-b[i])));}return a;};
const ok=S=>[3,5,7].every(p=>p>S.length||new Set(S.map(x=>x%p)).size<p);
const add=(G)=>{let C=[0,2];const q=G.length?R(G):[];for(const a of q.slice().reverse()){let u=a.at(-1);C=[...new Set(C.flatMap(x=>[u+x,u-x]).filter(y=>y>=0))];}return C.filter(x=>x>0&&x%2===0).sort((a,b)=>a-b);};
function run(d){
 const banks=Array.from({length:d+1},()=>[]);const f=(G,S)=>{banks[G.length].push([G,S]);if(G.length===d)return;for(const g of add(G)){const t=[...S,S.at(-1)+g];if(ok(t))f([...G,g],t)}};f([],[0]);
 const good=banks[d],B=banks[d-1];const a=Array.from({length:7},(_,i)=>({mod:2**(i+2),min:Infinity,ct:0,w:null,all:[]}));
 const spans=[...new Set(good.map(x=>x[1].at(-1)))];for(const row of a.filter(r=>r.mod>=8&&r.mod<=64)){const q=row.mod,E=new Map();
  for(const [G,S] of good){const L=S.at(-1),z=R([1,...G]),key=JSON.stringify([L,z.map(r=>r.map(x=>x%q))]);let x=E.get(key)??[];x.push(G);E.set(key,x);}
  for(const [G,S] of B)for(const L of spans){
   const g=L-S.at(-1);if(g<=0)continue;const S1=[...S,L];if(!ok(S1))continue;const z=R([1,...G,g]),h=z.at(-1)[0];if(h<=1)continue;
   const key=JSON.stringify([L,z.map(r=>r.map(x=>x%q))]),C=E.get(key);if(!C)continue;
   row.ct+=C.length; for(const G0 of C)row.all.push([G0,[...G,g],h,L]);if(L<row.min){row.min=L;row.w=[C[0],[...G,g],h];}
  }
 }
 return {d,sizes:banks.map(x=>x.length),max:Math.max(...good.map(x=>x[1].at(-1))),a};}
const Q=run(8);
const chars=[];for(let i=0;i<8;i++)for(let j=0;j<8-i;j++)chars.push([i,j]);
const pc=m=>{let k=0;for(;m;m&=m-1n)k++;return k};
const sh=m=>chars.filter((_,i)=>m>>BigInt(i)&1n);
const offsets=g=>g.reduce((a,x)=>[...a,a.at(-1)+x],[0]);
const sig=(a,b)=>{a=R([1,...a]);b=R([1,...b]);return chars.reduce((m,[i,j],k)=>(a[i][j+1]<a[i][j])!==(b[i][j+1]<b[i][j])?m|(1n<<BigInt(k)):m,0n)};
const common=(a,b)=>{const u=[...new Set([...offsets(a),...offsets(b)])];return [3,5,7,11,13,17].every(p=>new Set(u.map(x=>x%p)).size<p);};
function hit(C){const X=[];for(const b of [...new Set(C)].sort((a,b)=>pc(a)-pc(b)))if(!X.some(a=>(a&b)===a))X.push(b);
let best=37,ct=0,w=null;const memo=new Set();function f(m){if(memo.has(m))return;memo.add(m);let k=pc(m);if(k>best)return;const a=X.find(b=>!(b&m));if(a!==undefined){if(k<best)for(let b=a;b;b&=b-1n)f(m|(b&-b));return;}if(k<best){best=k;ct=0;w=sh(m);}ct++;}f(0n);return {best,ct,w,essential:X.map(sh)};}
function summarize(Q){const out=[];for(const {mod,all} of Q.a.filter(a=>a.ct))for(const [tag,list] of [["separate",all],["common",all.filter(([a,b])=>common(a,b))]]){
 const bucket=new Map(),ds=[];
 for(const [a,b,_,L] of list){const key=JSON.stringify([L,R([1,...a]).map(row=>row.map(x=>x%mod))]),d=sig(a,b);if(!bucket.has(key))bucket.set(key,[]);bucket.get(key).push(d);ds.push(d);}
 if(ds.some(m=>!m))throw Error("undetectable sign alias");
 const h={};for(const C of bucket.values()){const k=hit(C).best;h[k]=(h[k]||0)+1;}
 out.push({mod,tag,count:list.length,known_record:h,...hit(ds)});
}return out;}
const C=Q.a.filter(x=>x.ct).map(x=>[x.mod,x.all]);
const check=(n,g)=>{const P=g.reduce((a,x)=>[...a,a.at(-1)+x],[n]);const prime=x=>{for(let p=2;p*p<=x;p++)if(x%p===0)return false;return true};const L=Array.from({length:P.at(-1)-n+1},(_,i)=>n+i).filter(prime);if(JSON.stringify(L)!==JSON.stringify(P))throw Error("not consecutive"); return L;};
const starts=[check(202327241,[2,4,6,6,2,10,18,14]),check(4203581,[2,4,6,6,2,10,2,30])];
const sign=summarize(Q);
if(!doPrimeScan)return {sign,starts};
const primeScan=()=>{
const targets=new Map();
const key=g=>g.reduce((a,x,i)=>a+(i<4?x*512**i:x*512**(i-4)*512**4),0);
function split(g){let a=0,b=0;for(let j=0;j<4;j++){a=a*512+g[j];b=b*512+g[j+4];}return [a,b];}
for(const [q,v] of C)for(const [a,b] of v)for(const g of [a,b]){const [x,y]=split(g);let m=targets.get(y);if(!m){m=new Map();targets.set(y,m)}if(!m.has(x))m.set(x,{first:null,ct:0});}
function scan(N){
const B=1<<20,base=[],buf=new Uint8Array(B),w=new Int32Array(8);let prev=2,t=0,n=0;
for(let p=3;p*p<=N+510;p+=2)if(base.every(q=>p%q||q*q>p))base.push(p);
for(let L=3;L<=N+510;L+=2*B){let u=Math.min(B,1+Math.floor((N+510-L)/2));buf.fill(0);
 for(const p of base){if(p*p>L+2*(u-1))break;let z=Math.max(p*p,Math.ceil(L/p)*p);if(z%2===0)z+=p;for(let j=(z-L)/2;j<u;j+=p)buf[j]=1;}
 for(let j=0;j<u;j++)if(!buf[j]){const x=L+2*j;w[t]=x-prev;prev=x;t=(t+1)&7;
 if(++n<9)continue;
 const y=((w[(t+4)&7]*512+w[(t+5)&7])*512+w[(t+6)&7])*512+w[(t+7)&7];
 const m=targets.get(y);if(!m)continue;
 const a=((w[t]*512+w[(t+1)&7])*512+w[(t+2)&7])*512+w[(t+3)&7];const h=m.get(a);if(!h||w.some(x=>x>=512))continue;
 const s=x-w.reduce((a,b)=>a+b,0);if(s<=N){h.ct++;if(h.first===null)h.first=s;}
 }
}
const out=[];for(const [q,v] of C){let matches=0,min=null,maxStart=Infinity;let found=[];for(const [a,b,h,L] of v){const hit=g=>{const [x,y]=split(g);return targets.get(y).get(x);};
 const A=hit(a),B=hit(b);if(A.first===null||B.first===null)continue;matches++;const w=[a,b,A.first,B.first,h,L]; if(min===null||L<min[5])min=w;const m=Math.max(A.first,B.first);if(m<maxStart){maxStart=m;found=w;}
}out.push([q,matches,min,found]);}
return out;
}
return scan(400000000);
};return {sign,starts,primeScan:primeScan()};
}
console.log(JSON.stringify(result(false),null,2));
```

## Three archive transfers

- [Hurwitz–Markov–Pell cannonball sidecar](https://github.com/eliottcassidy2000/math/commit/ddbf1758aca015e90d65d3832e2d98413f37763b): an inverse recurrence yields the candidate set before testing extra integrality conditions; here fold inversion comes before wheel and prime tests.
- [Bott/octonion rank-frontier audit](https://github.com/eliottcassidy2000/math/commit/159d3c713c23fae2ddfdb026f43ed7cd8570eebb): a global list of observable directions can cost more than a bank chosen in the visible fiber; here that is eleven rather than six.
- [Golay–Leech sum guard](https://github.com/eliottcassidy2000/math/commit/f74dea9e0faee5895ae8db9e752c132b052c762d): recover an address and check the remaining guard separately; a matching residue word is not a primality or a height certificate.
