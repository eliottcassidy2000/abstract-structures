# Quotient the Pell square test before applying the curve bound

The [large-coset skip rule](https://github.com/eliottcassidy2000/math/blob/211c81fa2ca122b1346528731aeba52c2300af7e/research/ramanujan-collatz-pell-torus-large-coset-no-veto.md) for the linked width-86 Collatz Pell screen pulls back a function on the norm-one torus with four zeros. The tested quantity only sees the square of the torus coordinate. On **odd-order** permitted subgroups, squaring is bijective, and working on that quotient reduces the genus from 2d−1 to d−1. In the same conservative bank through 30,000 this certifies **2,686 of 3,242** prime rows for nondegenerate tapes, versus 2,373 previously. It still keeps 8191, 17443 and the two large-factor Jacobi vetoes.

## Exact local rule

Keep the notation N=p−(6|p), H the allowed subgroup of order h=N/d, and η the fixed representative in the norm−5 torsor. Let D=d gcd(2,h), the index of H² in the norm-one torus. For z∈H, set t=z². In a torus coordinate over the quadratic algebra,

    αv(z)²+β = (αη²/24)t + (α bar(η)²/24)/t + β + 5α/12.

The right side descends over F_p: conjugation interchanges its two terms and sends the split torus coordinate to its inverse in the nonsplit case. The numerator in t has two distinct nonzero roots when αβ(6β+5α)≠0. Indeed the product of the outer coefficients is 25α²/576, and the discriminant is β(β+5α/6). At 0 and infinity the poles are simple. Pull back by t=w^D. There are 2D simple zeros, and the two poles have order D. The double cover is geometrically connected and has genus g=D−1 for even D and g=D for odd D. Hasse–Weil and the missing boundary give the sufficient rule

    N > 2D + 2g√p + b ,
    b = 2 if the torus is split and D is even, else 0.

In the split case each even pole contributes at most one unit in absolute value to the character-sum boundary correction; an odd pole has one rational ramification point and contributes zero. In the nonsplit case no boundary point is rational. Subtract at most 2D rational zeros before converting the character sum to a count of nonzero squares. Divide by D for the fibers of the power map. Any square on H² gives a square on H because H→H² is onto. If h is odd, D=d is even since N is even, giving the advertised genus drop. If h is even, D=2d and the genus is still 2d−1; there is no comparable drop.

## Bank replay and scope

Append to the linked exact `clock` replay, keeping its conservative modulus support:
```js
const rows = clock(30000);
const good = ([p,N,o,gg,d]) => {
 const h=N/d, D=d*(h%2===0?2:1), g=D%2?D:D-1;
 const b=N===p-1 && D%2===0?2:0;
 const L=BigInt(N-2*D-b);
 return L>0n && L*L>BigInt(2*g)**2n*BigInt(p);
};
if(rows.length!==3242 || rows.filter(good).length!==2686 ||
 rows.some(x=>x.at(-1)&&!good(x)) ||
 [8191,17443].some(p=>good(rows.find(x=>x[0]===p)))) throw Error("bank");
```
Direct enumeration of every nondegenerate coefficient pair and every coset at p=13,23,37,47,101 finds minimum viable distinct v² values 1,1,3,4,3 respectively. These illustrate the newly certified cases independently of the curve proof.

This rule starts **after** CRT compatibility with the old square constraints is checked. It says one given compatible class cannot be vetoed by the individual nondegenerate p-row. It does not license forgetting any further phase restriction that must be combined with another third-square row: a row's witness may lie in a subclass ruled out by another row. Recompute the coset for the smaller class when testing genuinely joint conditions. Degenerate and higher-valuation tests are not skipped. This is not a new exclusion, not an integer triple-square witness, and not a proof of Collatz.

## Archive links

- [Square-sum triangle height series](https://github.com/eliottcassidy2000/math/blob/899e17e9d34d652d6cd4f0cf8c1e0130806c6066/05-knowledge/results/ap_square_odd_zeta_20261019.md): forgetting the Gaussian angle is harmless for the unmarked height sum, but not for positivity. Here forgetting z's sign is harmless for αv²+β, but not for phase constraints.
- [Dyadic Smith audit](https://github.com/eliottcassidy2000/math/blob/ae647263ffc58b904af65fa34ab36c9bac7dd6eb/04-computation/second_20260906_smith.py): checking the dyadic information separately prevents a uniform rank summary from hiding it. Here exactly the 2-torsion of the permitted subgroup decides whether the square quotient lowers the genus.
- [Odd holes in the even-graph metagraph](https://github.com/eliottcassidy2000/math/blob/a0817df94b94e8fe207ee832644de8db8602da8f/05-knowledge/hypotheses/HYP-2878-apex7-odd-cycle-E7-holes-unify-forbidden-7-and-LRC.md): the checked five- and seven-cycle census distinguishes actual cycle types from the thematic apex-7 analogy. Here the sharper count likewise depends on actual subgroup order, not merely the modulus or an analogy between even- and odd-length cycles.
