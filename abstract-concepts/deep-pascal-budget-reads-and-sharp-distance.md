# Deep Pascal strips can forget the budget before they forget the tape

**Carrier:** the ten admissible eleven-prime gap words in the residue-zero sector with at most four full gaps of 12. Divide gaps by six. XOR is exact over the integers after one iteration. Goal: decide three versus four defects, not reconstruct the word.

**Readout:** each physical cell at depth at least five is a column of a binary observation code. Cover cross-class word pairs, not all pairs. Four particular cross pairs give a fractional dual certificate: every physical address covers at most half of those pairs, so target distance d costs at least 2d. A single ordered bank meets that bound in nested prefixes for d=1..5. A one-error decision tree uses five reads instead of six fixed.

**Loss witness:** at depth six and deeper, at least four cross-class pairs have identical full observations. Such a collision survives adaptive reads and noiseless data. One side of one pair is a verified actual consecutive-prime word, but the other side is only an admissible template unless separately realized.

**Connection:** as with the Paley winding vs full-edge bank, the distance must price only distinctions that matter to the target. Here observations are physical Pascal cells rather than cycles of a graph. A new application must check the admissible input code and the existence of the hard cross pairs, not just count cells. The loss does not settle the leading Gilbreath wall. [Proof and replay](https://github.com/eliottcassidy2000/math/blob/58bf752a739e77961ec09ee693aa460157a9bc5a/research/fermat-gilbreath-eleven-site-gap-budget-deep-read.md).
