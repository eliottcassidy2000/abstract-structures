# Four-phase Gilbreath wheels: exact start law by interval autocorrelation

The [forced four-phase rail](https://github.com/eliottcassidy2000/math/blob/ad3e74f61f65d9709dbd1c4caaa6c6bb8dd90fcc/research/gilbreath-wheel15-forced-four-phase-rail-prime-cutoff.md) has half-gaps g,g+d,g,g−d, and the [center-height analysis](https://github.com/eliottcassidy2000/math/blob/822badb871430fe08e943d041bdb5f82d3008482/research/gilbreath-four-phase-rail-primorial-center-bounds.md) asks whether there is a start. The following counts **all** starts at a fixed phase. It extends the separate [two-phase alternating joint-moment law](https://github.com/eliottcassidy2000/math/blob/0485115e7cb5f488e4af894c63f62aacbd47d2b6/research/gilbreath-alternating-wheel-joint-phase-moments.md), not the prime-realization result.

## Local law

Fix n=4m vertices beginning just before the displayed first gap. Work at odd p. If g≠0 modulo p, divide all offsets by 8g. They become I, I+a, I+h, I+h+a, where I={0,...,m−1} mod p, a=1/4, and h=(2+d/g)/4. With C the complement of I∪(I+a) in F_p, the number of permitted initial prime residues is

    w_p(g) = |C ∩ (C+h)|.

Indeed the two lane pairs are exact translates, and negation of the start is a bijection. At g=0, the offset set is {0,2d}, so the weight is p−2 if p∤d and p−1 otherwise. When p∤d the nonzero g visit each h except 1/2 exactly once. The omitted value would have carried (p−n)_+ starts, since t=0 produces the flat arithmetic progression. Thus for every p≤n, omission of that h never removes a positive weight. If instead p|d, for p≤n only g=0 survives.

Take a_0=min(a,p−a) with a represented in 1,...,p−1. For p≤n we have m≥a_0. The union I∪(I+a) is a single circular interval or the entire circle. If p∤d, put L=max(0,p−m−a_0). The complete histogram of positive weights consists of the singular weight p−2, together with (when L>0) one L and two copies each of 1,...,L−1. In fact C is a cyclic interval of length L≤(p+1)/2, whose overlap with its shifts has exactly that triangular histogram. This says for a **fixed initial phase** exactly where the middle wheel becomes forced to use g=0: L=0. It distinguishes p=1 mod 4 and p=3 mod 4 through a_0=(p−1)/4 or (p+1)/4.

For a wheel through n, impose g=0 at 3 and 5 as required by the named component, and assume gcd(d,15)=1; choosing odd starts only contributes the single parity class. For r≥1 the count of r ordered starts over one common g factors by CRT. The middle local factor, for p∤d and L≥1, is

    S_r(p) = (p−2)^r + L^r + 2 sum_(j=1)^(L−1) j^r.

For L=0 it is (p−2)^r. At p=11, n=24, d=1, the admissible weights are 9,2,1,1. Thus gap sampling has collision probability 1/4; joint sampling followed by forgetting the start has collision probability 87/169. The ratio 348/169 is a statement about the observer, not prime frequency. Moreover, except when C is empty or full, the *full circulant overlap matrix* over F_p is invertible: its convolution polynomial evaluates to |C|²≠0 at x=1 and x^p−1=(x−1)^p. By the determinant it remains invertible modulo p^k. The ranked histogram and the named shift matrix are therefore quite different observations.

## Wheel-wide collision exponent

For fixed positive d coprime to 15, let K_p count positive weights. The ratio of same-gap collision probabilities, joint sampling versus uniform-gap sampling, is the product of K_p S_2(p)/S_1(p)^2. Its logarithm is

    ((2/3) log(4/3) + o(1)) n/log n.

To see this, p≤n/3−O(1) contributes only one gap. On n/3+n/(log n)^3≤p≤n, outside the fixed prime divisors of d, L≫n/(log n)^3; the singular weight contributes o(1) relatively to both moments uniformly. Here K_p=2L, S_1=L²+(p−2), and S_2=(2L³+L)/3+(p−2)², so the local ratio tends uniformly to 4/3. The transition band has O(n/(log n)^3) integers, each contributing at most log n to the logarithm, since the ratio lies between 1 and K_p≤p. The prime number theorem counts (2/3+o(1))n/log n primes in the middle. This is the exact leading collision exponent, not a testing-error exponent or a distribution of actual primes.

## Direct check

```js
function local(p,m,d){
 const mod=x=>(x%p+p)%p,A=Array.from({length:p},(_,i)=>i),a=A.find(x=>4*x%p===1), C=A.filter(i=>!A.slice(0,m).includes(i)&&!A.slice(0,m).some(j=>mod(j+a)===i)), w=[];
 for(let g=0;g<p;g++){if(!g){w.push(d%p?p-2:p-1);continue;}const inv=A.find(i=>i*g%p===1), h=mod(a*(2+d*inv));w.push(C.filter(c=>C.includes(mod(c-h))).length);}
 return w;
}
let checks=0;
for(let p=7;p<70;p+=2){
 if(Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).some(i=>p%i===0)) continue;
 for(let m=1;m<=p;m++)for(const d of [0,1,2,p-1,p,p+1]){
  const w=local(p,m,d);
  for(let g=0;g<p;g++){
   const S=new Set();
   for(let i=0;i<4*m;i++)S.add((8*g*Math.floor(i/4)+[0,2*g,4*g+2*d,6*g+2*d][i%4])%p);
   if(w[g]!==p-S.size) throw Error([p,m,d,g]);
   checks++;
  }
 }
}
if(checks!==149568) throw Error(checks);
```

## Three unrelated archive transfers

- [Ore grade-response gauge](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/01-canon/theorems/THM-2240-dc2-grade-response-gauge-is-not-a-continuation-state.md): a grade-six response hides a grade-seven continuation change. Likewise the count of surviving g hides the start multiplicity of a named g; a second-moment test detects the loss.
- [Seven-vertex arborescence drift test](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/04-computation/arb_autonomy_n7_kps_S128c33.py): that code buckets by the raw tree count and checks whether the average flip drift is constant. The analogous test here is whether a bucket of admissible gaps has constant w; 9,2,1,1 is an exact negative answer.
- [Aliquot 220/820 and four log-zeta layers](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/05-knowledge/results/aliquot_220_820_log_zeta_four_layers_20261209.md): equal first local cancellations can leave distinct next-stage data. Here the shift autocorrelation gives the exact higher moments after matching only the geometry of the two pairs of lanes; no analytic zeta claim transfers.
