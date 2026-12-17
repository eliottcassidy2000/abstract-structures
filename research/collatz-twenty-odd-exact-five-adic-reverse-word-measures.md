# The five-adic square phase survives the 29-step Collatz repair

On the [twenty-odd second-cooling chord](https://github.com/eliottcassidy2000/math/blob/c74655fc7a8e139b36f6f024be985fb664aa43ac/research/collatz-twenty-odd-second-cooling-sharp-29-double-square.md), the [first odd parent is a nonsquare mod 5](https://github.com/eliottcassidy2000/math/blob/35ea78e5d14c89c2e6a0a9fa2e4f42aab1936d76/research/littlewood-collatz-twenty-odd-penultimate-parent-sharp-five-adic-veto.md). This is not an inherited veto. Every fixed inverse word acts by an affine bijection mod 5: E is multiplication by 2 and O is (2x−1)/3. Starting from the common parent residue 3, the known 29-step word lands at residue 0. The informative distinction only appears at the next digit.

## Exact local mass, not a global density

Let D=2²²+3²⁰, D0=D/5. The chord equation forces c=5q and u=(1+20q²)/D0. Use normalized Haar measure on q in Z_5; this samples *local chord-root phases*, not integer seeds or marked Pell exponents. The formal endpoint on the actual successful length-29 word is F=(2²⁷u−693)/243. It can be a square only on q≡±1 mod 5. On either disk Z=F/25 is uniformly distributed on Z_5: after writing q=q0+5t, its linear coefficient in t is a unit and every higher coefficient is divisible by 5. This gives an isometry and a bijection modulo each power of 5. A uniform 5-adic integer is a square with probability 5/12, by summing the two nonzero square classes over the even valuations. Thus the exact local mass is **1/6**. In particular the square root of every actual landing source on this word is divisible by 5. The corrected [cooling-class character](https://github.com/eliottcassidy2000/math/blob/38a5b74b98e9281992438ff6e67fcbea327f3eb2/research/collatz-fermat-mersenne-quadratic-read-and-minimal-near-wall-register.md) does not encode this within-class phase.

For the 124 formal mixed words through length 28 in the linked sharp proof, an endpoint (Au+C)/Q−1 becomes (a+Bq²)/(D0 Q), with a=A+D0(C−Q), B=20A and v5(B)=1. The exact square masses are:
- 53 words: none;
- 58 words: all local phases;
- 11 words: 1/6 (two simple root disks after taking out a factor 5);
- 2 words: 1/5 (the disk q≡0, with endpoint of valuation exactly 2 and a square unit).
For the remaining rejected deep case, v5(a)=3. On q≡0 write q=5t: after division by 125 the resulting quadratic is nonzero mod 5 for all t, so the valuation stays odd. Outside that disk valuation is 1. The census makes no new exclusion after the full linked Pell proof.

## A shared-phase calculation

Among the 13 shorter words with nontrivial positive mass, eight have square phases disjoint from the 29-step word already in q mod 5. The other five give scaled outputs of the form λZ+μ on its two disks. The residue pairs (λ,μ) are (4,3), (3,1), (2,4), (4,3), (2,2). Two have joint mass **2/25**, the other three **13/150**, not the product 1/36. Indeed when Z≡0, the conditional square probability is 1/12; the same holds at the different zero of the other form. Nonzero square digits lift automatically. Moreover the (4,3) row covers Z≡4 and the (3,1) row covers Z≡0,1 whenever Z is square. Thus **every 5-adic phase of the 29-step repair also passes a shorter nontrivial formal word at 5**. These shorter words are still globally excluded. This is why a useful exact local read is not an existence certificate.

The archive inputs were [Golay pants](https://github.com/eliottcassidy2000/math/blob/5bb534e6cb16c0c35401414a1089bf18765aee76/05-knowledge/results/golay23_89_torsion_pants_minimal_gluing_erdos_20261212.md) (carry the marked coordinate when combining outputs), [integral tensor tests](https://github.com/ascendnoosphere/Stuff/blob/80eba2dbf934d773e6c0e06b559bfb1aab9b7b06/Dec11/PowerTests.tex#L384-L455) (rational recovery loses index; here keep the factor 25), and the [repunit columns](https://github.com/eliottcassidy2000/math/blob/5bb534e6cb16c0c35401414a1089bf18765aee76/05-knowledge/results/prime_quartet_27_41_marked_1009_repunit_20261208.md) (a shared digit is not independent in two marked paths). This is a local extension of the twenty-odd lane, not resolution of Collatz or an exclusion for the separate 82-step two-arm family.

```js
const m=20n,E=2n**m,A0=3n**19n,D=(4n*E+3n*A0),D0=D/5n;
const gcd=(a,b)=>b?gcd(b,a%b):a;
const mod=(a,p)=>(a%p+p)%p;
const val=x=>{if(!x)throw Error('zero');let i=0;while(x%5n===0n){i++;x/=5n}return i};
function inv(a,p){for(let x=1n;x<p;x++)if(mod(a*x,p)===1n)return x;throw Error('inverse');}
let rows=[];
function rec(A,C,Q,w,b){
 if(b&&C%gcd(A,Q)===0n&&(A<E*Q||A+C<E*Q)){
  const a=A+D0*(C-Q), d=D0*Q,B=20n*A;
  const vc=val(a), s=Number(mod(a*inv(d,5n),5n));
  const r=Array.from({length:5},(_,q)=>q).filter(q=>mod((a+B*BigInt(q)**2n)/5n,5n)===0n);
  rows.push({w,A,C,Q,vc,s,r});
 }
 if(w.length===28)return;
 rec(2n*A,2n*C,3n*Q,w+'O',b);
 if(b<3)rec(2n*A,2n*C-Q,Q,w+'E',b+1);
}
rec(A0,0n,1n,'OE',0);

const h={};for(let {A,C,Q,w,vc,s,r} of rows){
 const a=A+D0*(C-Q),d=D0*Q,B=20n*A;
 let f;
 if(vc===0)f=[1,4].includes(s)?"1":"0";
 else if(vc===1)f=r.length===2?"1/6":"0";
 else if(vc===2)f=[1n,4n].includes(mod(a/25n*inv(d,5n),5n))?"1/5":"0";
 else{
  if(vc!==3||Array.from({length:5},(_,j)=>j).some(j=>mod(a/125n+B/5n*BigInt(j)**2n,5n)===0n))throw Error("deep branch");
  f="0";
 }
 h[f]=(h[f]||0)+1;
}
if(rows.length!==124||h["0"]!==53||h["1"]!==58||h["1/6"]!==11||h["1/5"]!==2)throw Error("census");
const H=2n**27n, want=rows.filter(r=>r.vc===1&&r.r.join()==="1,4").map(({w,A,C,Q})=>{
 const c=A*693n+(C-Q)*H;if(c%25n)throw Error("scaling");
 return [Number(mod(A*243n*inv(H*Q,5n),5n)),Number(mod(c/25n*inv(H*Q,5n),5n))];
});
if(String(want)!=="4,3,3,1,2,4,4,3,2,2")throw Error("joint rows");

```
