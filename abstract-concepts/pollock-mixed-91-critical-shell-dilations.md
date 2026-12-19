# Exact repair criterion on the sharp mixed-91 shell

Take the [sharp mixed-91 endpoint](https://github.com/eliottcassidy2000/math/blob/8b406dd3c6e5bd4d65a8c1a2c30b2acd1898350c/research/shannon-pollock-sharp-mixed-91-positivity-radius.md)
`Q/a² = 27+121/179²` in the split-center chart (a+x,a−x,3a+y,3a−y). Necessarily a=179m and Q=865228m²: 179 does not divide 121, so the denominator of the ratio is in lowest terms.

**Classification.** The strict positive quartet exists **iff m contains a prime p≡1 mod 3**. When it exists, every positive quartet at this norm has four distinct nonzero summands, for both the tetrahedral and octahedral index conventions in the chart.

## Why the extra factor works

Factor in the Eisenstein integers and peel one split factor at each of 7 and 13. Let δ=atan(1/(3√3)), ε=atan(√3/7), u=ε−δ, v=ε+δ. For a remaining factor of argument φ, the four angles relative to vertical, on the 60° circle, are φ±u and φ±v. The admissible distance from vertical is the open band (β,α), where tan β=11/(537√3) and α=asin(a/√Q). The rectangular geometry gives α−β=60°−2v as in the linked sharp-radius proof.

By reflection reduce φ to [0°,30°]. Four successive intervals witnessing admissibility are those in which φ+u, φ−u, v−φ, or 60°−v−φ respectively belongs to (β,α). They cover [0°,30°] except φ*=v−β. Indeed the first two overlap because u<α−β; the second and third overlap because α>δ; the third and fourth just meet at their excluded endpoint v−β; and the fourth contains 30°. For completeness, tan u=1/(11√3), tan((60°−2v)/2)=√3/19, so u<60°−2v and β<(60°−2v)/2. Also α>δ since Q/a²<28 and sin δ=1/√28. At φ* the two unnamed angles have distances 2δ−β and 2ε−β, both larger than α (δ>10°, 2ε<30°, β<1°, α<12°). Thus on the full circle there are exactly two failing residual phases, ±φ*.

The norm is `Q/4 = 7·13·2377·m²`. If m has a split factor p, at least two copies of p remain available **after** peeling one each at 7 and 13. This includes p=7 or 13, whose original valuations are then at least three. Three successive allocations of p give three distinct residual phases modulo units: otherwise a nonzero power of π/π̄ would be a unit, contradicting its prime valuations. They cannot all be among the two failing phases. If m has no split factor, all extra prime allocations are forced up to units (including the ramified prime 3). Every normalized representative is just a scaling by m of a representative of the m=1 shell, which fails by the exact shell enumeration below.

## Distinct, nonzero terms

A strict representative must have both coordinates nonzero, since Q>27a². By signs write x,y>0. The only cross-pair collision is y=2a±x; squaring forces Q/a²−3 to be a rational square. But Q/a²−3=769105/179² and 769105 is strictly between consecutive squares. An index 1 would require x=a−1 or y=3a−1. In the first case y²=(527m)²+(358m−1)/3 lies strictly between consecutive squares. In the second case x=11m+k with k≥1, and (3222−22k)m=k²+3. Thus k≤146, and none of those 146 denominators divides its numerator.

```js
const q=865228,a=179;
const shell=[];
for(let x=0;x*x<=q;x++){
 const y=Math.sqrt((q-x*x)/3);
 if(Number.isInteger(y)&&((x-y)&1)===0)shell.push([x,y]);
}
if(shell.length!==12||shell.some(([x,y])=>x<a&&y<3*a))throw Error("base");
for(let k=1;k<=146;k++)if((k*k+3)%(3222-22*k)===0)throw Error("index 1");
if(!(876**2<769105&&769105<877**2))throw Error("square");
const m=7;
if(605**2+3*3743**2!==q*m*m||605>=179*m||3743>=537*m)throw Error("first repair");
```

The threshold is in one fixed split-center chart. It does not imply that arbitrary Pollock targets land on this shell or satisfy the needed index constraints in a different chart.
