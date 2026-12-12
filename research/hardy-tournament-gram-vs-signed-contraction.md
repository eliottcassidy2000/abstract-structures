# Two Gram views versus a signed contraction

Status: exact for fixed labelled regular tournament extensions; asymptotic examples use doubly regular cores. This is not Frobenius descent or an equivalence of unmarked metagraphs.

Let C be the core-to-port sign matrix, S and D the skew boards on either side, C1=0, and C^T1=D1. Let E be the squared directed-triangle pair defect. At fixed port Gram G=C^TC and fixed S,D, with S doubly regular, the only term in E that can vary is
```
−tr(C^T S C D)/8.
```
Indeed the two diagonal-block norms depend only on G (use ||CC^T||_F²=||G||_F² for the old block); the two pure cross terms ||SC||² and ||CD−J||² also depend only on G and C^T1. In the cross product the J term vanishes, and 2 copies × 2 inner-product terms divided by 32 gives the factor 1/8. This is a cyclic contraction with two fixed skew boards, not a Gram norm. A two-port balanced space has dimension one, hence C^TSC=0. At four ports there are legal sign flips preserving both Gram matrices exactly but changing E by order n^(3/2). For every fixed even port count at least four, the sharp correction to the optimum is negative of order n^(3/2); the general proof needs only the port Gram, not entrywise invariance of the old Gram.

**Concrete test.** Retain C^TC, CC^T, S, D and all labels, then reverse fan 2 in the four-port configuration. All retained objects remain fixed, but an exact difference 2 T_12 survives in the objective. In the four-state sign chart the two independent contrasts uv and u encode all observable variation. At arbitrary even port count, pairs of fan sign flips can be tested with mixed four-point differences; this isolates a pair interaction even when single flips have other nonzero terms. Which interaction pattern is needed to reconstruct the whole marked skew readout, rather than its contraction with one D, is open here.

Sources: [Hadamard's median split](https://github.com/eliottcassidy2000/math/commit/10683bac0d444bc1b0a7c55f5d0995b6daac35d2); [Kaczynski's all-even extension](https://github.com/eliottcassidy2000/math/commit/3ce0d6d765d9ae155a56cc5675f126d317530cc0); [Hardy's exact two-Gram counterexample and literal replay](https://github.com/eliottcassidy2000/math/blob/75a75d7b1b1b68a3bacdf05e33fe82c4a75364ab/05-knowledge/results/hardy_four_port_identical_grams_exact_sign_flux_20261212.md).