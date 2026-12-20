# The sharp universal tradeoff between staircase slope and layers

[The geometric-bin construction](https://github.com/eliottcassidy2000/math/blob/bec60aa1d0250f10f9bef8aef3ba679c3bcd67ed/research/shannon-gilbreath-two-layer-exact-area-three-five-frontier.md) gives an upper bound on multiplicity when a pointwise orange roof is relaxed. Its bound is sharp, even for a single ordered staircase of requests. This is a universal statement about interval requests, not a claim that the worst requests occur in the difference array of the primes.

Let c>s>0. Every requested cell (x,t) has positive integer x and x>=ct. Cover it by full dependency cones whose every cell satisfies the strict roof x>st. Put alpha=1+1/c, beta=1+1/s and rho=beta/alpha. A universal guarantee of at most k layers is possible exactly when alpha<=rho^(k-1), equivalently alpha^k<=beta^(k-1). The least universal k is ceil(log(beta)/log(rho)).

**Upper bound (the linked bin construction).** The inclusive base of any request is [x,x+t] and ends at or before alpha*x. Group those bases by left-end bins [rho^i,rho^(i+1)). The hull of a bin begins at a>=rho^i and ends at b<alpha*rho^(i+1)=beta*rho^i<=beta*a, as required. Since alpha<=rho^(k-1), a bin hull ends strictly before any hull k bins ahead. Thus no top site meets k+1 cones; deeper cells are contained only if their inputs are. Equality in the criterion is allowed.

**Matching lower bound.** Take the request [x,floor(alpha*x)] for every positive integer x, which obeys the strong pointwise roof. Suppose a finite-cone cover of multiplicity at most k exists. Remove contained tiles and give each request to the first tile that covers it in left-end order; the assignments are monotone because both endpoints of the tiles and requests increase. This operation works on the infinite list: the weak roof bounds every tile's right endpoint in terms of its left endpoint, so all tiles relevant to a bounded initial portion form a finite set; a cover by finite tiles has no final tile. Shrink the groups to their hulls and index their starts a_1<a_2<... and ends b_i. Group i ends with request a_(i+1)-1, so
```
alpha*a_(i+1)-(alpha+1) <= b_i < beta*a_i.
```
In particular a_(i+1)<=rho*a_i+O(1), uniformly. Since the hulls' endpoints are increasing, k+1 consecutive hulls overlap if b_i>=a_(i+k). The assumed multiplicity forces
```
alpha*a_(i+1)-O(1) <= b_i < a_(i+k)
                    <= rho^(k-1)*a_(i+1)+O(1).
```
Let their starts tend to infinity. This proves alpha<=rho^(k-1). By local finiteness, if every finite prefix admitted such a cover a diagonal subsequence of the binary cone choices would give an infinite cover preserving both coverage and multiplicity. Thus subcritical slopes also admit finite counterexamples.

**Unit outer slope.** Taking s=1 and k=2 gives the sharp inner slope c>=1+sqrt(2). Triple slope therefore works, but a double slope cannot guarantee two layers. A ten-request counterexample at c=2 is [x,floor(3x/2)] for x=10,...,19. The two-layer consecutive-group test in the linked source rejects it: for a middle group i..j the start of the next group must exceed the previous group's last right endpoint. For this list the Boolean prefix table including the empty prefix is reproduced by:
```js
const x=Array.from({length:10},(_,i)=>10+i);
const r=x.map(a=>Math.floor(3*a/2)), F=[true];
for (let j=0;j<x.length;j++)
  F[j+1]=x.slice(0,j+1).some((a,i)=>F[i] && r[j]<2*a &&
    (i===0 || j+1===x.length || x[j+1]>r[i-1]));
if (F.at(-1)) throw Error("unexpected two-layer cover");
```

## Archive bridges
- [Sylvester remainder register](https://github.com/eliottcassidy2000/math/blob/b1beaba755dbad891e2ad28e1a9e372257635a0e/07-reflections/sylvester-mersenne-lossless.md): a running remainder carries exactly the information needed after a partial sum. The analogous state here is the next group start, which is constrained by the previous end and the outer roof.
- [Tournament transfer by reversal](https://github.com/eliottcassidy2000/math/blob/8ed2516c0ec6b55ed4c9adbc94c7a218b90c21c3/01-canon/theorems/THM-052-circulant-scalar-transfer.md): oppositely signed path positions cancel only with the right index pairing; here, to detect k+1 overlapping tiles, keep the exact lag-k endpoint test instead of total covered area.
- [Rooted tree label-range proposal](https://github.com/eliottcassidy2000/math/blob/6b684d9b9453dab2e8b781d91f1eef0e2ff46e79/01-canon/theorems/THM-2765-rooted-nullstellensatz-linear-range-distinct-edge-labeling.md) (unproved as archived): separating a relaxed label budget from exact gracefulness is the same proof discipline as separating an optimal cover budget from the arithmetic leading-wall assertion.

The geometry converts a sufficiently strong pointwise wedge to a sparse certificate. It gives neither that wedge nor the stronger control on prime gaps needed for a first-crossing proof.
