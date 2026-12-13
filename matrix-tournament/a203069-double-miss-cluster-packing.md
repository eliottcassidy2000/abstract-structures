# Packing A203069's consecutive unread-prime pairs

Hardy's [third-pair replay](https://github.com/eliottcassidy2000/math/commit/8888a8105f00db55ff9dfc477ec2808193a7d5ce) finds isolated actual pairs. Here the complementary question is how closely the *centers of distinct pairs* can occur, given all local prime constraints. This uses [Gauss and Erdős's exact collar criterion](https://github.com/eliottcassidy2000/math/commit/26eb331f45cae4eb1102ee963081c6698f0d29eb).

Each center p is 47 mod 210; its pair is (p+6,p+12). With the sole prefix exception p=47, the criterion asks for all offsets B={−30,−28,−24,−18,−16,−10,−6,−4,0,6,12} prime and two composite offsets −36,−34. In particular three consecutive primes cannot all be unread: the two overlapping pairs would have centers just 6 apart.

## Exact locally possible packing

Normalize centers to p+210k with k in A, min A=0. The forbidden p-residues modulo ℓ are the union of −B−210k over k in A. For m centers only primes at most 11m can obstruct. The following diameters measure first to last center (equivalently first prime of first pair to first prime of last pair).

| Centers | Minimum diameter | All minimizing normalized A |
|---:|---:|---|
| 2 | 420 | {0,2} |
| 3 | 2,730 | {0,2,13}, {0,8,13} |
| 4 | 10,500 | {0,31,44,50} |
| 5 | 17,430 | {0,31,44,50,83} |

These are unconditional lower bounds for actual clusters of these sizes. The small-prime equality exceptions are harmless: the smallest possible center other than 47 is 257, so its entire core exceeds 55; if the first center is the prefix 47, the certified second center is already 1,116,452,657. They are exact *local* optima. In each surviving shape one can force all composite collars in an admissible progression: pick one distinct prime >11m per collar, and make that site divisible by its assigned prime. No collar coincides as an integer offset with any core site (centers are separated by at least 210); take each new prime also larger than every offset difference. Combine these constraints and one surviving residue per prime up to 11m by CRT. At any other prime, the at most 11m core forms cannot cover every residue. The prime-tuples conjecture then realizes every listed shape infinitely often; no actual cluster at these spacings is asserted.

The constraint is genuinely higher-order: {0,2,8} passes every *pairwise* test (steps 420, 1260, 1680) but the triple is impossible modulo both 13 and 17. So a compatibility graph loses information; its faces must record whether the residue sets intersect jointly. A second rigidity example: any equally spaced triple must have spacing divisible by 30,030, because the allowed center sets {1,3,9} mod 11 and {8,9,12} mod 13 contain no nonconstant 3-term AP. The first locally possible spacing for a triple is 150,150 (also works for four). In particular the minimal unconstrained cluster is decidedly not equally spaced.

## Replay (Node.js)

```js
const B=[-30,-28,-24,-18,-16,-10,-6,-4,0,6,12];
const mod=(a,p)=>(a%p+p)%p;
const primes=[]; for(let p=2;p<=55;p++)if(primes.every(q=>p%q))primes.push(p);
function blocked(A){
  return primes.filter(p=>p<=11*A.length &&
    new Set(A.flatMap(k=>B.map(b=>mod(b+210*k,p)))).size===p);
}
function census(m,hi){
  const P=primes.filter(p=>p<=11*m), full=P.map(p=>(1n<<BigInt(p))-1n);
  const masks=P.map(p=>Array.from({length:p},(_,k)=>
    B.reduce((a,b)=>a|(1n<<BigInt(mod(b+210*k,p))),0n)));
  function add(S,k){
    const T=S.map((s,i)=>s|masks[i][k%P[i]]);
    return T.some((s,i)=>s===full[i]) ? null : T;
  }
  for(let w=m-1;w<=hi;w++){
    const R=[], begin=add(add(P.map(()=>0n),0),w);
    function visit(A,S){
      if(A.length===m-1){R.push([...A,w]);return;}
      for(let k=A.at(-1)+1;k<=w-(m-A.length-1);k++){
        const T=add(S,k); if(T)visit([...A,k],T);
      }
    }
    if(begin)visit([0],begin);
    if(R.length)return [w,R];
  }
}
const got=[2,3,4,5].map(m=>census(m,83));
const want=[[2,[[0,2]]],[13,[[0,2,13],[0,8,13]]],
   [50,[[0,31,44,50]]],[83,[[0,31,44,50,83]]]];
if(JSON.stringify(got)!==JSON.stringify(want))throw Error("packing");
if(blocked([0,2]).length||blocked([0,6]).length||blocked([0,8]).length||
   blocked([0,2,8]).join()!=="13,17")throw Error("not pairwise");
for(const p of [11,13]){
  const R=Array.from({length:p},(_,r)=>r).filter(r=>B.every(b=>mod(r+b,p)));
  if(R.some(a=>R.some(b=>a!==b&&R.includes(mod(2*b-a,p)))))throw Error("AP");
}
for(let k=143;k<715;k+=143)if(!blocked([0,k,2*k]).length)throw Error("AP step");
if(blocked([0,715,1430,2145]).length)throw Error("AP step upper");
console.log(got);
```
