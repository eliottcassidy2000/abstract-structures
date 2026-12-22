# Nonbinary paired zoom: an exact seam classifier and two consecutive-prime windows

[Euclid's binary paired-gap zoom and sharp Hasse read budget](https://github.com/eliottcassidy2000/math/blob/cd029737d10aed9c024344053e5b7588e59d7bac/research/euclid-gilbreath-paired-gap-zoom-sharp-hasse-moment-bits.md) distinguish two obligations: existence of an exact dyadic coarse-graining, and adequacy of its binary observable. The first can hold on a much wider class of consecutive-prime windows; the second need not.

Let D be absolute adjacent difference, and let g be a real tape of length 2m+1 (m≥1). Write Dg=(b_0,c_0,…,b_(m−1),c_(m−1)). The second row is a duplicated coarse tape with the last copy truncated, (q_0,q_0,…,q_(m−2),q_(m−2),q_(m−1)), **if and only if** every i<m−1 passes the following exact test: b_i=b_(i+1) or 2c_i=b_i+b_(i+1). In both cases q_i=|b_i−c_i|. Indeed the two candidate copies are |b_i−c_i| and |b_(i+1)−c_i|; squaring gives (b_i−b_(i+1))(b_i+b_(i+1)−2c_i)=0. The final site requires no additional test. Applying D to a doubled row inserts zeros at alternating sites and differences of consecutive coarse values at the others; applying D again doubles those nonnegative coarse differences with the last copy truncated. Thus the final apex is D^(m−1)q_0 even when q is not binary.

In constant-pair-sum coordinates, g_(2i)=a+x_i, g_(2i+1)=a−x_i, so b_i=2|x_i| and c_i=|x_i+x_(i+1)|. At unequal consecutive magnitudes the criterion is exactly x_i x_(i+1)≥0; a reversal of a nonzero orientation is only possible on an equal-magnitude rung. For nonnegative x_i the map on the coarse tape is simply q_i=|x_i−x_(i+1)|, with the same formula at the last i if g_(2m)=a+x_m. Every nonnegative finite q is possible under this constant-pair-sum construction: use increasing cumulative sums x_i and take a larger than their maximum. So the existence of an exact zoom in itself places no restriction on the possible coarse difference shape. The construction does not assert that these tapes are realized as prime gaps.

Two **actual consecutive-prime windows** passing the test are

    6863,6869,6871,6883,6899,6907,6911,6917
    12253,12263,12269,12277,12281,12289,12301,12323

Their seven-gap tapes are (6,2,12,16,8,4,6) and (10,6,8,4,8,12,22), with the same coordinatewise residue vector modulo four. The first difference rows are (4,10,4,8,4,2) and (4,2,4,4,4,10). Their coarse tapes are (6,4,2) and (2,0,6), both of maximum six, with identical parity after dividing by two. The actual apices are 0 and 4. In particular all positional Hasse parity reads of the half-gap input coincide, as do all of the coarse half-value parity reads, even if the exact coarse maximum and the existence of exact zoom are promised. This obstruction concerns interior prime windows, not the leading prime-2 column.

Exact adjacency check:
```js
const prime=n=>{if(n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true;};
for (const [lo,hi] of [[6863,6917],[12253,12323]])
  console.log(Array.from({length:hi-lo+1},(_,i)=>lo+i).filter(prime));
```

Archive transfers: [merged metagraph's approximate Hamiltonian-path mode](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/eigenvalues-of-the-merged-metagraph.md) suggests distinguishing dynamics of the quotient from fidelity of a scalar observer; [fixed-half-twist current loss](https://github.com/eliottcassidy2000/math/blob/14b2ae1f253c02246ffd9f05b5d2bdfa846cd41f/07-reflections/fixed-half-twist-zmc-rank-nine-xor-current-and-crt-transplant-codex-20260815.md) suggests retaining the integral current alongside the XOR shadow (here the q_i magnitudes); [hypohamiltonian/runner criticality](https://github.com/eliottcassidy2000/math/blob/a18c2dee2aaa0a46a96f9e98b9e8b348dbc1131f/07-reflections/hypohamiltonian-criticality-and-the-lonely-runner.md) suggests imposing zero slack locally and using the forced structural alternatives (here equality or midpoint, not an inferred common binary alphabet).
