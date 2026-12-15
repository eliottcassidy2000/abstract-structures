# Witt depth shifts and fixed Collatz branches: which reads detect transport?

**Look up by operation:** changing a coordinate, transporting the same input, depth shift, specialization, ramified precision, Frobenius, inverse Syracuse, ternary register.

[Source trace and proofs](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e1ea741b298deca7a4405ea0c20a8a2968829941/notes/frobenius-depth-probe-exact-field-and-jet-threshold.md).

- **Witt / rational abc:** the original elimination induction composes universal polynomial lifts. Terminal evaluation of the bottom lift on integer Witt inputs, by contrast, factors through prime-field coordinates and sees no Frobenius depth. Do not infer that a source map can be replaced from agreement at the terminal read.
- **Exact detector:** on F_(p^r)[ε]/(ε^L), the a-th and b-th Frobenius powers (a<b) agree iff r divides b−a and L≤p^a. Constants detect the field period, ε detects nilpotent depth. For arbitrary univariate polynomials the exact vanishing ideal is ((X^(p^r)−X)^L).
- **Collatz comparison:** a fixed inverse word of t odd steps maps its one admissible ternary class mod 3^(t+n) bijectively to the n-digit output. The last input digit is visible, unlike the Witt terminal read. This is a statement about a prescribed word, not a bound on finding a short positive route to a desired target.
- **Next test:** retain a source-declared polynomial relation before specialization and ask for its actual arithmetic image at each place. Separate evidence of composition at one place from evidence of coherence across places. A collection of local visibility tests is not absolute descent.
