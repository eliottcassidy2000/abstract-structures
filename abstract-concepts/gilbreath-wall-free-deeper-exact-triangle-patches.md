# Gilbreath: deeper shared cones cut off-wall reads to 10,724

On the first 8,192 consecutive prime half-gaps from 3 through 84,053, start with each observed gap as an individual upper bound and its class modulo 4. Increasing the exact local patch depth from two to at most 31 drops the adaptive off-wall color budget from **23,308 to 10,724 bits**. Both runs use **no wall color reads**. They certify the later left wall and the first *certified* full binary row at depth 64; all subsequent absolute differences are XOR.

This is a finite observer comparison, not a global minimum or a proof of Gilbreath. Even the improved run assumes all starting individual upper bounds and measured answers at the queried off-wall sites. It does not produce a sublinear upper-bound bank, the observed answers, or an unbounded reset theorem from prime structure.

## Exact patch filter

Maintain a finite integer support at each previous site. For a proposed apex at time t and position i, a depth-d patch starts with d+1 adjacent values chosen from the recorded supports at time t-d. Calculate the entire patch using literal absolute differences. Reject any partial or complete patch that lands outside a previously stored support. A possible apex from depth d+1 must also be possible at depth d: restrict the deeper patch to the top subcone. This is local consistency, not feasibility over the union of all cones.

An efficient enumerator appends the base values from left to right. Appending one value determines one new slanted edge of the patch, whose entries depend only on the old slanted edge and the appended value. Abandon an append as soon as one new value fails its support test. Stop enumerating a patch as soon as every previously feasible apex is attained. The actual triangle is never rejected, by induction on t, because its bottom values and each old interior value are still in their supports. The middle source in every two-row subpatch is one shared literal value; there is no cancellation assumption.

After depth 2, try deeper patches only while the off-wall support spans two mod-4 classes or the wall support contains a value greater than one. All candidates share parity, as absolute differences reduce to XOR mod 2. Thus a split costs precisely one queried bit. The wall is never queried. The support stored at a site may intentionally retain two same-class magnitudes. A whole supported binary row forces every remaining row to be binary. Since the prime triangle left edge satisfies L(t+1)=|L(t)-2h(t)| with L(1)=1, these wall caps certify the corresponding finite initial segment of Gilbreath.

| Maximum allowed patch depth | Off-wall bits | Last query depth | First certified binary row |
|---:|---:|---:|---:|
| 2 | 23308 | 61 | 64 |
| 3 | 18175 | 61 | 64 |
| 4 | 15554 | 60 | 64 |
| 5 | 13715 | 55 | 64 |
| 6 | 12790 | 55 | 64 |
| 8 | 11564 | 55 | 64 |
| 12 | 10934 | 55 | 64 |
| 16 | 10787 | 55 | 64 |
| 24 | 10732 | 55 | 64 |
| 64 | 10724 | 55 | 64 |

In the unrestricted run before reset, depth 31 makes the last strict deletion. All tried depths above 31 leave the support unchanged, so capping at 31 replays the same choices by induction. This is saturation of this filter on this panel, not a lower bound across other observers. The remaining ambiguity is a collection of local witness pairs; adjacent-cone compatibility is a distinct next test.

## Sources and historical transfers

- [Hadamard’s depth-two support replay](https://github.com/eliottcassidy2000/math/blob/41818d82dd3044fd47682c167a87d1610d134af4/research/hadamard-gilbreath-wall-free-two-level-supports.md) and [Euler’s full binary reset](https://github.com/eliottcassidy2000/math/blob/640c45e9e3bc13b033f5bddfd0a49c961164e006/research/euler-gilbreath-wall-free-reset-at-depth-64.md) supply the reproducible baseline. The [earlier mixed reader](https://github.com/eliottcassidy2000/abstract-structures/blob/03b7ebea979e94c553a5fd0a78682ff09bbc3fca/abstract-concepts/gilbreath-mixed-prime-anchor-gap-read-exact-dynamic-program.md) optimizes a different cost (source reads with measured interior colors), not directly comparable.
- [April: Paley five-cycle incidence](https://github.com/eliottcassidy2000/math/blob/b771cb742b197f05b2eac3746709773a59bde634/01-canon/theorems/THM-309-five-cycle-design-paley.md). Uniform unordered pair incidence follows from arc transitivity (a ratio of two square differences is square), not ordered-pair two-transitivity. It need not imply uniform triple incidence. In the cone model, likewise, compare an exact shared-triple test with a sum of pair projections rather than assuming that the pair census is sufficient.
- [August: disconnected lonely-runner affine rays](https://github.com/eliottcassidy2000/math/blob/f45810c395155f41c019fecdb88231f49f56c025/05-knowledge/results/lrc14_disconnected_affine_ray_quotient_audit_20260812.out). The 22,890 listed rays quotient to 14,168 primitive ones while preserving the named cutoff arithmetic. A proposed dynamic-programming quotient for cone enumeration must preserve future right-edge completions, not merely the current apex.
- [November: unsaturated Chan–Pak fibers](https://github.com/eliottcassidy2000/math/blob/c2f22c736a1cd013dd8e0d42d8dba2cf3b483d75/05-knowledge/results/session228_recursive_constructions_20261108/SYNTHESIS.md). Equal low-order boundary data coexist with different full transfers. The analogous counterexample search here is two compatible-depth patches with identical apex value but different right-edge continuations.

## Standalone replay

```js
function replay(D){
const K=8192, p=[],is=new Uint8Array(90000);
for(let n=2;p.length<K+2;n++)if(!is[n]){p.push(n);for(let j=n*n;j<is.length;j+=n)is[j]=1;}
let a=Int16Array.from(p.slice(2).map((v,i)=>(v-p[i+1])/2));
let B=[Array.from(a,v=>Array.from({length:Math.ceil(v/4)},(_,j)=>v-4*j))];
let bits=0,last=0,maxWall=0,tries=Array(D+1).fill(0),removed=tries.slice();
const clash=s=>s.some(v=>(v&3)!==(s[0]&3));
for(let t=1;t<K;t++){
 const W=B[t-1], b=[];let high=0;
 for(let i=0;i<K-t;i++){
  const h=Math.abs(a[i]-a[i+1]);a[i]=h;
  const P=W[i],Q=W[i+1], sup=new Set;
  for(const l of P)for(const r of Q)sup.add(Math.abs(l-r));
  let S=[...sup];
  for(let d=2;d<=D&&d<=t&&S.length>1;d++){
   if(d>2&&!(i?clash(S):S.some(v=>v>1)))break;
   tries[d]++;
   const out=new Set, layers=Array.from({length:d+1},()=>[]);
   function add(j){
    for(const k of B[t-d][i+j]){
     let v=k;const line=layers[j];line[0]=v;
     let q=1;for(;q<=j;q++){
      v=Math.abs(layers[j-1][q-1]-v);if(q<d&&!B[t-d+q][i+j-q].includes(v))break;
      line[q]=v;
     }
     if(q<=j)continue;
     if(j===d){if(!S.includes(v))throw Error("monotonicity");out.add(v);}
     else add(j+1);
     if(out.size===S.length)return;
    }
   }
   add(0);removed[d]+=S.length-out.size;S=[...out];
  }
  if(i&&clash(S)){bits++;last=t;S=S.filter(v=>(v&3)===(h&3));}
  if(!S.includes(h)||S.some(v=>(v&1)!==(h&1)))throw Error("soundness");
  const u=Math.max(...S);if(!i)maxWall=Math.max(maxWall,u);
  high=Math.max(high,u);b.push(S);
 }
 B.push(b);
 if(t>D)B[t-D-1]=null;
 if(high<=1)return {D,bits,last,reset:t,maxWall,tries,removed,end:p.at(-1)};
}
throw Error("no reset");
}
for(const [d,bits] of [[2,23308],[3,18175],[4,15554],[5,13715],[6,12790],[8,11564],[12,10934],[16,10787],[24,10732],[64,10724]]){
 const r=replay(d);
 if(r.bits!==bits||r.reset!==64||r.maxWall!==1||r.end!==84053)throw Error(JSON.stringify(r));
 if(d===64&&r.removed.findLastIndex(x=>x)!==31)throw Error("last strict deletion");
 console.log(r);
}
```
