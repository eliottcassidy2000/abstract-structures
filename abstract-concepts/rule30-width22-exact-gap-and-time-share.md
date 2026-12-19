# Rule 30 width 22: the exact new maximizing gap cycle

Enforce sites +1 through +22 under an alternating center, leaving **only the exterior input** at +23 free. The width-21 optimizer 3411 [dies at this depth](https://github.com/eliottcassidy2000/math/blob/d647eb302b4ca75771c27cc0ef0b4188021fe6f5/research/rule30-width22-critical-gap-cycle-excluded-linear-deficit.md). The exact replacements for the asymptotic shares are

    limsup K/m  ≤ 3/14,
    limsup 4K/L ≤ 6/23.

Here K is the number of gaps with three zeros, m is the total number of complete gaps, and L=Σ(g+1) is the time in zero-phase samples. Both are sharp in the width-22 free-exterior model. This improves the conditional singleton bounds, not the status of alternation.

## Integer certificate and matching lower bound

Use the exact deterministic subset transfer from the [width-21 frequency proof](https://github.com/eliottcassidy2000/math/blob/94b1e121e31c64be30898672a1bf4557d8753cce/research/rule30-width21-sharp-gap-three-frequency-and-time-share.md), now at width 22. It has 6,547 reachable states. Give each edge of gap g integer weights 14·1{g=3}−3 and 46·1{g=3}−3(g+1), respectively. With all vertices initialized at zero, relaxation finds potentials of maxima 77 and 238. Every inequality is verified, giving finite bounds 14K−3m≤77 and 46K−3L≤238, even for intervals that start later in the path.

The common critical cycle is unique for both weights. In each tight-edge graph delete vertices with no remaining predecessor or successor. Exactly the same 14 edges survive. Starting from the initial first-mark subset, prefix `111341134111341` reaches vertex 5522, where `41341134111341` is a return word. It has 3 three-zero gaps, spans 14 gaps and 46 samples, and therefore attains both ratios. Repeating the return gives a coherent infinite history by finite branching. The 14-gap cycle shares its weights with the cheap 21-site excursion, but the precise word matters; the old optimizer 3411 is not the new witness.

## Standalone replay

The incoming bit is branched at every elementary update, not the outgoing retained bit; see the [free-output projection check](https://github.com/eliottcassidy2000/abstract-structures/blob/0982576e3744b88d6537284648ab02f03350282c/abstract-concepts/rule30-23-site-obstruction-to-3411-gap-extremizer.md).

~~~js
function fullGapGraph(w){
 const N=1<<w,M=N-1,F=(s,c,e)=>(((s<<1)|c)^(s|((s>>1)|(e<<(w-1)))))&M;
 const marks=new Int32Array(N),buf=new Uint32Array(N);let stamp=0;
 function step(S,b){
  stamp++;let n=0;
  for(let i=0;i<S.length;i++){
   const s=S[i];if((s&1)!==b)continue;const x=F(s,0,0),y=F(s,0,1);
   for(const z of [F(x,1,0),F(x,1,1),F(y,1,0),F(y,1,1)])if(marks[z]!==stamp){marks[z]=stamp;buf[n++]=z;}
  }
  return buf.slice(0,n).sort();
 }
 
const least=step(Uint32Array.from({length:N},(_,i)=>i),1);
function key(S){let a=0,b=0;for(let i=0;i<S.length;i++){a=(a+Math.imul(S[i]+1,2654435761^(i<<4)))|0;b=Math.imul(31,b)^S[i];}return S.length+":"+a+":"+b;}
const Q=[least],seen=new Map([[key(least),[0]]]),E=[];
for(let i=0;i<Q.length;i++){
 let S=Q[i];E[i]=[];
 for(let gap=1;gap<=4;gap++){
  S=step(S,0);const R=step(S,1);if(!R.length){E[i].push(-1);continue;}
  const k=key(R),a=seen.get(k)??[];let z=a.find(u=>R.every((v,j)=>v===Q[u][j]));
  if(z===undefined){z=Q.length;Q.push(R);a.push(z);seen.set(k,a);}
  E[i].push(z);
 }
}
return E;
}
const E=fullGapGraph(22);
if(E.length!==6547)throw Error("graph size");
const walk=(v,s)=>[...s].reduce((a,d)=>E[a][+d-1],v);
const v=walk(0,"111341134111341"), word="41341134111341";
if(v!==5522||walk(v,word)!==v)throw Error("cycle");
const witness=[];let u=v;
for(const g of word){const b=E[u][+g-1];witness.push([u,b,+g].join(","));u=b;}
for(const [q,D,peak] of [[14,g=>1,77],[46,g=>g+1,238]]){
 const W=g=>q*(g===3)-3*D(g), P=new Int32Array(E.length);
 let stable=false;
 for(let i=0;i<E.length;i++){
  let dirty=false;
  for(let a=0;a<E.length;a++)for(let g=1;g<=4;g++){
   const b=E[a][g-1];if(b>=0&&P[b]<P[a]+W(g)){P[b]=P[a]+W(g);dirty=true;}
  }
  if(!dirty){stable=true;break;}
 }
 if(!stable||Math.max(...P)!==peak||!E.every((row,a)=>row.every((b,i)=>b<0||P[b]>=P[a]+W(i+1))))throw Error("potential");
 let T=E.flatMap((r,a)=>r.flatMap((b,i)=>b>=0&&P[b]===P[a]+W(i+1)?[[a,b,i+1]]:[]));
 for(;;){
  const src=new Set(T.map(e=>e[0])),dst=new Set(T.map(e=>e[1]));
  const S=T.filter(e=>dst.has(e[0])&&src.has(e[1]));
  if(S.length===T.length)break;T=S;
 }
 if(T.length!==14||T.some(e=>!witness.includes(e.join(","))))throw Error("critical graph");
}
~~~
