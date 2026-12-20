# Nonadaptive XORs cannot compress the exact A4 score

**Exact oracle separation.** Encode each face as (c,e) in {00,10,01}; the forbidden 11 combines incompatible marks. The statistics are K=sum c, and J=0 when K>0, otherwise J=(-1)^(F-L)3^L with L=sum e. [Adaptive pooled parity](https://github.com/eliottcassidy2000/math/blob/3fb7cf125547b094dfae4cc27a48a27dd51e5dc0/research/shannon-a4-joint-likelihood-pooled-parity-budget.md) beats 2F in worst case and F in mean cost. A fixed bank of XORs, however, needs rank **2F** to preserve J alone, not just the joint score.

Let (u,v) be any nonzero kernel vector of the XOR bank. If u≠0, choose a legal x with c=0 and choose its e coordinate at each u_i=1 to equal v_i. Then x+(u,v) is lawful too: where its c is 1 its e is 0. The former has nonzero J and the latter zero. If u=0, take x=(0,0) and x+(u,v)=(0,v); their magnitudes of J differ because v≠0. Thus each nonzero direction is a genuine collision, irrespective of nonlinear decoding. Reading all 2F physical bits attains the rank. Zero-error public randomization does not help: there are finitely many inputs, so almost every seed gives a correct fixed bank on all of them.

The same argument yields exact fixed-bank cutoffs for lighter reports:
- **Exact K, or just whether K=0:** F. Every u≠0 is detected by the previous construction, all (0,v) may remain hidden.
- **Sign of J including its zero state:** F+1. Every u≠0 is detected, and a pure e shift is invisible iff v has even Hamming weight. Read all c bits and the parity of the e bits.
- **K modulo m:** one parity at m=2, but F for every m≥3. With u≠0 one may freely choose which flipped c-coordinates originally display mark. For each desired pair of c patterns, some admissible e assignment exists: if c_i=1 set e_i=0; if c_i=0 and c_i+u_i=1 set e_i=v_i; overlapping marked positions are avoided by placing no marks outside the support of u. The possible K differences are |u|, |u|−2, …, −|u|. No m≥3 divides all of them.
- **Zero gate K>0, else L modulo m:** F+1 at m=2, and 2F at every m≥3. The same two-apart test on the all-unmarked subcube now applies to v, while the zero gate forbids all nonzero u.

All bounds are on fixed linear sketches, not on arbitrary pooled nonlinear questions (which can ask the statistic directly). Even the two possible values of the gate K=0 cost F fixed XORs; the difficulty is which directions a linear map identifies, not the bit length of the output. No claim about prime adjacency.
