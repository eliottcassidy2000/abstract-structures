# At one prime, simultaneous Pell square tests need root separation

The [singular Pell-row test](https://github.com/eliottcassidy2000/math/blob/4d2a6cab05fa1e87b813a187758c3831e00c9f82/research/collatz-pell-singular-padic-coset-and-finite-joint-cutoff.md) makes the coordinate on a fixed exponent class fill one p-adic ball. Extra digits at *different* primes can then be joined by CRT. When several rows share the *same* prime and exponent, they do not get independent choices inside that ball. Here is a finite, joint criterion, including singular centers and square zero.

## Make the shared variable affine

At an odd prime p, suppose the common reachable coordinate is z in z₀+p^s Z_p and each row asks whether B_i+A_i z² is square. For the norm −5 Pell chart all rows in u² and v² can first be expressed in the same coordinate, using u²−6v²=−5 at p≥7.

- If v_p(z₀)<s, the squared image is the full affine ball z₀²+p^(s+v_p(z₀)) Z_p by the unit square-root test after dividing by p^(2v_p(z₀)). Parametrize it by one y in Z_p. The rows become affine forms in y.
- If z₀+p^s Z_p is centered at zero, write z²=p^(2s)y. Include **the additional row y** among the requested squares. Now y ranges over all Z_p and every row is affine in y. Omitting the added row would replace the squared image by an unjustified whole ball.

Write the resulting forms as f_i(y)=a_i y+b_i, with integral p-adic coefficients. Test constant rows outright, and remove those that pass. For nonconstant rows r_i=−b_i/a_i is the root in Q_p. Group equal roots. Put

    M = 1 + max(0, v_p(r_i−r_j) for distinct roots in Z_p).

An empty list contributes zero. There is a solution over Z_p **iff** there is a common y modulo p^(M+max_i v_p(a_i)) at which every nonconstant row is a square modulo that power. More economically, each row can use its own modulus p^(M+v_p(a_i)). This form of the cutoff is for the transformed affine coordinate; if testing an untransformed z clock, account for its normalization before comparing precisions.

## Why the cutoff is exact

Consider a residue ball y≡a mod p^M. It contains at most one distinct integral root. For any root outside the ball, v_p(y−r_i)<M, even if the root is not integral. Its valuation and leading unit are constant on the ball, and the proposed row precision is at least one digit beyond the valuation of a_i(y−r_i). At odd p these determine whether the value is square. Thus if a test point passes, all rows with roots outside the ball pass everywhere in that ball. If the ball contains a root, choose that root as y: all its rows become zero and the other tests still pass. If the ball contains no root, any member is a witness. Necessity follows by reduction.

There is also a version with **nonzero** squares. A constant-zero row then fails. In a ball containing a root r, the root's rows can be made simultaneously nonzero squares iff their slopes have the same square class, because they all have the common nonzero factor y−r. If slopes agree in square class, choose y−r anywhere sufficiently deep with the required valuation parity and leading unit. The other rows keep their already-tested square classes. For this version, modular zero must not be accepted automatically without the slope test.

One need not enumerate p^M balls. Walk the residue tree only along the paths of the integral roots, testing other children immediately as root-free balls. Stop descending a ball once it contains one distinct root, using the test just proved. With m distinct roots this uses O(p m M) balls. The new data are root distances, or valuations of the corresponding 2-by-2 affine coefficient minors after subtracting slope valuations.

## Sharp obstruction to using only the separate cutoffs

Fix p≡3 mod 4, for example p=7, on the centered input domain z in Z_p. Test

    z²−1    and    1+p^k−z².

Each row separately has exact zeros, at z=1 and at a square root of 1+p^k. The individual normalized constant valuations are zero and the row-by-row tests pass mod p. The two equations pass *together* modulo p^k by taking z=1. But for odd k they cannot pass together modulo p^(k+1): adding their requested squares would give p^k modulo p^(k+1). A sum of two p-adic squares has even valuation when −1 is nonsquare (take the smaller valuation; even in a tie the leading units cannot cancel). For even k a joint solution exists, even with both squares nonzero: choose z²=1+p^(k+2), giving p^(k+2) and p^k(1−p²). Thus the root separation k is essential: the necessary extra digit can be arbitrarily late even though each single row is easy. The two integral affine roots in y=z² are 1 and 1+p^k, and this is exactly the cutoff k+1 above.

```js
for(const p of [3,7,11]) for(let k=1;k<=3;k++){
 const eps=p**k;
 for(const m of [eps,eps*p]){
  const sq=new Uint8Array(m);
  for(let z=0;z<m;z++)sq[(z*z)%m]=1;
  let pass=false;
  for(let z=0;z<m&&!pass;z++){
   const a=((z*z%m)+m-1)%m, b=(1+eps+m-(z*z%m))%m;
   pass=Boolean(sq[a]&&sq[b]);
  }
  if(pass!==(m===eps||k%2===0))throw Error([p,k,m,pass]);
 }
}
```

This complements the [width-86 mod-order joint peeling](https://github.com/eliottcassidy2000/math/blob/fb8a2ba99928a18dbb35088f6b952b55e52c1880/research/collatz-pell-square-clock-global-crt-row-peeling.md). The finite CRT step across distinct primes is unchanged once *all rows at each prime* have a common witness. No new width-86 tape, compatible exponent phase, or pair of integral square joins is asserted.
