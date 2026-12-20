# A quarter of square-host counts need page spread three

Start from [Cauchy’s two sharp tests](https://github.com/eliottcassidy2000/math/blob/2a0879bdda86117c7790035040a0792bb1dc8ffb/research/cauchy-erdos-square-omission-sharp-spread-two.md) for a=qs+r<s² on square shores of size s. Set R=min(r,s−r), and Q=q when r<s/2, Q=s−1−q when r>s/2. Neither r=0 nor r=s/2 (when integral) needs spread three. All other cases obey the single criterion
```
spread three iff  Q≤R−2  and  (s−2R)Q>R.
```
Consequently the number B(s) of residual counts a in [0,s²) needing spread three is
```
B(s)=2 Σ_(1≤R<s/2) max(0,R−2−floor(R/(s−2R)))
    = s²/4 − (s/2)log s + O(s).
```
Thus the roughest spread occurs on asymptotically one quarter of these counts, with a logarithmic correction concentrated near the middle remainder.

**Simplification.** For r≤s/2, put l=s−r. Cauchy’s second test holds exactly when q≥r−1: if q≤l the residual inequality is automatic, and if q>l it reduces to (l−r)q≤(l−r)s+r, automatic since q<s. For q≤r−2 the first test reduces to (s−2r)q≤r. At r=s/2 the first and second ranges together cover all q.

For r>s/2 the first test holds exactly when q≤r. For q≥r+1 the second test has q>l, so it reduces to (l−r)q≤(l−r)s+r, equivalently (r−l)(s−q)≤r, or (s−2R)Q≤R. This produces the same low-remainder formula after reflecting a to s²−a.

**Counting.** Each low remainder contributes the positive part displayed above, and high remainders contribute the same count. Removing the positive part changes the sum by only O(1): when s−2R≥2 and R≥4 the inside is nonnegative, and s−2R=1 gives exactly −2. The floor errors cost O(s). The sum of 2R is s²/4+O(s). With d=s−2R, the other sum is Σ_d 2R/d = Σ_d (s/d−1), where d runs over positive integers of the parity of s below s. Its leading term is (s/2)log s.

The reduction was also checked directly against the two tests for all s from 3 to 149 and all residual q,r. It classifies a frequency in the stipulated omission host, not in general Erdős #600 or #1033 graphs.
