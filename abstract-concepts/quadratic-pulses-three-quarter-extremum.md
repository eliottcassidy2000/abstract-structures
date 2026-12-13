# Exact worst-case quadratic pulse budget on a three-quarter prefix

Combine [alternating-rank pulse counts](pascal-quadratic-pulse-rank.md) with [the shared-radical lane reduction](../concepts/cross-fold-seams/quadratic-common-direction-syndrome.md).

Let N=3·2^e. Prescribe any quadratic pair-mark pattern q on the e+2 address bits, and allow the lower marks to vary by an affine correction. The **largest, over pair patterns, of the minimum achievable number of pulses** is 0 at e=0, and otherwise
```
(N − 2^(floor((e+1)/2)+1))/2.
```
In particular the worst possible minimum is 20 at N=48, 40 at 96 and 88 at 192. The 48-slot disjoint-lane example is globally extremal; at 192 slots it is possible to force more pulses than a shared nondegenerate factor followed by a single quadratic pair.

**Proof.** Write W for the e low address bits and U=W-radical of dimension d (i.e. U=rad(B|W)). The W Gauss factor has magnitude 2^((e+d)/2). In the two-dimensional high quotient, the represented points are 0,u,v; they are affinely independent. The coupling χ sends these into at most 1,2,3 different lanes as its rank t is 0,1,2. The largest lane has size respectively 3,2,1 (at rank 1 it is impossible that both u and v lie in the kernel). On any such lane an affine correction can align every sign: its distinct addresses are a subset of an affinely independent triple. The largest total bias therefore equals 2^((e+d)/2) times 3,2,1 according to t. Here 0≤d≤e, d≡e mod 2, and 0≤t≤min(d,2). Conversely any such d,t can be built: pair e−d low directions symplectically, leave d low directions radical, and couple t of them independently to the high bits.

Minimize the bias over these parameters. At e=0 only (d,t)=(0,0) exists. At positive even e the unique extremal type is (2,2). At odd e the type (1,1) is extremal, with (3,2) tied when e≥3, and no others. Substitution yields the formula.

**Finite checks.** Direct truth-table enumeration of every quadratic and every affine correction at e=0,1,2,3 gives worst minima 0,1,4,8. The proof covers all e and classifies which low radical / high coupling ranks attain equality. If a singleton coordinate is not in any pair, allowing it as an affine correction does not improve the optimum: for unused low bits it balances the cube, and for an unused high bit setting its coefficient to zero cannot harm alignment of the repeated copies of the same lane. This is an extremal statement about an already binary strip, not a cutoff theorem for primes.
