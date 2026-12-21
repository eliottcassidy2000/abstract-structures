# Gapped omission Pascal strips

Aliases: gap-adapted path incidence; fixed-order parity exchange tensor.
Carrier: path edge bits, with allowed omitted sites marked and endpoints retained. Fix omission order. Each exchange between neighboring allowed sites gives the path boundary of a translated Lucas row restricted to the intervening edge strip. The strips need not have equal length. Their edge spaces are independent even when their vertex images share endpoints. One base coefficient may add one further dimension.

When the retained width parameter S is dyadic, a strip row has at most two nonzero positions. Two hits form an edge on the positions, one hit is a marked singleton. Each unmarked graph component retains exactly one parity invariant. At N=20 and order four, two seven-site placements yield rank one and rank five; cardinality does not determine the information budget.

Preserves the span of parity coefficient differences and the no-read conditions; does not preserve integer overflow, or distinguish genuine prime adjacency. Full proof and replay: https://github.com/eliottcassidy2000/math/blob/833bd27b8ebbf9345e43ee41840f741d464d1642/research/heraclitus-gilbreath-gapped-omission-pascal-strip-ranks.md
