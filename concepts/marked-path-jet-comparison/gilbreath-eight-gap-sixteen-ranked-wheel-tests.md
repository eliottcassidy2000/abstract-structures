# Eight Gilbreath appends: 16 ranked wheel tests are necessary and sufficient

This sharpens the [single-span simplex certificate](https://github.com/eliottcassidy2000/math/blob/3cab4f2bbae1d2435e204d6427bec0353951cd27/research/gilbreath-eight-gap-single-span-simplex-three-prime-wheel.md). Use the same genuine old prime prefixes and bound S=(p[n+8]−p[n])/2; new gaps are arbitrary positive integers with sum ≤S. A test (q,j) rules out a hypothetical j-th endpoint divisible by q unless the endpoint is q itself. The bank is fixed across prefixes and only q=3,5,7 are available. This is not an assertion about which primes may be used in an unrestricted modular bank.

**Exact finite result.** The two minimum banks both test 3 and 5 at ranks 1–7. For 7 they test rank 7 and either rank 1 or rank 6. No rank 8 test is necessary. Both banks are valid with an upper bound on the span, and the lower bound still holds if the last endpoint is pinned exactly to the observed eighth prime. Thus the same two banks are optimal in both models. The parent certificate already handles prefixes from 211 without a wheel; the new replay covers the 45 earlier prefixes. It checks 14,655 and 15,991 surviving vectors respectively (or 5,567 and 5,654 with pinned endpoints).

For necessity, fourteen exact-span bad tapes each violate just one coordinate of the full 24-check bank: one for each rank 1–7 of 3 and 5. One more bad tape at p=19 violates only (7,7), at endpoint 49. A tape at p=47 violates only (7,1) and (7,6), at endpoints 49 and 77. These disjoint requirements force 16 checks and the two possibilities. The 45-prefix suffix replay below establishes sufficiency.

The structure is a joint contraction: a Ferrers-style remaining-sum budget restricts the lift, the right-edge absolute-difference tensor contracts from the marked old side, and the CRT witness masks lead to a finite hitting problem. This is the same distinction between [marked positions and a recovered seam](https://github.com/eliottcassidy2000/abstract-structures/blob/e933c260ecfa8ff94cfc9e62f4456075e5e43df2/concepts/marked-path-jet-comparison/gilbreath-exceptional-edge-raw-quartet-factor-replay.md), [staircase read budgets](https://github.com/eliottcassidy2000/abstract-structures/blob/9b23afcb8d71197798af7546a25bf2404a8139c1/concepts/marked-path-jet-comparison/gilbreath-six-bit-payments-two-raw-high-marks.md), and [disjoint phase lanes](https://github.com/eliottcassidy2000/abstract-structures/blob/953801e33ab0a122951d624e700b3fa33427cc9a/concepts/marked-path-jet-comparison/gilbreath-pascal-unequal-dyadic-defect-radii.md). Here each lower-bound witness forces a *named rank*, not a claim of independence among primes. This is a finite calibration only, not an infinite prime-span bound or proof of Gilbreath.

## Standalone JavaScript replay

```js
const P=[];
for(let p=3;P.length<53;p+=2)
  if(!P.some(q=>q*q<=p && p%q===0)) P.push(p);
function fold(d,x){
  const v=[x];
  for(const y of d){x=Math.abs(x-y);v.push(x);}
  return v;
}
const rows=new Map();
let E=[];
for(let n=0;n<45;n++){
  if(n) E=fold(E,(P[n]-P[n-1])/2);
  rows.set(P[n],{E,S:(P[n+8]-P[n])/2});
}
const Q=[3,5,7];
const witness=[[3,7,1,[1,1,1,3,2,3,1,3]],[3,3,2,[2,1,1,1,2,1,2,3]],[3,3,4,[1,1,1,1,1,3,2,3]],[3,17,8,[1,5,1,1,2,2,1,2]],[3,7,16,[3,2,1,2,2,1,1,3]],[3,5,32,[1,3,2,1,2,2,1,1]],[3,3,64,[1,1,3,2,1,2,2,1]],[5,23,1,[1,2,1,5,1,2,3,3]],[5,19,2,[2,1,2,1,5,1,2,3]],[5,17,4,[1,2,1,2,1,5,1,2]],[5,13,8,[2,1,2,1,2,1,5,1]],[5,7,16,[3,2,1,2,1,2,1,3]],[5,5,32,[1,3,2,1,2,1,2,1]],[5,3,64,[1,1,3,2,1,2,1,2]],[7,19,64,[5,1,3,2,1,2,1,2]],[7,47,33,[1,2,7,2,1,2,1,2]]];
for(const [q,p,mask,x] of witness){
  let {E:d,S}=rows.get(p),pos=p,bad=false,V=[];
  if(x.length!==8||x.some(g=>g<1)||x.reduce((a,b)=>a+b)!==S) throw Error("span");
  x.forEach((g,j)=>{
    pos+=2*g;d=fold(d,g);bad ||= d.at(-1)>1;
    for(const t of Q)if(pos!==t&&pos%t===0)V.push(t+":"+(j+1));
  });
  const W=Array.from({length:8},(_,j)=>j).filter(j=>mask>>j&1).map(j=>q+":"+(j+1));
  if(!bad||V.join()!==W.join())throw Error("witness");
}
const base=[3,5].flatMap(q=>Array.from({length:7},(_,j)=>[q,j+1]));
const counts=[];
for(const j of [1,6]){
  const B=[...base,[7,j],[7,7]];
  let total=0,pinned=0;
  for(const [p,{E,S}] of rows){
    function branch(d,k,sum,bad){
      if(k===8){
        if(bad)throw Error("unsafe "+p);
        total++;pinned+=sum===S;return;
      }
      for(let h=sum+1;h<=S-(7-k);h++){
        const z=p+2*h;
        if(B.some(([q,r])=>r===k+1&&z!==q&&z%q===0))continue;
        const v=fold(d,h-sum);branch(v,k+1,h,bad||v.at(-1)>1);
      }
    }
    branch(E,0,0,false);
  }
  counts.push([total,pinned]);
}
if(counts.flat().join()!=="14655,5567,15991,5654")throw Error("census");
console.log(counts);
```
