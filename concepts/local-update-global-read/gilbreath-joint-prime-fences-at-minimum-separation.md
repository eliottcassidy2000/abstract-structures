# The nearest Gilbreath prime-wheel twins do not have equally cheap composite fences

The [ordered-wheel calculation](https://github.com/eliottcassidy2000/math/blob/710e52df279667f14e4a892ba0c1e018a414f46a/research/littlewood-gilbreath-frontier-actual-anchor-separation-and-triplets.md) gives a minimum marked-admissible separation for each ordered pair of span-292 cap-ten tapes. Take that separation literally; now also demand that every unmarked site **inside either span** has a guard prime at most a common cutoff. This is a stricter finite model, not a necessary bound on unrestricted actual occurrences. Labels A/B mean the forward tapes with 78/82 present; a bar reflects the tape.

| Earlier/later | A | B | bar A | bar B |
|---|---:|---:|---:|---:|
| A | 83 | 89 | 97 | 97 |
| B | 97 | 89 | 97 | 97 |
| bar A | 101 | 101 | 83 | 97 |
| bar B | 101 | 97 | 89 | 89 |

The cutoff is the least possible largest guard prime **at the marked-admissible minimum distance**. In particular A→A and A→B share minimum distance 19,409,079,690, but at that distance need cutoffs 83 and 89. If the guard cap is fixed at 83, the first A→B distance is 313,222,389,480, whereas B→A first works at 293,813,309,790. At cap 89, B→A first works at 139,656,136,620. These are exact in the fenced model.

## Joint witness and exact test

The [isolated fence](https://github.com/eliottcassidy2000/math/blob/fa8dd9c9715d3476ec9ea80924b4ebfba791b6c6/research/nemenyi-gilbreath-cap-ten-frontier-shared-adjacency-fence.md) leaves seven holes after primes through 23. Translate the second set of seven by the separation d. At a prime p, exclude every occupied residue of the **combined** marks; each other residue offers a mask of the holes it will block. Choose at most one mask per prime. The DP starts at the empty mask and adds each prime by taking the union with an eligible mask or skipping it. Induction gives precisely the achievable covered subsets after each prime. CRT glues one residue per chosen prime. Separately, a wheel filling by the combined 94 marks is impossible if p > 94, so test all p ≤ 94 even above the cap. The reflection i→j maps to bar j→bar i by x↦292+d−x, giving a check on the matrix.

At the common A→A minimum, the extra (prime, blocked residue) choices with start n≡−residue mod prime are [[29,26],[31,20],[41,21],[43,33],[59,45],[61,23],[67,58],[71,4],[73,4],[79,32],[83,26]]. For A→B they are [[29,26],[31,20],[41,21],[43,33],[61,33],[67,58],[71,4],[73,4],[79,32],[83,75],[89,65]]. All guard phases enforce compositeness for sufficiently large starts. The marked linear forms are admissible after CRT; Dickson would give actual simultaneous consecutive-prime windows *inside the two spans*. There is no assertion about primes between the spans. Reducing the blocker cutoff can exclude a separation in this model without excluding it for unguarded data.

## Three archive transfers

- [Staircase tiling direction matchings](https://github.com/eliottcassidy2000/math/blob/c5e3b376d181c03254c8e7ffdae50cf7c009ad98/05-knowledge/results/wiggly_predictions_s292c.out): independent tile flips commute. Two residue options in the same prime are instead alternatives, even if their masks are disjoint; model each prime as one multi-valued coordinate, not one cube axis per residue.
- [Incident tax-core residue router](https://github.com/eliottcassidy2000/math/blob/b374f1e6bb85525fd077dd59488461d6ab429919/00-navigation/LRC-TECHNIQUE-INDEX.md): the old quotient tracks named cores rather than a scalar count. Here equal-popcount masks are not interchangeable; dominance is inclusion at the same processed-prime stage, and can be used for feasibility but not to count phases.
- [Perfect-number boundary gap census](https://github.com/eliottcassidy2000/math/blob/a3b8a3f7887025d14bd56525548954525bee5e85/05-knowledge/results/artin_zeckendorf_aliquot_level11_20261130/GATE_WIDE.md): compulsory gaps are tracked separately from a final Hamilton total. Likewise, the first marked-admissible distance is a candidate, not an actual empty-gap certificate; the fourteen compulsory holes need their own check.

## JavaScript replay

```js
const A=[0,10,12,16,18,28,30,36,40,42,46,52,60,66,72,78,88,96,100,106,112,120,130,138,148,156,166,168,178,186,196,198,208,210,220,228,238,240,250,252,256,262,270,276,280,282,292], B=A.map(x=>x===78?82:x), R=a=>a.map(x=>292-x).reverse(), C=[A,B,R(A),R(B)];
const M=223092870, z=[148333291,148333291,74759287,74759287], E=[19409079690,19409079690,65515729776,65515729776,51757545840,112661899350,65515729776,65515729776,115635680664,115635680664,19409079690,51757545840,115635680664,135044760354,19409079690,112661899350];
const P=Array.from({length:100},(_,k)=>k+2).filter(p=>{for(let q=2;q*q<=p;q++)if(p%q===0)return false;return true;}); 
const H=C.map((a,i)=>Array.from({length:147},(_,j)=>2*j).filter(v=>!a.includes(v)&&P.filter(p=>p<=23).every(p=>(z[i]+v)%p)));
function fence(i,j,d,cap) {
  if((d+z[i]-z[j])%M!==0)return false;
  const holes=[...H[i],...H[j].map(h=>h+d)], marks=[...C[i],...C[j].map(h=>h+d)], full=(1<<holes.length)-1;
  let states=new Set([0]);
  for(const p of P.filter(p=>p>23)) {
    if(p>Math.max(cap,94)) break;
    const used=new Set(marks.map(x=>x%p)); if(used.size===p) return false;
    if(p>cap||states.has(full)) continue;
    const masks=new Map();
    holes.forEach((h,k)=>{const r=h%p;if(!used.has(r))masks.set(r,(masks.get(r)||0)|(1<<k));});
    const next=new Set(states);
    for(const m of states)for(const t of masks.values())next.add(m|t);
    states=next;
  }
  return states.has(full);
}
for(let k=0;k<16;k++){
  const [i,j]=[k>>2,k&3], cap=[83,89,97,97,97,89,97,97,101,101,83,97,101,97,89,89][k];
  if(!fence(i,j,E[k],cap)||fence(i,j,E[k],cap-1))throw Error("cap "+k);
}
for(const [k,cap,want] of [[0,83,19409079690],[0,89,19409079690],[0,97,19409079690],[1,83,313222389480],[1,89,19409079690],[1,97,19409079690],[4,83,293813309790],[4,89,139656136620],[4,97,51757545840],[5,83,313222389480],[5,89,112661899350],[5,97,112661899350]]) {
  let d=E[k];while(d<=want&&!fence(k>>2,k&3,d,cap))d+=M;
  if(d!==want)throw Error("distance "+k);
}
```
