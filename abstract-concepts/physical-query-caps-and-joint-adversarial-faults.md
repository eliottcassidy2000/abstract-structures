# Physical touches, query names, and joint faults

The [physical fan-out card](./first25-square-sum-local-xor-physical-edge-fanout.md) distinguishes the number of queries inspecting a physical coordinate from whether a query name repeats. The two statistics remain independent with feedback and with erasures.

Let two actual hidden words differ on d physical coordinates. If each coordinate can be touched at most c times per execution branch, then there are at most dc distinguishing parity queries along a common branch. An adversary can erase the first e distinguishing questions and split up to 2l remaining distinctions between the two hidden words. No adaptive decoder can therefore succeed when dc≤e+2l. This argument does not require a fixed bank, nor does it confuse a physical-coordinate defect with a corrupted returned query.

The [size-25 square-sum certificate](https://github.com/eliottcassidy2000/math/blob/a4f61bde26b6c9d40769432dec192ee10493b698/research/square-sum-first25-joint-erasure-lie-physical-touch-frontier.md) attains both the independent transcript lower bound and this physical lower bound for one lie and e=0,…,7 erasures. It uses distinct single- or two-edge XORs per execution branch. This is a signed-coordinate test to bring to marked tournament or prime-wall boards, not a statement that either of their underlying conjectures follows.
