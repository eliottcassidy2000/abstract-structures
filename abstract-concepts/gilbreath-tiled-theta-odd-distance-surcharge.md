# The rigid theta lanes pay a quarter per suspect at every odd repair distance

Start with the [literal balanced theta atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/c1d4b28dced31cea8a51be07c700bb7bda6905e2/abstract-concepts/gilbreath-balanced-theta-dyadic-parallel-repair.md), [lane C's rigid chains](https://github.com/eliottcassidy2000/math/blob/97a7384f62f63d8cd6a74ec94279f187a23dd9eb/research/gilbreath-tiled-theta-third-lane-sharp-three-quarter-repair.md), and [lane A's exact no-fresh-noise cost](https://github.com/eliottcassidy2000/math/blob/199b1f0de1d15a6949085c71e757773c8402a0e9/research/gilbreath-tiled-theta-lane-a-exact-three-quarter-repair_20261215.md). Condition on a bad syndrome identifying one series class of t old fault positions. The original lie is spent, but we now allow e **new** wrong reports and u flagged erasures in the final fixed batch, with required distance D=2e+u+1. Repeated comparisons are allowed. This is an extra-noise model, not a new requirement for the ordinary one-lie theorem.

**Even D:** the exact optimum is Dt/2 on any physical theta arm.  
**Odd D:** on either rigid lane A or C of the 12-position panel the exact leading rate, for fixed D as the panel grows, is **D/2+1/4 reads per suspect**. The correction is a parity effect, not an unrestricted norm budget.

## The even baseline and the odd upper

Represent a physical comparison by a chord on the t cyclic boundary sites of the affected arm (the other arms have been contracted to the reference). The Hamming distance between two fault signatures is the number of selected comparison chords crossing the cyclic interval between them. Singleton intervals force degree at least D at each boundary. Rereading each of the t old arm edges once gives the singleton-code bank: every pair of fault locations has distance exactly two. D/2 copies attain the degree lower bound for even D. For odd D, stack (D−1)/2 copies and the existing distance-one physical bank. At lane C with k full tiles and c internal caps, the upper is (D−1)t/2+3k+c. At lane A replace 3k+c by its earlier exact cost. In the four-row theta with a bounded-surcharge distance-one bank, the same construction gives ceil(Dt/2)+O(1), with an additive constant independent of D. Thus the linear odd surcharge is not inevitable just because the panel is dyadic.

## The rigid triple inequality

Remove a marked set R so that the remaining vertices are disjoint **consecutive triples**, each with legal internal comparisons only along its two-edge path. For lane C these are residues 6,8,9 in each tile; R consists of the k residue-10 vertices, both caps if present, and the reference. For lane A take the residues 3,4,6 and place both caps if present into R even when the one-error classification can do better. There are k triples and |R|=k+c+1 where t=4k+c+1.

Let x be the sum of the three degree surpluses over D within one triple. Let X be the total query multiplicity crossing that triple. The triple is itself an interval, so X≥D. Then **x+X−D≥2 for odd D**:
- If x≥2 this is immediate.
- If x=1, then X=3D+1−2W is even, where W is its internal edge weight. Consequently X≥D+1.
- If x=0, each internal path-edge weight is at most floor(D/2), by applying the distance constraint to its consecutive endpoint pair. Hence X≥3D−4floor(D/2)=D+2.

There are no legal chords between rigid triples, so every crossing counted here goes into R. Add the triple surpluses and the degrees of R to obtain
```
2·reads − Dt ≥ 2k − D(c+1).
```
Combine this with the ordinary degree bound and the stacked bank. Since t=4k+O(1), the odd extra cost is t/4+O_D(1), which matches the one-error obstruction's quarter all the way through every odd repair distance. At N=512, lane C has t=171. With a fresh lie (D=3) the result bounds its optimum between 294 and 299, against 257 unrestricted. With D=2 the exact optimum is 171. The old physical first panel is unchanged.

### Three archive lenses
- [Dyadic unit-distance odd girth](https://github.com/eliottcassidy2000/math/blob/96ae08da9cb52def75b801d17f7f3baef5a841da/research/hadwiger-nelson-dyadic-triangle-pentagon-odd-girth.md): the available dyadic contacts can impose a sharp parity distinction even when the underlying combinatorial layout has an odd cycle.
- [Odd-contact Pollock signed edge](https://github.com/eliottcassidy2000/math/blob/45174dbf4ab70d23b215f1e8c0cb53888dcf9d6c/05-knowledge/results/lagrange_pollock_odd_contact_signed_theta_20261211.md): the odd sign condition survives a separate coarse size calculation. Here interval parity forces slack that the singleton degree bound misses.
- [Native Newton whole-read distance](https://github.com/eliottcassidy2000/math/blob/bd0af861a0d1e6412259a69cd6256b8c7888c36c/research/project04-native-coded-newton-path-all-whole-read-faults.md): complete copies meet even distance through two endpoints; an alternating half-copy for the odd unit may fail. The rigid triple inequality is an exact charge for the missing odd unit in a different physical menu.

## Replay

This reproduces the original C-lane bank, checks that distinct rigid triples have no legal mutual chord, stacks the banks at distances 1,2,3,5, and checks the resulting physical signatures.

```js
function T(N){if(N===4)return [[1,2],[1,3,2],[1,0,2]];if(N===8)return [[0,1,3,7],[0,2,6,7],[0,4,5,7]];const p=[[0,1,2,4],[3,5,7,11],[6,8,9,10]],left=[[1],[1],[1,0]],rc=N%12===4?[[1],[1,0],[1]]:[[2,1,5],[2,0,4],[2,3]],k=(N-N%12)/12;return p.map((a,i)=>[...left[i],...Array.from({length:k},(_,j)=>a.map(x=>2+12*j+x)).flat(),...[...rc[i]].reverse().map(x=>N-1-x)]);}

function bank(N){
 const P=T(N), A=P[2], I=new Map(A.slice(1,-1).map((x,i)=>[x,i+1])), first=new Set(P.flatMap(z=>z.slice(1).map((v,i)=>[Math.min(v,z[i]),Math.max(v,z[i])].join(","))));
 const k=(N-N%12)/12, F=new Set(), R=[];
 for(let j=0;j<k;j++){
  const s=2+12*j;
  for(let a of [6,8,9,10])F.add(s+a);
  R.push([s+8,s+10]);
 }
 for(let [x] of I)if(!F.has(x)||(x-2)%12===6||(x-2)%12===9){
  const y=[1,-1,2,-2,4,-4].map(d=>x+d).find(y=>y>=0&&y<N&&!A.includes(y));
  if(y===undefined)throw Error("no external port");
  R.push([x,y].sort((a,b)=>a-b));
 }
 if(R.length!==3*k+A.length-2-4*k || R.some(e=>first.has(e.join(","))))throw Error("not fresh");
 const seen=new Set();
 for(let q=0;q<A.length-1;q++){
  const sig=R.map(([a,b])=>+((I.has(a)&&I.get(a)>q)!==(I.has(b)&&I.get(b)>q))).join("");
  if(seen.has(sig))throw Error("collision "+N+","+q);
  seen.add(sig);
 }
 return [N,k,A.length-1,R.length];
}
function noise(N,d){
 const A=T(N)[2], t=A.length-1, k=(N-N%12)/12, c=t-4*k-1;
 const Q=d%2?bank(N):[];
 const old=A.slice(1).map((x,i)=>[A[i],x]);
 let R=[];
 for(let j=0;j<Math.floor(d/2);j++)R.push(...old);
 if(d%2){const E=new Set(T(N).flatMap(z=>z.slice(1).map((v,i)=>[Math.min(v,z[i]),Math.max(v,z[i])].join(","))));
    for(let j=0;j<k;j++)R.push([2+12*j+8,2+12*j+10]);
    for(const x of A.slice(1,-1))if((x-2)%12!==8&&(x-2)%12!==10||x<2||x>=2+12*k){
      const y=[1,-1,2,-2,4,-4].map(h=>x+h).find(y=>y>=0&&y<N&&!A.includes(y));
      if(y===undefined)throw ["no ref",N,x];
      R.push([x,y]);
    }
 }
 const rigid=Array.from({length:k},(_,j)=>[6,8,9].map(x=>2+12*j+x));
 const pow=d=>d>0&&!(d&(d-1));
 for(let j=0;j<k;j++)for(let i=j+1;i<k;i++)if(rigid[j].some(x=>rigid[i].some(y=>pow(Math.abs(x-y)))))throw ["cross rigid",N];
 const pos=new Map(A.slice(1,-1).map((v,i)=>[v,i+1]));
 const words=Array.from({length:t},(_,i)=>R.reduce((s,[a,b],j)=>s|((+( (pos.get(a)??0)>i )^+( (pos.get(b)??0)>i ))?1n<<BigInt(j):0n),0n));
 const pop=x=>{let z=0;for(;x;x&=x-1n)z++;return z;};let D=Infinity;
 for(let i=0;i<t;i++)for(let j=0;j<i;j++)D=Math.min(D,pop(words[i]^words[j]));
 if(D!==d||R.length!==Math.floor(d/2)*t+(d%2?3*k+c:0))throw [N,d,D,R.length];
 return [t,d,Math.max(Math.ceil(d*t/2), d%2?Math.ceil((d*t+2*k-d*(c+1))/2):0),R.length];
}
for(const N of [16,32,64,128,256,512])console.log([N,[1,2,3,5].map(d=>noise(N,d))]);
```
