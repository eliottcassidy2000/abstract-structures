# Cap-42 Gilbreath prime flags: the exact one-error cutoff

The [noiseless fingerprint](https://github.com/eliottcassidy2000/math/blob/cfaf5f7f1612ce8d3755df5266a8f3a55f06f195/research/gilbreath-cap42-prime-flag-fingerprints-for-all-moment-aliases.md) identifies the members of each colored-moment fiber from named flags. Here an individual read is the bit `[p | n+h]`, with its prime and shift known and at most one answer wrong. A named shift purchases all prime bits through the chosen ceiling for that shift. This is not a model where an entire shift or prime packet can be corrupted.

**For all 113 aliases the least ceiling is 41. At that ceiling seven shifts suffice, sharply**, with exactly three optimal choices:
```
0 2 42 120 150 152 294
0 2 42 120 152 200 294
0 2 42 120 152 228 294
```
All pairs have distance at least four with the full 16 shifts at cap 41; attaining that full worst-case distance needs nine shifts. At cap 37 the pair (33330042299,50488944059) differs only on (29,0) and (17,54). Prime 41 adds precisely shifts 2 and 42 for that pair. For the **three** aliases that pass the old wheel at both ends, cap **11** is already sharp; seven shifts again suffice, with exactly two optimal sets:
```
0 42 54 80 120 228 294
0 54 80 120 152 228 294
```
The distance-three criterion is exact because binary Hamming balls of radius one intersect precisely when the centers are at distance at most two. The noiseless prior bank therefore cannot simply be reused unchanged. The bottleneck pair has difference 17158901760 = 2^12·3^3·5·7·11·13·31; every prime divisor of that difference is intrinsically blind at all shifts. A prime not dividing the difference still needs a tested shift in one of the two particular residue classes. This is the missing address information in a moment-divisibility test.

## Exact reproducible census

Use the [prior suffix theorem](https://github.com/eliottcassidy2000/math/blob/f21398c69d3248e934aacd78d64b5bf5cdb5b69f/research/gilbreath-cap42-rectangle-path-distances-and-mixed-octal-defect.md): all 113 aliases have common low suffix 1467 modulo 4096; no marked shift crosses a carry at that suffix. Hence the six-chunk profile can be recovered for the alias census by permuting the eight upper octal digits. The actual unpadded histograms are used for profile membership (padding would add false aliases). The color moments use the fixed 18-position base-four word as in the source. No primality theorem is assumed.

```js
const H=[0,2,42,54,68,80,120,144,150,152,194,200,222,228,270,294];
const hist=n=>{const v=Array(12).fill(0);
 for(const [b,o] of [[4,0],[8,4]])for(let w=n;w;w=Math.floor(w/b))v[o+w%b]++;
 return v.join();};
const goal=H.map(h=>hist(44075591099+h)),G=new Map();
function go(s,n,i){
 if(i===8){
  n=4096*n+1467;if(!H.every((h,j)=>hist(n+h)===goal[j]))return;
  const v=Array(8).fill(0);
  for(let j=0;j<18;j++){const a=Math.floor(n/4**j)%4;v[a]++;v[a+4]+=j;}
  const k=v.join(),F=G.get(k)||[];F.push(n);G.set(k,F);return;
 }
 for(const x of new Set(s)){
  if(!i&&!x)continue;const t=s.slice();t.splice(s.indexOf(x),1);go(t,8*n+x,i+1);
 }
}
go([2,0,7,0,3,0,1,5],0,0);
const A=[...G.values()].flatMap(L=>L.flatMap((n,i)=>L.slice(i+1).map(m=>[n,m])));
const W=A.filter(z=>z.every(n=>[3,5,7,13].every(p=>H.every(h=>(n+h)%p))));
const P=[2,3,5,7,11,13,17,19,23,29,31,37,41];
const rows=(A,c)=>A.map(([n,m])=>H.map(h=>P.filter(p=>p<=c &&
 (((n+h)%p===0)!==((m+h)%p===0))).length));
const dist=R=>Math.min(...R.map(z=>z.reduce((a,b)=>a+b,0)));
function bank(R,t){
 let best=17,sets=[];
 for(let z=1;z<65536;z++){
  const J=H.map((_,i)=>i).filter(i=>z>>i&1);
  if(J.length>best||!R.every(r=>J.reduce((s,i)=>s+r[i],0)>=t))continue;
  if(J.length<best){best=J.length;sets=[];}sets.push(J.map(i=>H[i]));
 }
 return [best,sets.length];
}
const C=rows(A,41),D=rows(W,11);
if(A.length!==113||W.length!==3||dist(rows(A,37))!==2||dist(C)!==4
 ||dist(rows(W,7))!==0||dist(D)!==3
 ||bank(C,3).join()!=='7,3'||bank(C,4).join()!=='9,3'
 ||bank(D,3).join()!=='7,2')throw Error('census');
```

## Three archived moves

- [Type-A staircase](https://github.com/eliottcassidy2000/math/blob/3a5a993ae67be7d3c9f200a37c21310a0f067d7e/03-artifacts/explainers/14-bessis-connections.md): singleton arc flips furnish named coordinates. Retaining three differing coordinates per pair, rather than just recognizing chambers, is exactly the corresponding robust separation problem.
- [Binary quadratic forms of discriminant −23](https://github.com/eliottcassidy2000/math/blob/18d96e72375bb1b249810c621070e6789ee4c95a/05-knowledge/results/hidden_binary_forms_class_number_is_arithmetic_entropy_boxeph_S217.out): a split-prime indication can leave several classes; here moment equality likewise narrows the list without supplying any separation distance. Neither analogy identifies the arithmetic classes with the digit fibers.
- [Chan–Pak literal binary cycle encoding](https://github.com/eliottcassidy2000/math/blob/a06b88e9e5c5e5febe551ce66ae85d40ec337252/05-knowledge/results/chanpak_long_cycle_and_transfer_20261114/binary_cycle.py): the rounded transfer recovers the target count, but it does not protect a corrupted read. Before porting this seven-shift design, compute the minimum Hamming distance between different targets' *individual* retained color observations.

This only separates a specified finite set; it does not give prime tuples, infinite control of the Gilbreath boundary, or a Hardy–Littlewood correlation estimate. The [parallel Prouhet construction](https://github.com/eliottcassidy2000/math/blob/71ca1422024e65036cac1ccccd920896734c9100/research/prouhet-sharp-cubic-moment-24-mark-library.md) gives a way to force universal divisibility but not the complementary guarantee that a usable and redundantly occupied shift remains.
