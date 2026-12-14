# Square-sum 8 and 9 are different boundary observers

On the actual square-sum graph on 1 through 15, the Hamilton path has ends 8 and 9 and leaves one extra square chord, 1–3. Walsh/XOR evolution on the full graph is not the same as transport on the chosen path. Endpoint 8 sees the whole initial board in 15 single-bit readings. Endpoint 9 is blind to exactly the persistent four-label mode {1,6,8,10}. Without the chord, ordinary Dirichlet Rule 90 on the path is nilpotent in 15 ticks. With it the transfer denominator has a primitive period-15 quartic *squared*, giving eventual period 30, and an impulse travels from 8 to 9 in 11 ticks instead of 14.

The archive's reflection split identifies the marks; the Pascal observer prices which information survives. For longer synthetic paths using the same marked chord, the left endpoint is fully observable exactly when the length is not 1 mod 3 or 1 mod 5, while the right always has a one-bit blind spot. This illustrates why an unused path chord or a one-sided observation cannot be dropped automatically when studying dependencies in the difference triangle. It does not claim the actual prime wall has this extra arc.

[Proof, transfer polynomials, and replay](https://github.com/eliottcassidy2000/math/blob/2450c9a4ba91feb07265a15f709cacc68d77121d/research/square_sum_8_9_rule90_endpoint_observability_and_chord_20261214.md).
