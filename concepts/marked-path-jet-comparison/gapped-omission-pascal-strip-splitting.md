# Gapped omission Pascal strips

Aliases: gap-adapted path incidence; fixed-order parity exchange tensor.
Carrier: path edge bits, with allowed omitted sites marked and endpoints retained. Fix omission order. Each exchange between neighboring allowed sites gives the path boundary of a translated Lucas row restricted to the intervening edge strip. The strips need not have equal length. Their edge spaces are independent even when their vertex images share endpoints. One base coefficient may add one further dimension.

When the retained width parameter S is dyadic, every actual strip is at most S long, so its nonzero rows are singletons. The rank counts their distinct hit positions. The more general matrix with wider strips allows two-hit rows, but those do not occur for actual omission gaps. At N=20 and order four, two seven-site placements yield rank one and rank five; cardinality does not determine the information budget.

Preserves the span of parity coefficient differences and the no-read conditions; does not preserve integer overflow, or distinguish genuine prime adjacency. Full proof and replay: https://github.com/eliottcassidy2000/math/blob/ad6806915caac88b98adc13b9575405e63bb3a3c/research/heraclitus-gilbreath-gapped-omission-pascal-strip-ranks.md
