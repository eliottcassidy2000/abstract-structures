# Rule 30: a quiet prefix turns characteristic words into an exact left-edge cycle read

Take the [repeated-characteristic reports](https://github.com/eliottcassidy2000/math/blob/417b150392cdc0f41baa561c767a160bbcf9dd93/research/rule30-repeated-characteristic-forbidden-language-entropy.md), with right-tail update U(x)_i=x_i XOR (x_(i+1) OR x_(i+2)) and report x₀ OR x₁. Write A_m(L) for the length-L words that may follow m zero reports, allowing arbitrary finite initial seeds. This is a different question from the unrestricted 14-report count and the vertical central-column problem.

## Cut and transport

Exactly the first 2m input bits must vanish for the m zero reports. Induct in m: the first report forces x₀=x₁=0; writing u=U(x), the remaining m−1 zero reports force u₀,…,u_(2m−3)=0 by induction. Each such equation makes x_(i+2)=0 once x_i and x_(i+1) are zero. The converse follows from the same local dependency.

Put y_j=x_(2m+j) with y_j=0 at negative j. The (2L)-slot tail immediately after the quiet prefix is exactly V^m(y) on the first (2L) slots, where V(y)_j=y_(j−2) XOR (y_(j−1) OR y_j). In fact at intermediate time t use origin (2(m-t)) of the U-row. The three addresses of U then become j−2,j−1,j in the previous moving origin. The still-negative slots are identically zero by causality. Thus A_m(L) is exactly the report image under U of im V^m on that finite prefix. The nesting of the images implies a finite stabilization: the limiting suffix language is precisely the report image of the recurrent V-states. Conversely any recurrent state has an m-step predecessor inside its own cycle, so every one of these suffixes is feasible after *any* prescribed quiet length. No assertion about a chaotic center is involved.

## Exact recurrence of the cyclic states

V is the same left-justified evolution studied by [Rowland, §5](https://content.wolfram.com/sites/13/2018/02/16-3-4.pdf). For an existing recurrent prefix of period p, retain the temporal words a,b of its final two bits (use zero words at the boundary). A new column c satisfies
```
c(t+1) = a(t) XOR (b(t) OR c(t)).
```
If b has a 1, one period resets c, and there is exactly one lift of the old orbit with period p. If b is zero and a has odd weight over the p ticks, there is exactly one lifted cycle with period 2p. If b is zero and a has even weight there are two distinct cycles, both of period p. These exhaust the recurrent lifts because projection of any recurrent state is recurrent. In particular the cycle algorithm can enumerate every seed's eventual phase, not just the orbit of a single fixed seed.

Until width 53,208 each recurrent orbit with a named first one has a unique clock, up to time shift. This is a finite exact replay of the recurrence, agreeing with Rowland's known first branching site relative to the first one. Its first global period doublings occur at prefix widths 4,9,30,401. At width 53,209 the predecessor words in one common phase are a=0000110001010011 and b=0^16. The two appended columns are 0000010000110001 and 1111101111001110. Since the old prefix has period 16, no time shift holding the old prefix fixed interchanges them. Both cycles are actual finite-seed witnesses by taking their phase-zero rows as inputs, then padding on the right; the claimed widths are independent of the padded tail. This makes no claim about a separate restriction to a rightful (backward-extendible) seed.

## Which new branch is visible?

With the old phase held fixed, follow both cycles through width 54,000 (no further branching in either before that width), and apply the U observer to each corresponding phase. The respective first differing report lengths are
```
26606,26608,26606,26606,26606,26616,26606,26608,
26606,26606,26606,26610,26606,26608,26606,26608.
```
Thus this actual matched pair can be distinguished after an arbitrarily long quiet prefix: choose the right phase on each V cycle, take its m-step predecessor, then prepend 2m zeros. Even though the first branch bit lies in the dependency window at length 26,605, the two matched phases in this replay first become observable one or more reports later.

For small suffix lengths 1,…,11, the exact limiting cardinalities are 2,4,6,9,14,20,26,34,42,50,58; their first stabilization values of m are 0,0,2,4,6,8,9,11,13,16,18. The full state image can stabilize later (for L=11 it takes 29). A cycle-based replay at width 1,000 yields 12,666 recurrent states and 12,624 distinct length-500 suffixes. Counts are 16L−157 for 24≤L≤200, and 32L−3376 for 207≤L≤500, checked exactly on those ranges only. Related contrast: the [closed Gilbreath ring](https://github.com/eliottcassidy2000/abstract-structures/blob/4cf9a35a5a02e3663a03e9e1c551ea0515c3778a/abstract-concepts/gilbreath-cyclic-cap-two-marked-parity-fibers.md) gives two stable copies of its binary phase space. Here reset/toggle order determines when a quiet boundary preserves, doubles, or genuinely splits a named phase.

## Replay details

Start at the all-zero prefix and either extend with zero or place the first 1. For the latter canonical branch keep a=[0], b=[1]. To append a column, if b contains a 1 iterate c→a(t) XOR (b(t) OR c) from c=0 through p steps, then use that terminal bit as the initial bit of the unique periodic word. If b is all-zero use initial c=0 and p or 2p according to the parity of a; run initial c=1 also in the even case. When a period doubles, duplicate b for the next pair. Store each appended temporal word. To check the large matched comparison, build a row by taking one entry at the same time coordinate in every stored word (reduce coordinate modulo the word's length). Check the two rows by iterating U, stopping on the first different report. At smaller widths, list all cyclic phases of the canonical branch and every shift of its first one up to the edge, plus the all-zero state. At width 1,000 the branch has not yet split, so this list is complete. An independent finite replay for the quiet-prefix stabilization enumerates successive images of V starting from the complete 2^(2L)-state set and histograms their U reports.


## Longer window: an exact hinge formula through 29,143 reports

Let A(L) be the limiting size of the suffix language. Let M(L) count the suffixes of length L with first report 1. They come from recurrent rows whose first 1 is at site 0 or 1. Sorting all suffixes by their first nonzero report gives A(L)=1+Σ_(j=1)^L M(j). Indeed shifting a recurrent row by two slots gives exactly one initial quiet report, after which its suffix state is the image under V of the original row. This permutes the recurrent states and respects the offset within the pair. Iterating gives a bijection of observed words starting with a prescribed number of zeros onto the remaining words with first report one. Both directions hold on the needed finite prefixes, since each recurrent prefix extends periodically to a longer recurrent prefix by the lift rule.

The 32 old phase/offset choices (16 phases at each of sites 0 and 1) are already all distinguished by report 207, by the width-1,000 replay. Before the second split there are only these choices and their two new lifts each, so comparing different old phase/offset choices needs no new test. The next spatial splits of the two clock lifts are at widths 58,288 and 72,577 by the same two-column replay, so every report length L≤29,143 remains in this two-lift range. For site 0 use the matched discrimination lengths above. For site 1 (shift the two rows by exactly one slot before applying U), all 16 corresponding phase pairs first differ at report 26,605. Thus the full multiset of first split observations is
```
d        26605  26606  26608  26610  26616
count       16     10      4      1      1
```
Consequently for every 207≤L≤29,143,
```
A(L) = 32 L − 3376  +  Σ_d count(d) max(0,L−d+1).
```
For example this proves the 32-per-report slope throughout the long interval through L=26,604, and the slope 64 from L=26,616 through L=29,143, without an exhaustive search over quiet-prefix seeds at those lengths. It describes the stable cardinality as the prefix of zeros tends to infinity for each fixed L, not the size of the unrestricted characteristic language. No pattern extrapolation beyond the next structural branch is used.
