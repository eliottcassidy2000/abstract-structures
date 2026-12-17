# A four-register tournament boundary can pass mod 4 but fail mod 8

Use the [five-carousel square filling law](https://github.com/eliottcassidy2000/math/blob/18cb3152c36afafa5bc199f559c9fe57b91a442b/research/gauss-pentagon-mobius-marked-tensor-square-obstruction.md), which applies to arbitrary group-valued edge labels. Mac Lane regrouping still composes the same marked transports. The new question is which integral boundary operators fill when the Airy triangular carry register is extended by one layer.

In UT_4 write (a,b,c,d,e,f) for entries (12,23,34,13,24,14). Squaring gives
```
(2a, 2b, 2c, 2d+ab, 2e+bc, 2f+ae+dc).
```
Thus for a prescribed boundary (A,B,C,D,E,F) first halve A,B,C to a,b,c. Certify D−ab and E−bc even, then define d=(D−ab)/2 and e=(E−bc)/2. The final independent bit is F−ae−dc mod 2. These parity conditions exactly characterize integer squares. Over Z/2^N for N≥3 the same tests are well-defined: choices of first halves agree modulo 4, second halves agree modulo 2, and the last division costs one further binary choice. Every passing boundary has exactly 2^6 roots there, two choices at each of the six sequential divisions. At odd prime powers all divisions are unique.

The boundary (2,2,0,1,0,1) is **a square mod 4 but not mod 8**. Mod 4 one root is (1,1,2,0,1,0). Mod 8, every candidate has a≡b≡1 and c≡0 mod 4; E=0 forces e even, so ae+dc is even and cannot give F=1. Every odd prime-power test still passes. Changing just F from 1 to 0 gives an integral square. Hence the triple-level obstruction at mod 4 in the three-register system does not exhaust the four-register test. The required named mixed coordinate now reads two half-then-contract terms, both preserved by associative composition. This is a tournament filling result, not a claim that the four-register matrices are the monodromy of the physical Neményi net.
