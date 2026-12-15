# Noisy dyadic comparison banks: cuts versus cycles

**Status: exact fixed-bank transfer.** [Proof](https://github.com/eliottcassidy2000/math/blob/c11465f269b76b0556890c5669dac636b620c9c0/research/gilbreath-dyadic-comparison-prism-one-error.md).

- **Object:** the unknown values are vertex bits; a physical dyadic difference reads the XOR of its endpoints. The aligned subfamily is a cube. The modulo-2 shadow of the actual normalized prime-gap row at depth 2^j−1 supplies these comparisons without wrapping.
- **Transfer:** comparing two candidate tapes flips precisely the cut between their disagreement set and its complement. For e errors and u erasures, required distance is 2e+u+1. This is the cut-code dual of known-boundary edge recovery, where cycle differences control distance.
- **Sharp cost:** for 2^m sites, m≥3, fixed banks with repetitions attain the single-vertex degree lower bound. Gray cycles, cube matchings and layers construct the bank. The square needs an extra read when required distance is odd; any two square edges can form a cut. An anchor is separate from the comparison bank.
- **Survives:** complement-invariant recovery and explicitly priced errors. Restricting away low dyadic depths leaves one complement ambiguity per disconnected residue class.
- **Fails:** sign recovery does not force sign variation in actual prime blocks, reconstruct integer heights, or make odd-prime absolute differences linear. The aligned cube bound is not an adaptive bound on the larger nonwrapping comparison family.
- **Follow next:** separate the certificate that a particular block contains a mismatch from the number-theoretic statement that a mismatch must occur within a uniform window; test both against the existing [terminal collar](https://github.com/eliottcassidy2000/abstract-structures/blob/cb665889ef48a52ff4f7cfe0b37ea9323e381e55/cards/marked-ray-escape/gilbreath-first-failure-terminal-collar.md).
