# Integral half-turn triangles are exactly Markov triples

[Hadamard's three-chord gluing test](https://github.com/eliottcassidy2000/math/blob/74808b20449c1cd984b4dd4f67771fe979d7f3a9/research/first-25-farey-triangle-three-view-gluing-law.md) decides when three determinant labels can form one primitive rational triangle. Add the condition from the [first-25 half-turn atlas](https://github.com/eliottcassidy2000/numerology/blob/0dce18834f6878a01229c87b4f866c0fcb718733/atlases/first-25-farey-half-turn-repair-index.md) that each side's canonical exchange of primitive vectors is integral, with no sublattice repair. The determinant triples are **exactly the positive Markov triples**
\[
 a^2+b^2+c^2=3abc.
\]
Both directions hold; this is an additional geometric realization of the classical Markov equation (see [Farey Boat](https://arxiv.org/abs/1811.01229) for the Farey/Markov background), not a new solution of Markov uniqueness. It is different from [Hardy's Heron test](https://github.com/eliottcassidy2000/abstract-structures/blob/078b33e1862c40fccaf4f055cb854fefd151a270/abstract-concepts/hardy-farey-gaussian-length-triangle-gluing.md): our labels are determinants rather than squared norms.

## From three repaired chords to one cubic

A primitive chord with determinant divisible by \(p\) has proportional, nonzero endpoints modulo \(p\). If the canonical exchange is integral, the proportionality unit \(u\) satisfies \(u^2=-1\bmod p\), as follows by normalizing the first column to \((1,0)\). No odd prime can divide all three determinants: the two proportionality squares from consecutive sides multiply to 1, whereas the third requires \(-1\). If 2 divides all three, integrality gives valuation exactly 1 on each, since there is no square root of \(-1\bmod4\). In coordinates \((1,0),(u,a),(v,b)\) with \(u,v\) odd, \(a\equiv b\equiv2\bmod4\) instead implies \(ub-va\equiv0\bmod4\). Finally if any prime divides two side determinants it divides the third by proportionality. Therefore the labels of an all-reversible triangle are pairwise coprime.

Normalize the primitive columns to \((1,0),(u,a),(v,b)\), with \(a,b>0\) and \(ub-va=\pm c\). At primes of \(a\) or \(b\), the two half-turn conditions become \(a\mid b^2+c^2\) and \(b\mid a^2+c^2\). Over \(\mathbb Z/c\), the last two columns are related by multiplication by \(b/a\): the first two columns are a basis there, and their determinant is \(a\), a unit. Thus the third condition is \(c\mid a^2+b^2\). Conversely, given pairwise coprime \(a,b,c\) with all three divisibilities, choose integers \(u,v\) solving \(ub-va=c\). The columns are primitive by the congruences (or directly by coprimality with \(c\)), and the same computations verify all three integral exchanges. Hence the exact arithmetic criterion is pairwise coprimality and \(a^2+b^2+c^2=kabc\) for some positive integer \(k\).

## Why the integer is 3

Sort \(a\le b\le c\). The replacement \(c'=kab-c=(a^2+b^2)/c\) is a positive integer preserving the equation and coprimalities. If \(c'<c\), descent decreases the sum. At a terminal triple, \(b\le c\le c'\), so evaluation of the quadratic for the third coordinate at \(b\) gives \(a^2+2b^2-kab^2\ge0\), hence \(ka\le3\).

For \(ka\le2\), the equation already contradicts \(a^2+(b-c)^2>0\). Thus \(ka=3\) and the inequality forces \(a=b\). Pairwise coprimality yields \(a=b=1\) and \(k=3\), then the terminal third coordinate is 1. Conversely every positive solution at \(k=3\) descends to \((1,1,1)\) by the same argument without needing coprimality (the terminal bound already forces \(a=b=1\)), so its entries are pairwise coprime by reversing the mutations.

## The first 25 are visible in the picture

The only sorted triples with all determinant labels at most 25 are
\[
 (1,1,1),\quad(1,1,2),\quad(1,2,5),\quad(1,5,13).
\]
All four appear among the labelled boundary points: take \((\infty,0,1)\), \((\infty,0,2)\), \((\infty,0,-5/2)\), and \((0,-5/2,-1/3)\), respectively. The last uses the index-13 reversal that is not a Euclidean quarter-turn in the displayed primitive frame. In particular the three copies of 25 in Hadamard's gluing test can form ordinary primitive triangles, but **none** has all its exchanges integral. This is the concrete difference between gluing the chord labels and preserving all their marked symmetries.

### Exact small census


```js
const M=[];for(let a=1;a<=25;a++)for(let b=a;b<=25;b++)for(let c=b;c<=25;c++)
 if(a*a+b*b+c*c===3*a*b*c)M.push([a,b,c]);
const V=[[[1,0],[0,1],[1,1]],[[1,0],[0,1],[2,1]],[[1,0],[0,1],[-5,2]],[[0,1],[-5,2],[-1,3]]];
const n=([a,b],[c,d])=>Math.abs(a*d-b*c);
const W=V.map(([a,b,c])=>[n(a,b),n(a,c),n(b,c)].sort((x,y)=>x-y));
if(JSON.stringify(W)!==JSON.stringify(M)||JSON.stringify(M)!=="[[1,1,1],[1,1,2],[1,2,5],[1,5,13]]")throw Error("census");
for(const v of V)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
 const [a,b]=v[i],[c,d]=v[j],q=n(v[i],v[j]);
 if((a*a+c*c)%q||(a*b+c*d)%q||(b*b+d*d)%q)throw Error("exchange");
}
console.log("verified");
```
