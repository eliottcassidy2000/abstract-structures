# Marked tournament carry reconstruction

**Aliases:** two-edge private-carry probe; fork versus directed path; orientation cut code.

**Carrier and operation:** shared vertex bits feed directed-edge carry terms. Turn on just two named private bits meeting at one vertex. Signed averages 5/8 and 1/2 distinguish a fork from a directed path under fair independent inputs. The probes are line-graph edges over orientation bits; following a tree composes the XOR offsets.

**Preserves and forgets:** a connected bank preserves all orientations up to global converse, so it preserves Hamiltonian path counts. It does not preserve a chosen arrow direction without one anchor, and a common-bias read generally keeps only scores. Full support and fair marginals suffice for the calibrated Markov variant.

**Exact fault test:** the minimum cut in the probe graph is its transcript distance. On the full line graph of K_n this is 2n−4. Thus at n=4 five noiseless probes suffice, while the full twelve-probe bank corrects one error. [Proof and replay](https://github.com/eliottcassidy2000/math/blob/ea0cbdd050baefe36bd45f11e6a33711355f045e/research/heraclitus-tournament-private-carry-line-graph-sharp-probes.md).
