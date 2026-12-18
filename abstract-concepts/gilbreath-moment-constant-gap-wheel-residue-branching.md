# Gilbreath moment collisions: the constant difference has a residue-branching test

**Scope:** exact arithmetic of two finite windows. No statistics of consecutive primes or proof of the prime-2 boundary.

## A cheaper necessary condition for width eight

Use the [centered-quintet pinning](https://github.com/eliottcassidy2000/math/blob/d7c5bc0e304804d4e87f7c30b613dbebff2d21c1/research/gilbreath-width-seven-exact-collision-gap-caps.md) in the seven-/eight-gap census: fix the two outer gaps and span. At width eight the five free cumulative half-offsets have equal moments through degree four. If their monic root polynomials are (P,Q), Newton's identities give (P-Q=C), a nonzero integer for distinct free sets. Translating both shapes leaves (C) unchanged.

**If each template is individually admissible, then (4725=3^3\cdot5^2\cdot7) divides (C).** Joint admissibility is unnecessary. In fact, replaying the 132 moment/translation matches at cap 40, before reading signs or inserting pins, only 30 pass this necessary test. The individual congruences at 27, 25, 7 retain 54, 83, 132 respectively. The earlier sign-tape exclusion through 40 is unchanged. In that replay, if products were computed on centered integers (u=5x-\sum x), divide their difference by (5^5) before testing the constant.

Proof:
1. If (p\nmid C), the two residue supports are disjoint. If the common derivative is nonzero, at a root of multiplicity (m) it has multiplicity at least (m-1). Hence the total number (k) of distinct roots in both supports satisfies (2d-k\le d-1), so (k\ge d+1) for degree (d). For (d=5,p=3) the derivative is nonzero and six residues are impossible. For (p=5) the derivative must vanish; both polynomials would then be fifth powers supported on different residues. That last configuration is impossible over the integers: apply a common affine change invertible modulo 25 so the residues are 0 and 1. The second and third moment identities give (0=1+2B=1+3B\pmod5), where the second set is written (1+5b_i) mod 25 and (B=\sum b_i). Contradiction.
2. Once (p\mid C), the two root histograms modulo (p) agree, including multiplicities, by unique factorization over the field. Evaluating (Q) at any integer root of (P) shows (v_p(C)\ge m_a) for its residue multiplicity (m_a). Each admissible template omits a residue: the pigeonhole bound is consequently (v_3(C)\ge3, v_5(C)\ge2). This works for half-offsets since 2 is invertible at both primes.
3. Over (\mathbf F_7), the following exhaustive check shows that no two split monic quintics, including repeated roots and all residue classes, differ by a nonzero constant. There are 462 multisets to check. Thus (7\mid C) even without the wheel.

```js
const bank = new Map();
function visit(roots, first) {
  if (roots.length < 5) {
    for (let r = first; r < 7; ++r) visit([...roots, r], r);
    return;
  }
  let c = [1];
  for (const r of roots) {
    const b = Array(c.length + 1).fill(0);
    c.forEach((v, i) => {
      b[i] = (b[i] - r*v + 49) % 7;
      b[i+1] = (b[i+1] + v) % 7;
    });
    c = b;
  }
  const key = c.slice(1,-1).join(",");
  if (bank.has(key) && bank.get(key) !== c[0]) throw Error("collision");
  bank.set(key, c[0]);
}
visit([], 0);
if (bank.size !== 462) throw Error("census");
```

## More than a valuation: which branch splits?

At a shared residue (a) with multiplicity (m_a), replace (X) by (a+pT) and divide both polynomials by (p^{m_a}). The reductions are a common nonzero scalar times the monic polynomials on the lifts of that residue, because the exterior factors are units with identical reductions. Thus if (t=v_p(C)>m_a), the two finer histograms agree; if (t=m_a), they are disjoint and their polynomials differ by the corresponding nonzero scalar constant. A larger (m_a) is impossible. This can also be iterated: at (a+p^jT) the Gauss valuation of the product is `sum_r min(j,v_p(a-r))` and the normalized leading unit of its reduced polynomial retains the split residue digits.

In particular, an admissible quintic pair with (v_3(C)=3) has a 3+2 split. The two-site shore must agree mod 9; each side of the three-site shore is a triple copy of one residue mod 9, and these residues differ. Indeed, two disjoint split cubics over \(\mathbf F_3\) cannot have nonzero derivative by step 1. For a quartic with (v_3(C)=2) there are two shores of size two. At each one, modulo 9 one polynomial has doubled residue and the other uses the two complementary residue lifts. The doubled polynomial is the **same side at both shores**: the outer unit is a square equal to 1 modulo 3, and subtracting the split quadratic from the centered double quadratic gives +1 at either shore.

A sharp tied example, jointly admissible, is the pair `(0,10,22,28,45,51,81,82)` and `(0,10,21,30,43,52,81,82)`, with apices 1 and 7. Its product difference is 5040, of 3-adic valuation 2; the second template doubles at both shores. A replay of the [centered four-site census](https://github.com/eliottcassidy2000/abstract-structures/blob/0ba179908232e9306a0e0a45f38888f60a5b1b1f/abstract-concepts/gilbreath-cubic-moment-tied-joint-wheel-minimum-65.md) adding `if(C % 9n !== 0n || C % 27n === 0n) continue` before the tape check (using (C=\prod U-\prod V) on the integer free half-offsets) finds the two reflected minima of span 82 with ties, and no strict jointly admissible pair through span 200 (2,478,590 candidate pin placements survived the congruence and wheel tests before the final tape check). This does not show that the strict obstruction holds at arbitrary spans.

## Three independent older mechanisms

- [March odd-cycle Burnside decomposition](https://github.com/eliottcassidy2000/math/blob/472c8c3500e22d270cdd5326232406c0987f4a78/07-reflections/burnside-exponent-factorization.md): the old test retains cut and cycle data separately. Likewise a (3+2) histogram does not retain its within-shore split; the independent child histograms are the extra reads to try before the tape.
- [June Vieta and aliquot carriers](https://github.com/eliottcassidy2000/math/blob/8f7e73b7589c84362992545318c6defb6c48db57/07-reflections/vieta-perfect-aliquot-carriers-s644.md): one triangular scalar has a square-root read and a divisor-sum read. The analogous extra read here is the top elementary symmetric coefficient; in contrast to the sharp gap cap, its difference can be screened without any pins or tape.
- [September Collatz trunk coordinate](https://github.com/eliottcassidy2000/math/blob/c6b38b11261ad186080cc1a23f6ff8f9fb8ed37d/05-knowledge/results/collatz_procgen_20260923_trunk_rh.md): the 3-adic isometry preserves the depth of a first disagreement, but not height drift. The absolute-difference tape likewise is not determined by the first differing residue depth. An exact falsifier for overreach is the 30 surviving arithmetic pairs at cap 40: none even share the internal comparison tape.
