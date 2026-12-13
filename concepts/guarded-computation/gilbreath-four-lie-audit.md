# A four-lie audit using the parity of the disagreement triple

The [adaptive two- and three-lie proof](https://github.com/eliottcassidy2000/math/commit/1bc4d7f7dd38af8580cbe95711af60429f8c38ed) extends to e=4 in precisely the same binary q-hit certificate model. The exact worst number is n_2(q,5)+4, where n_2 is the minimum length of a binary linear code of dimension q and distance at least five. This does not evaluate that coding-theory length at q=83.

Use the source's length-n_2(q,5) first phase, choose the target codeword as zero, let S be the reported-one coordinates, j=|S|, and I be the number of its true ones for a competing nonzero codeword. As in the source, j=0 or j>4 decides immediately. Otherwise the target has at most 4−j lies left, while the competitor has at most 2I−j−1. These follow by using initial codeword weight at least five.

* j=1 or 2: necessarily I=j (otherwise the competitor's remaining lie budget would be negative). Reread one marked coordinate four times. On the target, at most 4−j responses are one; on the competitor, at least 5−j are one.
* j=3: reread the three marked coordinates, and query the XOR of the same three parity checks as the fourth read. Those are legal binary linear reads, with target vector zero. The target permits at most one reported one. For I=2 the competing audit vector has weight two and cannot afford another lie; for I=3 its vector is all ones and at most two lies remain. Either way at least two ones must be reported.
* j=4: reread all four coordinates. The target cannot lie further. The competitor may hide at most 2I−5≤I−1 ones, so must report at least one.

This attains the source's general prefix lower bound. The triple's XOR query is needed for this audit to separate the two cases with the same four-read budget; just reading its three coordinates once can give one apparent one on either side. This is a certificate **conditional on the binary input and the disjoint odd-group hypothesis**, not a proof that a prime row has become binary.


[Gold quotient obstruction and six-lie refinement](https://github.com/eliottcassidy2000/math/commit/bc8b04a95fa441c80195950411fe2d9072f90fc3): a single binary quotient of the GF(128) Gold graph cannot furnish the 97-point Sidon set for [96,83,5]. Vertical and trace-zero horizontal directions allow at most 96, and trace-one directions at most 95 by an isolated colliding pair in addition to the forbidden-quadruple incidence bound. This does not decide general existence. For six lies, the radius-three sphere bound rules out length 100 (166751>131072); explicit columns (a,a³,a⁵) give length 104. Thus the adaptive model's six-lie bracket is 107–110 reads.
