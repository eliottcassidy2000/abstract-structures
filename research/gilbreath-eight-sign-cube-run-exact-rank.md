# Exact rank of all eight-sign high-band cube tests across a run

The [high-band test](https://github.com/eliottcassidy2000/math/blob/928c91686923b0db35ada23b0cd90ccd692f4ebb/research/littlewood-gilbreath-eight-sign-multiband-cubic-log-charge.md) gives a fixed-endpoint and two-endpoint fair-bank law. The joint rank across *any consecutive run* has a closed gap formula, also for weight k rather than three. This is an independent fair-bit result, not a prime probability, and concerns the all-even event rather than near-zero fractions.

Let P be the dyadic band width, let A be the q-bit addresses of weight k (1≤k≤q), and use every P low base at each of H consecutive endpoints. If H−1=sP+r (0≤r<P), then the direct binary rank is

    (P−r) U(s+1)+r U(s+2),
    U(l)= |A+[0,l−1]|
        = l + Σ_{t=1}^k Σ_{z≥0, z+t<q}
               C(q−z−t−1,k−t) min(l, 2^z+2^(t−1)−1).

A binomial coefficient outside its natural range is zero. The exact fair probability that every test is even is 2 to the negative of this rank.

**Proof.** The P base positions slide over a union of P+H−1 successive physical addresses. Group bases by residue modulo P; each lane has s+1 or s+2 consecutive base positions at stride P. Different lanes operate on disjoint raw bits. In one lane with l positions, write z for the stride (unrelated to the counting index z in the display). The forms are z^j(1+z)^a for 0≤j<l and a∈A. Substituting t=1+z, the polynomials (t+1)^j for 0≤j<l are an invertible unitriangular basis of polynomials of degree less than l. The lane span is therefore exactly the span of distinct monomials with exponents in A+[0,l−1]. Viewing that set as a union of ordered equal-length integer intervals yields l plus the adjacent gaps truncated at l.

Write a nonterminal fixed-weight address with z trailing zeros followed by t ones and then a zero. Its successor moves the first available one upward and packs the remaining t−1 ones at the bottom. The gap is 2^z+2^(t−1)−1, and its multiplicity is C(q−z−t−1,k−t) because exactly k−t high bits remain to choose. This proves the closed formula. At l=2 it recovers the reported neighboring-shift overlap count for k=3.

**Saturation.** For q>k the largest gap is G=2^(q−k−1)+2^(k−1)−1: any feasible gap has z≤q−k−1 and t≤k, and the joint equality is feasible. Thus the first run length at which *every lane* covers a full interval of exponents is H=1+P(G−1). After that the rank grows by precisely one per additional endpoint, not by P·|A|. At P=256,q=8,k=3, ranks at H=1,257,4609 are 14,336, 24,832, 60,416 respectively; 4609 is the saturation threshold.

Archive links: [binary Golomb separation](https://github.com/eliottcassidy2000/math/blob/c30d5b558fc43bcda6b4555702e3b6ac33c80ee3/01-canon/theorems/THM-2786-binary-golomb-universal-edge-difference-separation-and-graceful-compression-boundary.md) tracks which differences must be distinguished instead of treating all conflicts alike; the [arborescence audit](https://github.com/eliottcassidy2000/math/blob/eec0a38a94cfde7f2f7378f902b1115e132e05e1/05-knowledge/results/arborescences_vs_hampaths_klein_S314.out) is a separate example where a named incidence count separates observationally similar objects; [cyclotomic moment depth](https://github.com/eliottcassidy2000/math/blob/173f45aaf28bfca9ed5d0334c3101a6a8db9497b/05-knowledge/results/lrc_2p_family_moment_order_depth_kps.out) illustrates why the final saturating observation can matter more than the number of early ones. These are analogies, not proof inputs.

Exact binary elimination matched the formula on 2,128 small configurations:

```js
const pc=x=>x.toString(2).replaceAll("0","").length;
const C=(n,k)=>k<0||k>n?0:k===0?1:C(n-1,k-1)+C(n-1,k);
function U(q,k,l){let n=l;for(let t=1;t<=k;t++)for(let z=0;z+t<q;z++)n+=C(q-z-t-1,k-t)*Math.min(l,2**z+2**(t-1)-1);return n}
function formula(q,k,P,H){const s=Math.floor((H-1)/P),r=(H-1)%P;return (P-r)*U(q,k,s+1)+r*U(q,k,s+2)}
function rank(q,k,P,H){const v=new Map();for(let a=0;a<2**q;a++)if(pc(a)===k){for(let j=0;j<P+H-1;j++){let x=0n;for(let b=a;;b=(b-1)&a){x^=1n<<BigInt(j+b*P);if(!b)break;}while(x){const u=x.toString(2).length;if(v.has(u))x^=v.get(u);else{v.set(u,x);break;}}}}return v.size}
let checks=0;for(let q=1;q<=7;q++)for(let k=1;k<=q;k++)for(let P of [1,2,4,8])for(let H=1;H<=19;H++){if(rank(q,k,P,H)!==formula(q,k,P,H))throw Error([q,k,P,H]);checks++}console.log({checks,R1:formula(8,3,256,1),R2:formula(8,3,256,257),R3:formula(8,3,256,4609)});
```
