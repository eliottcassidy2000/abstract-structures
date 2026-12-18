# One density-deficit unit buys at most one retained 389 phase, up to a boundary constant

Use the cap-291 108-word hub, at depth eight. A *passing start* is a start that passes the full reselected depth-eight modular bank. Take any stretch with (n) consecutive gaps between passing starts, of total physical length (L) hub returns. In any admissible assignment of 389 phases to those windows, the number of seams that retain a single absolute phase is at most

    3L − 8n + 11.

Equivalently at least (9n-3L-11) seams reset. A negative lower bound is vacuous. This prices the actual density deficit directly, instead of first paying for every off-cycle edge separately. On a periodic tape the boundary disappears: repeat the period arbitrarily many times. In particular on a periodic tape of density (3/8), **no** seam can retain its phase.

This concerns the reselected wheel, not the prime-2 wall or a bound on runs of consecutive primes.

## Two new reusable directional tests

The [minimum directional contexts](https://github.com/eliottcassidy2000/math/blob/d9a2395c822db93a63275e5c15ed12c311fd6f2f/research/heraclitus-gilbreath-depth-eight-asymmetric-reset-context.md) are stated along the optimal cycle 224233. Their short consequences extend off that cycle:

- In any gap factor **22**, the *first* seam resets at 389. Three windows at starts 0,2,4 suffice (11 search nodes).
- In any gap factor **322**, the *last* seam resets at 389. Four windows at starts 0,3,5,7 suffice (19 nodes).
- Every gap at least three resets because a shared phase would cover at least eleven consecutive hub returns; the single-prime capacity is ten.

For example both short seams in the feasible cyclic gap pattern 3224 force a reset, regardless of physical words. The first two tests use a fixed absolute phase only on the marked pair, with other phases free to reselect. They are not numerical deductions from length or the capacity rule alone.

## Joint graph and potential

Begin with the [rigid gap automaton](https://github.com/eliottcassidy2000/math/blob/4ca42add4d7eb1ae14452aa1251a8b587ef07363/research/hardy-gilbreath-hub-optimal-packing-gap-rigidity.md). Seven additional forbidden factors are independently checked against the full bank: `326222, 244222, 25224, 2334222, 54222, 2333, 434222`. Each exact search exhausts its space; a cap return is rejected. Gaps above eight may be capped at eight for the automaton: no forbidden word or designated short seam uses that symbol, and the true deficit only increases.

Track the phase and length of the current uninterrupted run of edges on the cycle 224233. On exit, close the run, using the directional table to mark its forced seams. Run lengths at least 8 need only their residue modulo six: adding six inserts already forced interior seams, leaves both boundaries unchanged, and does not change the short-word prefix memory. A pending bit and the longest suffix in `3,32` then implement the off-cycle rules above, including when a context crosses a run boundary. The output charge (b) counts seams *not certified forced*. It bounds retained phases above; no sufficiency of the local tests is assumed.

For an edge with gap (g), put (d=h(next)-h(current)+3g-8), using the earlier density potential on the projected suffix state. On the enlarged graph, compute an integer potential (J) with edge difference at least (b-d). Its initial values account for (-h) at every possible starting gap state. The verified maximum after adding terminal pending charge and restoring the terminal (h) is **11**. Telescoping now gives the bound for arbitrary finite stretches. This is the same named-register idea as the [large-prime phase obstruction card](./gilbreath-hub-marked-large-prime-obstruction-rank.md), with ordered context replacing independent position constraints.

The coefficient one is tight for this finite relaxation (for example its tight graph contains a 32522 cycle), not necessarily for the physical wheel. For that cycle the required simultaneous retained phases did not pass the periodic exact check. The next test is to learn contexts that price such failures without assuming periodic physical words.

## Replay

Regenerate the hub blocks via the [five-block compiler](https://github.com/eliottcassidy2000/math/blob/97d9112c5e8921cc5d35df01e1e93cdf74ef31e0/research/gilbreath-cap291-hub-five-blocks-exact-next-prime-clock.md). Load `prepare,witness` from the [bank replay](https://github.com/eliottcassidy2000/math/blob/df079f5700c78c530b6bdc8b402ffe43062f8965/research/weil-gilbreath-hub-depth-reentry-through-thirty.md), `fit` with its supporting declarations from the rigid gap automaton above, and `phaseBoxes,world` from the [stable-seam replay](https://github.com/eliottcassidy2000/math/blob/3c714005c549ad154a8b9c483b0971e7d8a992f6/research/weil-gilbreath-reset-guards-stable-under-optimal-gap-rigidity.md). Omit their trailing tests. Then run:
  
```js
const extra=["326222","244222","25224","2334222","54222","2333","434222"];

const F0=["22222","2233","3222","2322","2422","234","2323","5222","324"], F=[...F0,"2224","3233",...extra], h=[0,2,4,6,8,7,4,6,8,5,9,4,6,2,4,6];
const rules=[
 [[[3,0]],[[2,2]],[[0,3],[3,1]],[[0,3]],[[0,2]],[[2,2],[3,0]]],
 [[[0,1]],[[2,0]],[[0,0]],[[2,0]],[[0,0]],[[0,0]]]];
const S0=F=>[...new Set(["",...F.flatMap(w=>Array.from({length:w.length-1},(_,i)=>w.slice(0,i+1)))])];
const S=S0(F), P=S0(F0);
const at=(s,A)=>A.reduce((j,x,i)=>x.length>A[j].length&&s.endsWith(x)?i:j,0);
const E=S.map((s,i)=>Array.from({length:7},(_,j)=>j+2).filter(g=>!F.some(f=>(s+g).endsWith(f))).map(g=>{
 const j=at(s+g,S),d=h[at(S[j],P)]-h[at(s,P)]-8+3*g;
 if(d<0)throw Error('potential');
 return {i,j,g,d,phase:-1};
}));
const root=[..."224233".repeat(3)].reduce((i,c)=>at(S[i]+c,S),0);
let k=root;[..."224233"].map(Number).forEach((g,i)=>{const e=E[k].find(e=>e.g===g);if(e.d)throw Error('cycle');e.phase=i;k=e.j;});if(k!==root)throw Error('close');
function solve(kind){
 const R=kind===2?rules[0].map((r,i)=>[...r,...rules[1][i]]):rules[kind], lose=(p,l)=>Array.from({length:l},(_,i)=>!R[(p+i)%6].some(([a,b])=>i>=a&&i+b<l)).filter(Boolean).length;
 const cc=[2,2,4,2,3,3];
 const trace=(p,l,last,prev,extra=-1,gOff=0)=>{
  let b=0, t=last, q=prev;
  for(let i=0;i<l+(extra>=0?1:0);i++){const free=i===l?extra:!R[(p+i)%6].some(([a,b])=>i>=a&&i+b<l);const gap=i===l?gOff:cc[(p+i)%6];if(gap!==2)b+=t;t=+(free&&q!==2);q=gap===3?1:gap===2&&q===1?2:0;}
  return [b,t,q];};
 const cyc=E.flat().filter(e=>e.phase>=0), ix=new Map(), V=[], A=[];
 function add(i,p,l,t,pr){let key=[i,p,l,t,pr].join();if(!ix.has(key)){ix.set(key,V.length);V.push({i,p,l,t,pr});}return ix.get(key);}
 S.forEach((_,i)=>add(i,0,0,0,0));
 for(let u=0;u<V.length;u++){
  const {i,p,l,t,pr}=V[u];
  for(const e of E[i]){let q=0,m=0,b,z=t,pr1=pr;
   if(e.phase<0){[b,z,pr1]=trace(p,l,t,pr,+(e.g<3),e.g);}
   else {q=l?p:e.phase;m=l===13?8:l+1;b=0;}
   const v=add(e.j,q,m,z,pr1);A.push({u,v,d:e.d,b,g:e.g});
  }
 }
 const bf=(c,f)=>{const H=V.map(()=>0);let keep=[];
  for(let n=0;n<V.length;n++){
   let change=false;
   for(const {u,v,d,b} of A){const y=H[u]+f*b-c*d;if(y>H[v]){H[v]=y;change=true;}}
   if(!change)return H;
  }
  return null;
 };
 const c=1,f=1,H=bf(c,f);if(!H)throw Error('positive cycle');
 // Matrix bound for actual deficit: each step d=h(v)-h(u)+3g-8; take per-terminal best payoff.
 const J=V.map(()=>-1e8);
 for(let i=0;i<S.length;i++)J[i]=-c*h[at(S[i],P)];
 for(let n=0;n<V.length;n++)for(const {u,v,d,b} of A)J[v]=Math.max(J[v],J[u]+f*b-c*d);
 const mx=Math.max(...J.map((x,i)=>x+c*h[at(S[V[i].i],P)]+f*trace(V[i].p,V[i].l,V[i].t,V[i].pr).slice(0,2).reduce((a,b)=>a+b,0)));
 if(A.some(({u,v,d,b})=>J[v]<J[u]+b-d))throw Error('unsaturated bound');
 return [V.length,A.length,mx];
}

const testFactors=extra.map(w=>fit(8,[...w].map(Number),0,2e5));
if(JSON.stringify(testFactors)!==JSON.stringify([32,33,27,41,30,21,35].map(n=>["0",n])))throw Error("new factors");
if(phaseBoxes(10,389).length===0||phaseBoxes(11,389).length!==0)throw Error("capacity");
const markTests=[[0,2,4],[0,3,5,7]].map((S,i)=>world(8,S.at(-1)+8,S)(i===0?0:2,[389]));
if(markTests.some(([v])=>v!=="0"))throw Error(JSON.stringify(markTests));
const result=solve(1);
if(result.join()!=="182,1129,11")throw Error(result);

```
