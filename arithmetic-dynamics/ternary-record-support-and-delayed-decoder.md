# Ternary record support versus delayed symbolic decoder

Carrier: maps φ_a(R)=d+p2^(−a)R on d+pZ_p, read mod p^(k+1) after k letters. Aliases: exponent class alphabet, record-cocycle inverse, one-trit delay, nonexcluded residue support.

Operation: peel a last exponent digit, multiply (R−d)/p by 2^a. If exponents have distinct powers mod p the full word decodes; if all have the same mod-p power but distinct powers mod p², every nonempty earlier record has a fixed second digit and the last k−1 letters decode, oldest invisible. Full support {(R−d)/p unit} at all depths is a different property: it requires order_p²(2)=p(p−1) and two distinct p² lifts per mod-p exponent class. Minimum alphabet 2(p−1). At p=3, {1,2} is injective and sparse; {1,2,3,4} saturates but is noninjective; {1,3} is delayed.

Preserves: exact p-adic residue and terminal letter order in separated alphabets. Forgets: oldest slot for delayed code, multiplicity for saturated code, ordinary size/height for all codes. Arbitrary finite words physically realizable; infinite word need not be realized by an ordinary positive integer. 

Sources: [Plasma L169 plus exact decoder/saturation proof](https://github.com/eliottcassidy2000/each-problem/commit/f768da924a35be4a06b9cd67b4f817e461891dac), [peer feedback Haar weighting and posterior entropy](https://github.com/eliottcassidy2000/each-problem/commit/333152ad7b72e7b74b0c5a170e0c5cbad49df132). Useful next test: minimal alphabet for exact IID Haar at other primes, distinct from support saturation.