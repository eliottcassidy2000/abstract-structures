# Oriented Pell–Collatz norm lifts at 19 and 151 have incompatible positive phases

The [factor-seven obstruction](https://github.com/eliottcassidy2000/math/blob/458aa6ecfa3f286da63706f118cd7ff1b81e02a2/research/erdos-pell-chord-collatz-seven-mark-orientation.md) uses one Pell coordinate and two oriented Eisenstein norm lifts. Continue with the same marked drops. Write (R_j,S_j) for the coordinates of (3+2√2)^j, let d=S_j², and put x=4d+σ, y=3d+σ on signed rail σ∈{+1,−1}. These are exact two-halving steps. Their Eisenstein norm is

    x²−xy+y² = Fσ(S_j),   Fσ(S)=13S⁴+7σS²+1.

At any split prime p≡1 mod 3, the two oriented norms are the two solutions of (y/x)²−y/x+1=0. On a zero of Fσ the x-coordinate is a unit modulo p: otherwise both coordinates would be zero, contrary to 4y−3x=σ. For p>3 the two roots of the slope polynomial lift separately, so a root of the norm modulo p^a carries the unique orientation already named modulo p.

## The two clocks

| p | unit period T mod p | positive rungs mod T | negative rungs mod T | slopes at the surviving marks |
| ---: | ---: | --- | --- | --- |
| 7 | 3 | none | none | none |
| 13 | 14 | none | none | none |
| 19 | 20 | 4, 6, 14, 16 | none | positive 8 |
| 151 | 75 | 33, 42 | 31, 44 | positive 33, negative 119 |
| 199 | 9 | none | none | none |

The 13 obstruction does not even need the Pell equation: the norm condition requires d≡−2σ mod 13, and neither 2 nor −2 is square. At 199 the obstruction is of a different kind. The torus point (70,34) has norm one mod 199 and its positive-rail norm mark vanishes, but the nine-element orbit of the named unit does not meet any marked point. Thus being soluble on the whole Pell conic is not equivalent to having a marked rung.

## Every successful class lifts uniquely at every level

For p=19 or 151, compute the T-th unit power modulo p². Its coordinates are (1,pb) with b=4 and 7 respectively. Binomial expansion shows that raising to p^(a−1) gives 1+p^a b√2 mod p^(a+1). In a mod-p^a rung class, the p candidate successors therefore replace S_j by

    S_j + t p^a b R_j  (mod p^(a+1)),   0≤t<p.

Every row of the table that survives has R_j≠0 mod p and Fσ'(S_j)≠0 mod p. Indeed R_j²=2d+1 is nonzero at d=5,125,21 in the indicated fields; S is a unit and 26d+7σ is nonzero, since a repeated quadratic root could occur only at a divisor of the discriminant −3. Therefore exactly one t works at each step, and the full unit period is T p^(a−1). For example, at p² the positive rungs for 19 are 76,114,266,304 mod 380. At 151² they are 5142,6183 and the negative rungs are 2669,8656 mod 11325.

## Simultaneous primes

The common low clock is mod 5: the 19 positive rungs lie in ±1, while the 151 positive rungs lie in ±2. Thus **neither signed drop has simultaneous oriented marks at both primes**, even though each prime works on the positive rail separately. The 151 negative rungs instead lie in ±1. If two different drops from the same rung are permitted (positive at 19, negative at 151), there are exactly four simultaneous classes, 44,106,194,256 mod 300. At powers 19^a and 151^b the gcd of their two periods remains 5, so exactly four simultaneous classes persist modulo 300·19^(a−1)·151^(b−1). At the second precision on both sides they are 99256,331094,529606,761444 mod 860700.

This is about matching a prescribed pair of arithmetic marks, not about the existence of Collatz descents or the universal tournament spectrum.

## Archive checks

- [March skew signs and imaginary-unit analogy](https://github.com/eliottcassidy2000/math/blob/e6fb1a7c6d812f98a7c6c53b0c1c56f71e8987d9/04-computation/imaginary_units_s126.py): replace a figurative orientation sign by the actual slope branch y/x. At 151 the two selected branches (33 and 119) add to 1, as the slope roots must.
- [June Joukowski cyclotomic clock](https://github.com/eliottcassidy2000/math/blob/77e7be0c1ffc57a6be10151399d67260ed19af1a/07-reflections/the-cyclotomic-ideal-joukowski-de-moivre-and-rational-approximation-of-the-dip-kps.md): its trace identifies inverse phases. Here j and −j likewise have the same squared S, which explains the paired surviving phases within each sign. The trace alone cannot align two periods.
- [December Mondrian abstract seam graph](https://github.com/eliottcassidy2000/math/blob/c3711e6938888556573c488a020a10d06cb55590/research/mondrian-unembedded-seam-graph-polynomial-decision.md): dropping an embedding is justified there by an exact existence test. Here dropping the named unit orbit is not justified: 199 is a concrete conic point that cannot be reached on the prescribed rung.

## Replay

```js
function check(p,k) {
  const P=BigInt(p)**BigInt(k);
  let x=1n,s=0n,j=0,plus=[],minus=[];
  do {
    const d=s*s%P;
    if((13n*d*d+7n*d+1n)%P===0n)plus.push(j);
    if((13n*d*d-7n*d+1n)%P===0n)minus.push(j);
    [x,s]=[(3n*x+4n*s)%P,(2n*x+3n*s)%P];
    j++;
  } while(x!==1n||s!==0n);
  return [j,plus,minus];
}
const data = [[7,1],[13,1],[19,1],[19,2],[151,1],[151,2],[199,1]].map(([p,k])=>check(p,k));
const expected = [[3,[],[]],[14,[],[]],[20,[4,6,14,16],[]],[380,[76,114,266,304],[]],[75,[33,42],[31,44]],[11325,[5142,6183],[2669,8656]],[9,[],[]]];
if(JSON.stringify(data)!==JSON.stringify(expected))throw Error(JSON.stringify(data));
for(const [i,j,mod,crt] of [[2,4,300,"44,106,194,256"],[3,5,860700,"99256,331094,529606,761444"]]) {
  const hits=[];
  for(let n=0;n<mod;n++) if(data[i][1].includes(n%data[i][0])&&data[j][2].includes(n%data[j][0]))hits.push(n);
  if(hits.join()!==crt)throw Error(hits);
}
```
