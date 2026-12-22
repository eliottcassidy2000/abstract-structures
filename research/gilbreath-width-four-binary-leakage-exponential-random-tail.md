# Exponential excursion bound for the actual binary width-four leakage strip

[Euclid's sharp actual width-four pump](https://github.com/eliottcassidy2000/math/blob/a9e883f734e8ebd8de2f3079c44862f86b50b69e/research/euclid-gilbreath-third-shared-bit-actual-binary-pump-sharp-width-four-drift.md) has deterministic slope 1/8. Its 92-state corrected strip has a *negative tilted block drift* under random binary receipts. In particular for fair iid binary right raw symbols, uniformly over the left binary tape of width four,
```
Pr{there exist H≥0 and b≤N, b≡4 mod 8, with h_H(4,b)>200+x}
  ≤ C (N+1) 2^(−x).
```
Here h_H is actual absolute folding, not formal affine evaluation and not the geometric-gap prime model. The left tape may be chosen adversarially after the draw by paying at most a factor 16 in C. Thus the linear pump is exceptional: the entire strip height, even with adaptively chosen spike and position, is O(log N) with high probability.

## Exact exponential-moment certificate

The first three corrected strip registers c_a and phase p=b mod 8 are Euclid's finite states. The input e is a binary right-axis sibling receipt, and the large positive fourth coordinate has additive increment d. Use the following standalone integer check. At fair inputs, v_j/32^j is the vector of expected 2^(sum of j increments), since each transition contributes 2^(d+4)/32. All values below are exact.

```js
const S=[], I=new Map(), E=[];
function reg(p,v){
  const k=[p,...v].join();
  if(!I.has(k)){I.set(k,S.length);S.push([p,v]);}
  return I.get(k);
}
for(let m=0;m<8;m++){
  let x=0; reg(0,Array.from({length:3},(_,i)=>x+=(m>>i)&1));
}
for(let i=0;i<S.length;i++){
  if(S.length>92)throw Error("unexpected state");
  const [p,v]=S[i], q=(p+1)%8;
  for(let e=0;e<2;e++){
    let w=[], left=0;
    for(let a=1;a<=3;a++){
      const u=!((a-1)&q), z=!(a&p), y=v[a-1];
      left=!(a&q)?left+y-(z?e:0):Math.abs(left-y+(u?e:0));
      w.push(left);
    }
    const d=q===0?left:q<=3?left-e:q===4?-left-e:-left;
    E.push([i,reg(q,w),d]);
  }
}
if(S.length!==92||E.some(e=>e[2]<-4||e[2]>3))throw Error("state fence");
let v=S.map(()=>1n);
for(let k=0;k<16;k++){
  const next=S.map(()=>0n);
  for(const [i,j,d] of E)next[i]+=v[j]*(1n<<BigInt(d+4));
  v=next;
}
const max=v.reduce((x,y)=>x>y?x:y);
if(max !== (12243393n<<56n))throw Error("bad expectation");
```

Hence uniformly over all 92 starts, E 2^(sum of 16 increments)≤12243393/16777216<3/4. The mod-2 Pascal transformation from raw binary values to axis receipts is triangular and invertible on every finite prefix, so the receipts themselves are iid fair. By conditioning at block breaks the moment over k increments is at most 2^60(3/4)^floor(k/16). More generally the same argument works with conditionally nearly fair input receipts: if the next-bit probabilities lie in [.495,.505], dominate the law on each 16-bit cylinder by (1.01)^16 times the fair law; the tilted factor remains below one.

## Transfer from additive excursion to all actual spike heights

Use Euclid's actual-reflection argument: while the axis reserve ℓ=H−sum e is ≥32, each completed phase-seven eight-step block obeys X_end≤max(36,X_start+sum d); within a partial block the absolute corrected value increases by at most 32. The initial first checkpoint is at most 32. Iterating bounds the corrected maxima by a fixed constant plus the maximum nonnegative additive sum on any contiguous block interval. When the reserve first drops below 32, the maximum principle in the remaining strip bounds its heights by the maximum of that previous column and 32. The active and inactive heights on that preceding column are therefore controlled by the same maximum-additive-excursion bound plus a fixed constant <200. This deterministic implication works simultaneously for every spike H, despite the fact that the reserve crossing times vary.

For any starting site and interval length k, Markov bounds an additive sum ≥x by 2^(60−x)(3/4)^floor(k/16). Sum the geometric bound over lengths and over at most N+1 starts. This proves the stated estimate. It prices one demonstrated leakage mechanism on genuine binary inputs, not numerical leakage with general geometric magnitudes or primes.

Archive lenses:
- [IID Gilbreath erasure clumping](https://github.com/eliottcassidy2000/math/blob/510e26c407e0381951adb137ac9dc704861260c8/research/gilbreath-iid-linear-erasure-exact-clump-law.md): control a whole excursion rather than treat overlapping candidate windows as independent.
- [Nim 39 affine excursion maxima](https://github.com/eliottcassidy2000/math/blob/510e26c407e0381951adb137ac9dc704861260c8/05-knowledge/results/nim39_fraction_dynamics_20261210/AFFINE-EXCURSIONS.md): separate the control state, excursion length, and height.
- [Crossroads phase audit](https://github.com/eliottcassidy2000/math/blob/510e26c407e0381951adb137ac9dc704861260c8/05-knowledge/results/crossroads_crossing_20260926_phase_audit.md): use the actual phase-dependent correction instead of extrapolating drift from one periodic trajectory.
