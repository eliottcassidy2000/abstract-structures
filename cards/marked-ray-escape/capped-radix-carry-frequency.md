# Capped radix carry costs have an exact frequency law

In the [independent joint frame calculation](https://github.com/eliottcassidy2000/math/blob/32012e4abd287d1a8aa6d400d1788abaa2c79041/research/projective_frobenius_joint_scalar_precision_exact_grid_20261214.md), the first two jet precisions may give h times all n-digit base-q words with digits from 0 through m, where m≤q−1. The digit vector of each attainable size is unique. Traverse the attainable sizes in increasing order. A carry at zero-based digit j happens exactly m(m+1)^(n−j−1) times: the lower digits are full, the carried digit is one of 0,…,m−1, and the upper prefix is arbitrary. Its exact minimum edit cost is h[q^j + m(q^j−1)/(q−1)], attained at every carry by taking ordered subsets of the named blocks.

Thus the exact total edit is the sum of these products and division by (m+1)^n−1 gives the average. In the sparse capped case m<q−1, fixed q,m and growing n, the average is asymptotic to

    h·(q−1+m)/(q−1) · m/(q−m−1) · (q/(m+1))^n.

This follows by summing the geometric progression, and makes the average grow exponentially, not just the worst carry. When m=q−1, the geometric ratio becomes one and the exact total is h[2 n m (m+1)^(n−1) − ((m+1)^n−1)], linear-in-n average. For F4, D=4, full scalar freedom and precision two, the 26 moves comprise 18 edits of size 6, six of size 36 and two of size 156: total 636.