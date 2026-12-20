# One exact Gilbreath screen detects primes outside the Pascal row

The [fixed-depth phase compiler](https://github.com/eliottcassidy2000/math/blob/1b7f00b8f7d571a0926a9bb4a0c2acc550e376cc/research/heraclitus-gilbreath-fixed-depth-phase-support-and-odd-hole.md) shows that interval-and-residue support needs all binomial divisors of an apex row. The [curried Pascal atlas](../abstract-concepts/curried-pascal-zero-defect-horizon.md) stores the linear response. An exact intermediate reading can require a new prime even when the entire cone stays in one sign chamber: the joint observation, not a nonlinear sign switch, creates the obstruction.

## One screen, two moving columns

Let D be the forward absolute-difference rule. At apex depth d, choose an exact screen on D^l g at column zero, with 2 <= l < d, and let only top columns 0 and 2 vary in common step M. Choose the background g_i=A*2^i with A arbitrarily large relative to the bounded variations. Every forward difference is then positive before taking the absolute value, so the screen has coefficients (-1)^l*(1,binom(l,2)), and the apex has coefficients (-1)^d*(1,binom(d,2)). The exact screen permits normalized displacement only along (-binom(l,2),1). This vector is primitive. The apex thus moves in steps of magnitude

    M*(binom(d,2)-binom(l,2)) = M*(d-l)*(d+l-1)/2.

For any finite range of integer multiples of this vector, choose the two top intervals to include exactly that range on the screened line, then increase A. This gives exact progressions of unbounded length. If a universal modulus M*L_d fails to include this new factor, a progression of that modulus wholly contained in the support has length at most one. A width-independent number of pieces cannot cover the support. At d=5, l=3 the primitive screen direction is (-3,1), the apex coefficient along it is ±7, but row five's coefficients are 1,5,10,10,5,1. More generally, every prime p strictly greater than d+1 and at most 2d−3 divides L_d: set l=p+1−d, so 2 <= l < d and (d−l)/2 is integral. In particular this is an infinite obstruction to any prime bank cut off at d+1.

In any fixed sign chamber with two moving inputs, if one exact screen has nonzero coefficient vector (a,b) and the apex has (c,d), the allowed line runs along (b,−a)/gcd(a,b). Its step in the apex is M*|bc−ad|/gcd(a,b). Interval constraints and the chamber inequalities cut an interval on that line; a zero determinant gives a singleton, assuming feasibility. Further congruence screens are excluded from this statement. This is a local computation, not a claim that one determinant controls all sign chambers.

## Consecutive-prime check

The seven consecutive primes 102673, 102677, 102679, 102701, 102761, 102763, 102769 have half-gaps (2,1,11,30,1,3). Let columns zero and two range over {2,4,6,8} and {11,13}, with all other entries fixed. Keeping the observed depth-three zero at column zero leaves only (2,11) and (8,13). Their fifth heights are 15 and 1; the parity hull incorrectly admits 3,5,7,9,11,13. The actual primes give 15. The alternative board, if anchored at the same first prime, gives 102689 = 29*3541 for the second entry; equivalently its first half-gap is ruled out by one exact mod-4 read of that gap. This exhibits a way for a prime-adjacency mark to separate an arithmetic alias. It does not assert a bound at the leading prime-2 wall or a universal small-screen certificate.

```js
const isPrime=n=>{if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true;};
const P=Array.from({length:97},(_,i)=>102673+i).filter(isPrime);
if(P.join()!=="102673,102677,102679,102701,102761,102763,102769")throw Error(P);
const accepted=[];
for(const x of [2,4,6,8])for(const y of [11,13]){
  let g=[x,1,y,30,1,3], mark;
  for(let t=1;g.length>1;t++){g=g.slice(1).map((v,i)=>Math.abs(v-g[i]));if(t===3)mark=g[0];}
  if(mark===0)accepted.push([x,y,g[0]]);
}
if(JSON.stringify(accepted)!=="[[2,11,15],[8,13,1]]" || 29*3541!==102689)throw Error(accepted);
```

## Parallel phase test for the aligned Witt tails

The [first correction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/94b6225d3ae88dafc90487b267576a1483038113/research/erdos-project11-witt-cross-copy-first-correction.md) and [finite aligned contrast](https://github.com/eliottcassidy2000/absolute-shtuka/blob/96dba020702cfefc1c3b37bf6673d6368833abd3/research/heraclitus-project11-witt-aligned-tail-cross-copy-isometry.md) give a scalar sequence D_r=delta+p^r(C+epsilon_r) with epsilon_r tending to zero p-adically and C nonzero. Then v_p(D_(r+h)-D_r)=r+v_p(C) for sufficiently large r, uniformly for all h>=1: p^h−1 is a unit and the error p^h epsilon_(r+h)−epsilon_r is uniformly smaller. The three-depth stencil (p,−(p+1),1) at offsets (0,1,2) kills both the limiting constant and the first correction. Its output divided by p^r tends to zero, making it a precise probe for a second correction. This uses the full scalar chart; it does not identify any restricted operator with this stencil or establish global descent.

## Three archive draws

- [Positive frieze coordinates and first-reset-2 Collatz](https://github.com/eliottcassidy2000/math/blob/4f7e00e2b6cd505798409b4ed69b1ea21a6aed44/05-knowledge/results/frieze_collatz_reset2_20261007.md): ear moves preserve the transfer matrix but not source guard or carry. Here the apex transfer likewise cannot replace the intermediate screen.
- [Chessboard line scans and the characteristic-sensitive central pair](https://github.com/eliottcassidy2000/math/blob/4f7e00e2b6cd505798409b4ed69b1ea21a6aed44/05-knowledge/results/chess_39_dihedral_knight_integer_20261207/README.md): deleting a reflected pair is safe only when its label spacing is nonzero in the field. The analog is reduction mod a prime of the two-row screen/apex matrix: a new zero determinant is precisely a collapsed direction.
- [Horned-sphere comparison with tournament cuts](https://github.com/eliottcassidy2000/math/blob/4f7e00e2b6cd505798409b4ed69b1ea21a6aed44/research/alexander-horned-sphere-tournament-cut-blind-loop.md): cut data can agree without recovering which loop fills. Here even a parity hull and its endpoints cannot recover which intermediate heights are attainable; both call for a named compatibility check rather than another marginal bound.
