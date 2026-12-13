# Four zero tiles, one positional address, and the carry in Gilbreath

Start atlas-first: the March [simplex–staircase–polygon dictionary](https://github.com/eliottcassidy2000/math/blob/82263c886687ec7c3a214cded6fe4ee751b2f9f9/07-reflections/the-polygon-simplex-staircase-trinity.md) identified three ways of reading a marked tournament; June's [parity ladder](https://github.com/eliottcassidy2000/math/blob/3662704a9a9e709c0a893df0224b5eabf385f05b/05-knowledge/hypotheses/HYP-2091-tournament-simplex-polygon-nplus2-ladder.md) shows the polygon boundary loses the antipodal labels in even size. December’s [stacked simplex axes](https://github.com/eliottcassidy2000/math/commit/f2646e7db783955d296fa8db68897b85b2241302), [prime-power carry gates](https://github.com/eliottcassidy2000/math/commit/da474ce40548eb936f38ff67cec2cebb1efadafe), [curried addresses](https://github.com/eliottcassidy2000/math/commit/d408626a2b82bcbc88417ffcd69de983d70109ab), and [marked sphere](https://github.com/eliottcassidy2000/math/commit/8b64c968f423a3b237d78dce1e41edd9beb2ae1f) distinguish numerical value from the state needed for the next move. This is the distinction used below.

## 1. The literal tile and its Pythagorean address

On the square lattice set x=i+j−1, y=(i−j)/2. The cells (0,0),(1,0),(0,1),(1,1) have (x,y)=(−1,0),(0,1/2),(0,−1/2),(1,0), exactly the four marked zeros. The cell value is

    xy = binom(i,2) − binom(j,2).

Fix i or j at 0 or 1. The four outward rays carry two positive and two negative copies of the triangular numbers (take absolute values for the unsigned diagram). The coordinates themselves change by 1 and 1/2 at each axis-aligned step. Write z=2y: the lattice is precisely the pairs (x,z) of opposite parity, and (i,j)=((x+z+1)/2,(x−z+1)/2).

With x>z>0 and gcd(x,z)=1 the cell N=xz/2 produces the primitive triple

    (x²−z², 4N, x²+z²).

Every primitive triple with the even leg marked arises exactly this way. The Cayley coordinate (x+iz)/(x−iz)=(x²−z²+i4N)/(x²+z²) is its rational point on the unit circle inside the Riemann sphere. In r=z/x, the three Berggren branches are 1/(2−r), 1/(2+r), r/(1+2r): their ranges separate at 1/3 and 1/2, the latter is the root. This is an explicit three-instruction arithmetic register. The first value collision, N=3, has addresses (6,1) and (3,2), triples (35,12,37) and (5,12,13), and the first child sends the value to 33 and 6 respectively. Keeping the tile alone does not specify its next child. In fact the three child values are x²−N, x²+N, and N+z²: retaining any named child together with the parent recovers the address. The count in a positive primitive N-fibre is 2^(ω(2N)−1) by assigning whole prime powers of 2N to the two coprime coordinates and sorting them.

## 2. The single seed and the two figurate axes

Let S be inclusive prefix summation on nonnegative integers with zero left boundary, and δ be the single unit at index zero. Then S^(d+1)δ(n)=binom(n+d,d) for n≥0, and in the shifted indexing n≥1 the k-chamber count is

    S_d(n)+(k−1)S_d(n−1),  S_d(n)=binom(n+d−1,d).

It comes from masses 1 and k−1 at adjacent seed sites, or from the barycentric count in k simplices stacked along facets. Holding k=1 varies the dimension; holding d=2 varies the polygon (k+2 sides). Their intersection (d,k)=(2,1) is triangular. A zero at the boundary of an all-one column supplies the unit impulse upon taking the first difference; an inserted isolated zero in a bilateral all-one tape is instead a *defect* with two adjacent boundary changes. These are not interchangeable seed conventions. In the bilateral integer chart, B_d(i)=|binom(i,d)| satisfies |B_d(i+1)−B_d(i)|=B_(d−1)(i) for d≥1; adjacent un-absolute binomials of fixed rank are of the same sign or one is zero, so signed Pascal differencing gives the formula. The triangular rays therefore reach constants and then zeros by absolute differencing.

## 3. The exact missing carry in Gilbreath

For nonnegative integers a,b and a modulus 2^k, the residue of |a−b| is determined by the two residues **and one comparison bit**, and that bit is indispensable exactly when a and b differ modulo 2^(k−1) (among unrestricted lifts of the two residues). Indeed the only two possible outputs are ±(a−b) modulo 2^k, realized by choosing either entry larger while keeping both residues. They agree iff 2(a−b)=0 modulo 2^k. Parity is the unique nontrivial integer modulus that needs no comparison mark for all pairs: compare (0,1) with (m,1) for m>2. The binary quotient alone forgets the fold.

Let E be the spatial shift and L=1+E. For a Gilbreath tape a_t,

    a_(t+1) = L a_t − 2 min(a_t,E a_t)
    a_t = L^t a_0 − 2 Σ_(s<t) L^(t−1−s) min(a_s,E a_s).

This exact Pascal-with-source identity records precisely where the signed lift stopped being free: every local minimum injects a source at one lower bit of precision, weighted later by the corresponding binomial coefficients. In the figurate register U(a)=(1+z)^a over F₂[[z]], the same transfer is U(|a−b|)=U(a)U(b)/U(min(a,b))(z²), with the argument z² applying to the denominator only. The coefficient of z^d is the rank-d simplex readout. At a fixed cap M there is also a backward currying: K_b(i,j)=[|i−j|=b] on 0,…,M. A prescribed difference row b_1,…,b_h has precisely 1ᵀ K_(b_1)…K_(b_h) 1 predecessors. K_0 is the identity; K_2 splits into the integer and half-integer paths under i↦i/2, while K_1 swaps the parity shores. The factors do not commute. One-row feasibility does not ensure feasibility of a whole prime cone.

On a constant-2 tape with a single zero at position j, rescale by 2 and, after the first step kills the constant background, apply Rule90 in its tilted chart. At (t,i), t≥1, the value is 2 times binom(t,j−i) modulo 2. A row has 2^popcount(t) active sites, so the dyadic defect triangle has 3^m sites through time 2^m−1 (counting the one marked defect at time zero). The three states per aligned bit are (0,0),(1,0),(1,1) for (time, displacement). This is an exact appearance of three, not a proof all prime cones become such cones.

Rule30 adds a different source: on bits its update is L₉₀ u + u_i(1+u_(i+1)), where L₉₀ uses the left and right neighbors. On the all-ones background, use defect bits a,b,c; the first update is a+bc. A lone defect propagates by the left register initially; adjacent center and right defects interact. Both Rule30 and Rule90 are left-permutive. Given the input on the right half-line, the t outputs just to the right of a cut at depth t recover exactly the t unseen predecessor bits: the leftmost bit of each light cone enters bijectively, so invert from right to left. This is a sharp t-bit cut budget, not a claim of universal Turing simulation. The [prior Pascal forcing calculation](https://github.com/eliottcassidy2000/math/commit/eccfab59678148c04230c24426845b93f5b2506e) similarly distinguishes programmable traffic from the actual primes.

## 4. One prime-side exclusion, and a limitation

Chase–Hunter–Tao's [Theorem 1.6 and deterministic proof](https://arxiv.org/html/2607.08712v1#S5) say that under an initial cap, a failure needs either a long zero block or a long shallow two-valued block at one of the stated scales. Their multiscale argument finds a large triangle, finds a two-valued subtriangle by bounded-height propagation, and extends its top edge. The almost-sure theorem concerns independent geometric gaps, not the prime sequence. Under their normalization a=(p_next−p)/2−1, the actual prime conjecture becomes the normalized left edge lying in {0,1}. The cap and the two block exclusions have not been established for all prime cones.

**A real-prime exclusion at depth zero.** Consecutive normalized prime gaps in {0,d} give actual steps 2 and 2(d+1). Above 3, if d≡0 mod 3 these have the same nonzero residue and only one gap fits. If d≡1 they force alternating steps, splitting the primes into two progressions of stride 2(d+2). If d≡2 the 2-step can occur at most once, leaving two progression runs of stride 2(d+1). The least odd prime q not dividing the relevant stride bounds each run, on primes above q, by q−1 terms. The primes up to q cost at most q additional terms, and primorial growth gives q=O(log(d+2)). So such a top-row block has length O(log(d+2)). A depth-one {0,d} block implies all parent gaps have one residue mod d; when the parent cap is below 2d, there are at most two lifts a,a+d. The same mod-three argument bounds this block logarithmically unless both a+1 and a+d+1 are 0 mod 3. The exceptional branch is not excluded here. At depth one a zero block forces an arithmetic progression of primes; at depth two a zero block with a constant positive first-difference parent d>half the initial cap forces alternating top gaps and hence two progressions of primes. These special cases do not dispose of general shallow bands or deep zero blocks.

**Why the finite wheel alone cannot finish.** Fix any finite wheel with even product W, take integers starting at a positive address coprime to W, and use consecutive steps 2W except for a single 4W step at position j. All the positions are coprime to W and the gaps are bounded independently of j. Normalized gaps are W−1 with one defect of size W. Their absolute differences yield W times the Boolean Pascal defect cone, so the first positive-depth bad left-edge value occurs at depth j if j≥1. These are wheel-admissible integer tapes, not primes, and they need not list consecutive wheel survivors. A proof must use information beyond those fixed residue vetoes and a gap bound.

An optional continuous analogy is exact but not arithmetic: for iid exponential inputs of length n=t+1, t≥1, subtract the minimum without changing the apex. The minimizing slot is uniform, and the remaining residuals are independent exponentials by memorylessness. Dividing by their sum gives a uniform point on the corresponding simplex facet, independently of the Gamma(n−1,1) scale. Thus the paper’s mean apex is (n−1) times the average of the facet means. A single zero is a natural normalization of the continuous model, not a replacement for prime correlations.

## 5. What the finite wheel can certify

For a depth-one {0,d} block attaining d with top cap M<2d, the exceptional branch has normalized parent alphabet {a,a+d} with a≡2 and d≡0 mod 3. Both prime steps are multiples of 6. Divide positions by 6 in an odd wheel omitting 3 and take the directed graph of allowable residues with steps (a+1)/3 and (a+d+1)/3. Acyclicity bounds the longest path. The number of edges of that path bounds the number of parent gaps, so subtract one for the child width. Exact checks for M=8,16,32,64,128 give maximum child widths **25,48,48,272,551** over respectively **1,3,15,55,231** exceptional types. The wheel uses 5,7,11 up to cap 32, adds 13 for cap 64, and adds 17 for cap 128. These are wheel upper bounds above the largest wheel prime, not claimed prime occurrences.

```js
function audit(M,primes){
const W=primes.reduce((x,y)=>x*y,1), good=new Uint8Array(W), U=[];
for(let r=0;r<W;r++)if(primes.every(p=>r%p)){good[r]=1;U.push(r);}
let cnt=0,best=0,where=[];
for(let d=(M>>1)+1;d<=M;d++)if(d%3===0)for(let a=2;a<d&&a+d<=M;a+=3){
 ++cnt;const steps=[(a+1)/3,(a+d+1)/3],deg=new Uint8Array(W),len=new Uint16Array(W),q=new Int32Array(U.length);
 let tail=0,head=0,local=0;
 for(const r of U){for(const s of steps)deg[r]+=good[(r+W-s)%W];if(!deg[r])q[tail++]=r;}
 while(head<tail){const r=q[head++];local=Math.max(local,len[r]);for(const s of steps){const v=(r+s)%W;if(!good[v])continue;len[v]=Math.max(len[v],len[r]+1);if(!--deg[v])q[tail++]=v;}}
 if(tail!==U.length)throw Error([M,a,d,"cycle"]);
 if(local>best){best=local;where=[a,d];}
}
return [cnt,best,best-1,where];
}
for(const [m,p,n,b] of [[8,[5,7,11],1,25],[16,[5,7,11],3,48],[32,[5,7,11],15,48],[64,[5,7,11,13],55,272],[128,[5,7,11,13,17],231,551]]) {
 const q=audit(m,p); if(q[0]!==n||q[2]!==b) throw Error("wheel audit");
}
```

**The converse limits.** In the artificial fixed-wheel example, let each actual jump be either 2W or 4W, freely. The normalized tape is W−1+W e_j with e_j binary. At positive depth t, its left-edge value is W times the parity of Σ_{j≤t} binom(t,j)e_j. The coefficient of e_t is one, so *any* binary schedule of zeros and W is realized recursively at bounded gap size. These are not consecutive primes or necessarily consecutive wheel survivors. In the other direction, [Shiu's theorem](https://doi.org/10.1112/S0024610799007863) proves arbitrarily long strings of actual consecutive primes in any reduced class modulo 2d. Their normalized gaps are all −1 mod d, so every positive-depth descendant inside such a string is divisible by d. Arbitrarily long modular-zero strips really occur; Shiu does not control the exact heights, depth range or location relative to a prime apex.

**Exact real currying:** append a variable x to a fixed prefix. Its apex response is the ordered fold T_{b_last}∘…∘T_{b_0}(x), with T_b(x)=|x−b|, where b_j is the old rightmost entry at depth j. Each marked branch is affine of slope ±1 and extends to a Möbius map on the Riemann sphere; branch selection uses the real order, and the whole fold is not holomorphic. Related concurrent results: [four-cell scan commutator](https://github.com/eliottcassidy2000/abstract-structures/commit/d8c290f98c47bffd84e06b1daae6dbb08d4ec628), [shared signs across odd clocks](https://github.com/eliottcassidy2000/math/commit/1607276d7bd3d5a938d8f38fa3252a8bee9c06e5), [binary memory](https://github.com/eliottcassidy2000/math/commit/fc9d398fc3355d1f7844c5ad36219fa55f32d602), and [gap≤8 exact four-cut entrance](https://github.com/eliottcassidy2000/math/commit/0e1f0539b07acc552c0b5707ba146a677ccb0ee5).
