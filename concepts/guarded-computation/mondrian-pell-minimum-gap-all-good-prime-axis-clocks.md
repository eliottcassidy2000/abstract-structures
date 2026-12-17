# All good-prime axis clocks on the two minimum taller Mondrian Pell packets

Extend the [exact 29-adic address](https://github.com/eliottcassidy2000/math/blob/e397fc9d6d57de5daff1c4c1b7f116444e82aca7/research/mondrian-pell-exact-29-tower-both-minimum-orbits.md) for the gap-768 packets with square axis scales. This concerns only the two *taller-than-wide minimum-gap* orbits, not all area-budget winners and not the wider minimum.

Take A=672, B=275, D=AB=184800, W=√D/B, α=(136+87W)/√(32/B), and β=α²=317899+(1479/2)√D. The common integral Pell step is α⁴. The two packets together are the positive odd exponents m=4j±1, using the appropriate positive tails. Write y_m+x_m W=√(32/B) α^m. At every prime p not dividing 2D, let d be the order of β mod p in the quadratic algebra, and let s=v_p(β^d−1) (minimum valuation of the two coefficients).

**Exact classification.**
1. If d is odd, the only axis that can be divisible by p is x. It is divisible iff d|m, and there v_p(x_m)=s+v_p(m).
2. If d≡2 mod 4, the only possible axis is y. It is divisible iff (d/2)|m, and there v_p(y_m)=s+v_p(m).
3. If 4|d, neither axis is divisible at any odd m.

Indeed, x is a unit multiple of β^m−1 and y of β^m+1 in the unramified algebra after adjoining the needed square roots of units. The order d divides p−1 in the split case and p+1 in the nonsplit case because β has norm 1, so d is prime to p. In the split case the components are inverse and simultaneous divisibility follows. The minus sign on the y case is available at an odd exponent iff d has 2-adic valuation one; apply the odd-prime lifting identity to −β^(d/2), whose distance from 1 has valuation s. Ordinary lifting on β^d handles x. Valuations here are of the square roots x,y; the square multipliers have twice those valuations.

**A real interaction between primes.** For each positively marked prime q, put a_q=d_q on an x mark or d_q/2 on a y mark as appropriate. The combined orbit condition for prescribed valuations r_q is exactly:
- each axis has to be the one allowed by its prime, with r_q≥s_q;
- let C=lcm_q a_q; require v_q(C)≤r_q−s_q for each marked q.

Necessity holds because every admissible m is a multiple of C. Sufficiency holds by multiplying C by the missing powers of the respective q; m stays odd. In particular **p=59 has d=29 and marks x**, so any 59-marked drawing already has v₂₉(x)≥2. Exact v₂₉(x)=1 and a positive 59-mark are individually possible, but impossible together. Exact depths (2,1) are possible, e.g. at m=29. This is not a failure of CRT: the divisibility contributed by the *orders* has to be checked before applying it.

## Rounding and first exceptional depths

For one allowed prime with order-derived odd divisor a, and exact exponent r≥s, the retained exponents are odd multiples of K=a p^(r−s) excluding multiples of pK. In log-budget coordinates, log(x_m² y_m²)=4m log α+constant+o(1). Pooling both packets removes the half-step ambiguity. The weak bank thus has equally spaced arrivals at spacing H=8K log α, and exact valuation removes one arrival per p: p−2 limiting gaps of H and one of 2H, with mean backoff (p+2)H/(2p). This describes arrival times on these orbits only.

In an exact scan through 500 there are 90 good primes: 33 can mark x, 27 can mark y, and 30 mark neither. Two have s=2, and no other one has s>1: **23** (d=22, y-axis, all odd multiples of 11) and **251** (d=25, x-axis, all odd multiples of 25). Thus no stage has exact valuation one on those axes even though divisibility does occur. Modulo p³ the √D coefficients of β^d−1 are 5819 and 2835045 respectively, both nonzero and divisible by p². For 29 the rule specializes to d=s=1 and v₂₉(x)=1+v₂₉(m).

## Archive comparison and replay

[The dyadic Pythagorean norm chart](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/05-knowledge/results/385_49_11_complete_dyadic_triangle_and_projective_sequence_atlas_20261208.md) separates the two norm-factor rails; [binary corner timing](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/04-computation/amm12592_binary_clock_parity_thm2976.py) suggests naming the first nontrivial congruence depth rather than treating every prime as generic; [the affine integer-lift guardrails](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/01-canon/theorems/THM-1099-route-b-threshold-affine-lift-guardrails.md) suggest checking the forced order divisors before gluing local marks. These are proof comparisons, not identifications.

```js
const prime=n=>n>=2&&!Array.from({length:Math.max(0,Math.floor(Math.sqrt(n))-1)},(_,i)=>i+2).some(q=>n%q===0);
const step=M=>{
 const a=317899n%M,b=(1479n*(M+1n)/2n)%M;
 return ([u,v])=>[(a*u+184800n*b*v)%M,(b*u+a*v)%M];
};
let data=[];
for(let p=3;p<=500;p++)if(prime(p)&&184800%p){
 let P=BigInt(p),d=0,z=[1n,0n],f=step(P);
 do{z=f(z);d++;if(d>p+1)throw Error(p);}while(z[0]!==1n||z[1]!==0n);
 let s=1;
 for(let k=2;k<=4;k++){
   f=step(P**BigInt(k));z=[1n,0n];
   for(let i=0;i<d;i++)z=f(z);
   if(z[0]!==1n||z[1]!==0n)break;
   s=k;
 }
 data.push([p,d,d%2?"x":d%4===2?"y":"none",s]);
}
if(data.length!==90||data.filter(z=>z[2]==="x").length!==33||
 data.filter(z=>z[2]==="y").length!==27||
 JSON.stringify(data.filter(z=>z[3]!==1))!=='[[23,22,"y",2],[251,25,"x",2]]'||
 JSON.stringify(data.filter(z=>[29,59].includes(z[0])))!=='[[29,1,"x",1],[59,29,"x",1]]')
 throw Error("census");
```
