# 17/9 aligned paired macro return
Definition: x=9z,y=17z; A(z)=9z/8 on residue 0 mod8, B(z)=(81z+1)/64 on residue 15 mod64.
Preserved data: two exact macro digits, affine lift of each cylinder to its current integer state, all positive singleton inputs.
Loss / sidecar: Fibonacci occupancy and abstract recurrent branching need not have positive integer seeds. Actual value sidecar and positivity are essential.
Proof move: lift each branch residue, prune only if no positive seed below bound; singleton exact replay excludes all z≤8^32. Consecutive A requires 8^a|z and B requires 64^b|(17z+1), yielding moving-height rather than absolute run caps.
Typed bridge: [integer multiplier sieve](https://github.com/eliottcassidy2000/math/commit/42eecd2baf59f5f2b03fa7d8c7abe3ce61093272), [sum carry](https://github.com/eliottcassidy2000/math/commit/69348cfee340591a5e0c1dfc9a14dfa448c1d635), [fractional base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354). Companion 8z is one step behind 9z, and their sum is 17z. Real normalized fractional arcs are an exact necessary condition.
Next test: integer-specific exclusion of infinite nonperiodic return words; finite height not universal.

Source proof: https://github.com/eliottcassidy2000/math/commit/ac4365321b17ca7df72e2cb3b5c46fa2522ef4c1
