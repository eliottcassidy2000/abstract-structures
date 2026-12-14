# The endpoint Pascal pulse spends a linear budget

Compare [Hadamard's dominant-gap impulse on consecutive primes](https://github.com/eliottcassidy2000/math/blob/77b29549cf5a3e5948af00b58cc9dbf18b7a59a3/research/hadamard_gilbreath_pintz_prime_pulse_fibonacci_defect_20261214.md). The general interior estimate is Fibonacci; at an endpoint, the pulse instead pays a sum of actual cold edge heights. There is no feedback from the hot edge into its cold drivers.

Let an unsigned difference triangle start with a rightmost pulse M and r preceding inputs b_0,...,b_(r−1) in [0,B]. Write c_j for the rightmost value in row j of the cold triangle obtained from the b's alone, starting at j=0. Let h_j be the rightmost value of the full board. Exactly,

    h_0=M,  h_(j+1)=|h_j−c_j|.

Every c_j is at most B. Through r steps the hot parent wins strictly at each fold if and only if

    M > sum_(j=0)^(r−1) c_j.

Under that condition the last height is M minus the displayed sum. The equality case ties at the first depth where the cumulative sum catches up to M; no sign pass beyond that depth is implied. This is a full ordered section, not merely a bit or upper estimate.

The uniform threshold rB is optimal on the closed cube. Take b_i in {0,B}. In units of B the recurrence on the cold board equals neighboring XOR. The vector of cold edge values is an invertible linear image of the binary input in reverse order: its depth-j row reads the last j+1 bits with a unit coefficient on the newest bit. In fact a single B at the rightmost cold input and zeros elsewhere gives c_j=B at every depth. Thus any desired cold edge word in {0,B}^r can be prescribed, independently of the fixed endpoint pulse. For real inputs required strictly positive, the same supremum follows by perturbing the zeros and continuity.

At the terminal endpoint of a fixed consecutive-prime window, Pintz as used in the linked impulse theorem can exceed any chosen linear budget. Its consequence here is a fully specified chain of r strict wins at one edge, plus an exact formula for the surviving height; it does not prescribe signs in the cold triangle or control an unbounded prime-3 prefix. Reflection gives the left-endpoint case.
