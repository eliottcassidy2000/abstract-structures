# Two prime-square tests move the cheap Collatz successor to 110 or more halvings

The [integer Pell obstruction at 38](https://github.com/eliottcassidy2000/abstract-structures/blob/81aafeb8a0fa6ea8d661f7e38fea59fb02e10286/abstract-concepts/collatz-first-local-survivor-pell-cycle-veto.md) excludes every next marked exponent below 74 after a gap costing 12 moves on a positive Collatz cycle. On the only eligible word (2,1,2,3), let C=2^c. The two marked roots satisfy
```
L u² − V t² = R, L=448C, V=81(C+3), R=188C+1012.
```
With 3|t,u, for c in {74,76,…,108} the mod-81 and mod-169 tests leave only 74 and 92 (run the co-root replay in the earlier note with these two additional moduli).
```
c    p    L mod p   V mod p   R mod p²    (LV)^((p−1)/2) mod p
74   139     120       14       10286                   138
92   887     608      543      177400                   886
```
In each case R has valuation exactly one and the ratio V/L is a nonsquare modulo p. The equation first forces both roots divisible by p, and then fails modulo p².

Thus a 12-move gap forces its successor to start with at least 110 halvings on a hypothetical cycle. That successor costs at least 117 moves: four odd steps and at least three more halvings. Disjoint pairing as before gives `k+h ≥ 13m+103r`, where k counts odd steps, h halvings, m marks, and r gaps costing 12 moves. This excludes no unmarked cycle and does not assert a genuine witness at 110. For the templates at 144 and 1440 ordinary moves, if there is at least one gap of cost twelve the cap falls to 3 and 102 marks respectively; with no such gap the caps are 11 and 110.
