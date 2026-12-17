# A registered dyadic runner lift: Kleene's fixed point versus a tensor certificate

The [physical quarter-band rule](https://github.com/eliottcassidy2000/math/blob/8c9ec13e210c02907e91684affc4d897dd8b6f41/research/lonely-runner-dyadic-actual-phase-two-guard-simultaneous-drop.md) says that a valuation-two guard 4u is safe on all shifts of r/N²+k/N exactly when ru modulo N is in its closed middle half. The [three-way count and Fourier rigidity](https://github.com/eliottcassidy2000/math/blob/4f237296aa8d0095a8079ce5e65b8394fca321ce/research/lonely-runner-dyadic-quarter-band-rigidity.md) treat one modulus. Here the question is different: which named masks can actually lift from modulus N to 2N with one consistent lift of each phase and each guard? This is the [marked integral-lattice](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/README.md) question of whether the independent local registrations agree along the named seam.

## One-bit lift law

Let N≥16 be a power of two. Fix distinct named odd representatives r and u in [0,N). Choose one lift r+b_r N for each named phase and one lift u+c_u N for each named guard odd part; b_r,c_u are bits. For child modulus 2N, the guard remains of valuation two. Put H(r,u)=1 if ru modulo 2N is in its middle half, and H=0 otherwise. The child safe mask equals
```
H(r,u) XOR b_r XOR c_u.
```
Indeed (r+b_r N)(u+c_u N) = ru+N(b_r+c_u) mod 2N since r,u are odd and N even. Shifting an odd residue by N interchanges the middle and outer halves; there are no boundary ties. Equivalently H is the XOR of the low bit of floor(ru/N) and the half-bit of ru modulo N.

A proposed partial child mask T lifts if and only if the signed bipartite graph of observed pairs with edge bits T XOR H has zero XOR around every cycle. To see sufficiency, assign vertex bits along a spanning forest; each omitted cycle edge then checks consistency. In a full rectangle the 2×2 subrectangles generate all checks (fix one row and one column); the number of independent checks is (R−1)(U−1). A consistent graph with g components has exactly 2^g assignments of the named phase/guard lifts, counting isolated vertices.

Equivalently put S(r,u)=(-1)^(T XOR H): a complete mask lifts precisely when this signed coefficient matrix is an outer product of two sign vectors. If it fails, some 2×2 minor is ±2. All these minors vanish modulo two, yet the failed one survives modulo four and modulo every odd prime. Thus checking the mod-two reduction of the **signed matrix** cannot distinguish vanishing from nonzero 2×2 minors. This is not a statement that we lose the original unsigned bits.

**Physical check.** Take N=16 and r,u∈{1,3}. H is [[0,0],[0,1]] because the child modulus is 32 and the four products are 1,3,3,9. An all-safe mask then fails the rectangle test. Each of its phase rows can be made all-safe separately, but the same named lifts of guards 4 and 12 cannot clear both chosen lifts of phases 1 and 3. Exactly one entry change can repair this example. Direct replay of the lift law covered 87,296 choices of N=16,32,64,128,256, odd representatives and lift bits:
```js
let n=0;
for(let N=16;N<=256;N*=2)for(let r=1;r<N;r+=2)for(let u=1;u<N;u+=2)
for(let b=0;b<2;b++)for(let c=0;c<2;c++){
 const m=2*N,w=((r+b*N)*(u+c*N))%m;
 const k=(Math.floor(2*r*u/N)+2*b+2*c)%4;
 if((4*w>=m&&4*w<=3*m)!==(k===1||k===2))throw Error('lift');
 n++;
}
if(n!==87296)throw Error(n);
```

## What the two frameworks contribute

[Kleene's recursion theorem, Miller §13](https://people.math.wisc.edu/~awmille1/old/m773-07/cmpthy.pdf#page=31) gives a program whose behavior agrees with its computable transformation, not a fixed mask, termination, or a runner theorem. A certificate checker that reads its own index is possible, but unnecessary here: recursive checking can remove one unassigned graph vertex at a time, and each cycle condition must be proved from the actual multiplication table. Passing checks independently at different denominators is not a proof of a registered infinite tower.

The [arithmetic tensor geometry manuscript](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Arithmetic-tensor-geometry-December-11-2026/build/main.tex) distinguishes shared indices from independent local wire maps and Euclidean from dyadic accuracy. Here the exact finite analogue is the retained common phase/guard index and a ±2 sign minor blind mod 2. No asymptotic perimeter estimate, adelic comparison, or absolute shtuka is invoked.

Three archive cross-checks: [recursive fourth face](https://github.com/eliottcassidy2000/math/blob/1fb5f5d00a363ecf1fbc6ddbce8bf7d6173aceac/07-reflections/recursive-fourth-face-coloring-s672.md) separates state from transition (carry vs lift law); [quartic boundary jets](https://github.com/eliottcassidy2000/math/blob/1fb5f5d00a363ecf1fbc6ddbce8bf7d6173aceac/research/erdos_schanuel_method_transfer_quartic_collision_jets_20261212.md) hold branch representatives fixed before lifting, just as we do before varying high bits; [integral sign sheets](https://github.com/eliottcassidy2000/math/blob/1fb5f5d00a363ecf1fbc6ddbce8bf7d6173aceac/research/hardy_dyadic_sign_sheet_smith_and_registered_gluing_20261213.md) separate named registration and low-bit precision, the exact distinction visible in the ±2 minor.
