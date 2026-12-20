# Feedback with selector-dependent mixed moments

- **Carrier:** four named signs observed to infer a latent sign.
- **Mark:** the agreement of two selector signs, not their individual biases.
- **Move:** condition on that mark before spending the last read on one of two named payloads.
- **Read:** root accuracy. In the uniformly distributed four-sign example, the mark makes three reads perfect while every fixed triple only scores 3/4.
- **Defect:** dropping the mark cancels two third-degree terms in the posterior mean. The entire observable law *and* every root/leaf pair law agree with a second model in which feedback is useless.
- **Composition:** for a globally sign-symmetric experiment, the first two addresses can be fixed. Summing the two branch gains and replaying each continuation as a fixed bank yields the sharp universal ceiling of 1/4 on the three-read improvement.
- **Scope:** a joint selection law, not a binary-symmetric tree broadcast. The tree's [named-fork substitution](https://github.com/eliottcassidy2000/math/blob/073efc6cec095ddd6f9076d6489229dadce98312/research/euler-broadcast-three-read-no-feedback.md) forces zero gap. Dropping sign symmetry instead can permit two-read feedback even for a [three-leaf star](https://github.com/eliottcassidy2000/math/blob/57eca9fd37250c1378f83a2cc0f34dd1846ad747/research/hadamard-broadcast-two-read-asymmetric-star-equal-single-strength.md).

[Proof and exact four-leaf replay](https://github.com/eliottcassidy2000/math/blob/2d7696ca783b61437fe05d92501f325cba1d8989/research/nemenyi-three-read-feedback-sharp-nontree-gap.md). The XOR analogy concerns the selector only; it does not carry over the posterior or the proof burden to a Gilbreath parity tape. For the related projection defect, see [missed interactions](../concepts/hidden-mixed-direction/README.md).

**One-loop realization.** A noisy two-input XOR determines which of two independent payload gates transmits the root. The DAG has indegree two and one undirected cycle, with all local transition probabilities strictly positive. The exact advantage is t(1−2ε)/4 at selector flip probability ε and payload correlation t. [Construction](https://github.com/eliottcassidy2000/math/blob/a8740349a080639ed56cc1a28e46a0a90b56f62d/research/nemenyi-three-read-feedback-sharp-nontree-gap.md). General selector gates are not ferromagnetic pair interactions.
