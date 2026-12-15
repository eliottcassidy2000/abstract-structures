# Exact interval price when the shifted Pascal depth has one binary block

This extends the [depth-two prefix graph](https://github.com/eliottcassidy2000/each-problem/commit/b5393172dc8849b19644db844cd3c02e5a5036f3). Let x have supplied parity and cap H even, H≥4. Certify no cell reaches H at depth s≥1, for a particular safe reference, reading exact coordinates or contiguous XORs of [x=H]. The depths covered are **s+1=q(B−1)**, where q is a power of two and B=2^a≥2 (so for s=2, q=1 and B=4).

Choose observed interior-even separators S (sites with actual heights in {2,4,…,H−2}); odd sites are free separators. In each gap of L unknown even sites, write the L+1 prefix vertices in chains by index mod q. For each chain of M vertices charge zero if M<B, and M−B/2 otherwise. Minimize |S| plus those costs over all S for which the uncovered checks vanish on the reference. With arbitrary XORs, replace M−B/2 by M−B+1. This holds also for a realized adaptive accepting transcript.

## Derivation

An apex H implies that its two parents are 0,H. More generally, if a contiguous interval consists of 0/H and contains H, its complete backward row also consists of 0/H and contains H: start behind an H, where the parents are known extremes, and propagate outward using that a binary absolute difference and one extreme determine the other input as an extreme. Iteration makes the entire seed window binary. Conversely a window of extremes evolves by XOR. Thus observed separators block windows; a window with no observed separator requires zero XOR on the Lucas-active top flags. For necessity restrict the unknown even sites to 0/H, replacing any unobserved interior height by zero, which keeps the same top flags.

In prefix coordinates P, the checks are the translates of (1+E)^(s+1), where E advances a prefix position by one. At this family of depths, in characteristic two,

    (1+E)^(s+1) = (1+E^q)^(B−1) = sum_{j=0}^{B−1} E^(jq).

Consequently the required checks are all B-consecutive windows of each prefix chain. Each contiguous query remains one edge, even when its endpoints belong to the same nonconsecutive chain. A component label appears an even number of times in every B-window; comparison of adjacent checks makes the labels B-periodic. Thus at most B/2 labels occur in each priced chain. The edge graph must supply rank at least M−B/2 on it. Conversely pair the B residue classes of the chain and connect all sites of each pair with a tree, yielding exactly that many edges. Different chains on a gap are disjoint, and gap blocks may share only their common boundary after fixed-zero flags are contracted, so the rank bound adds. The arbitrary case simply prices the rank of the distinct left-pivot checks.

A gap with L≥s+1 contains exactly min(q,L−s) active chains, so relative to arbitrary XOR, contiguity adds exactly (B/2−1)min(q,L−s) reads per gap *for the same chosen separator set*. Depths s=2^k−1 have B=2, so interval queries lose nothing, even after optimizing separators. At s=5 (q=2,B=4), one uncovered window costs one extra read and a long even gap costs two extra reads. Below this horizon the gate is exactly arithmetic on top flags; the statement does not supply a uniform height cap or prove Gilbreath.
