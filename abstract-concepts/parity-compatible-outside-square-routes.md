# Parity-compatible outside square routes

Start with the [exit/return distinction](https://github.com/eliottcassidy2000/abstract-structures/blob/d1745f2f7a4965ee6da9c1ba3fa7d805d4380ab5/abstract-concepts/first-exit-first-return-shared-contact-register.md) and [Hadamard's unrestricted relay](https://github.com/eliottcassidy2000/math/commit/91f3822f0a3562f2aec359e05434d1bc6428d019).

**Exact transport.** A frozen bank of odd positive labels has the mod-four bipartition. Any marked opposite-side pair can be joined by a new induced three-edge path on odd labels; any same-side pair by a new induced four-edge path. The common-contact cutoff removes old incidences for the first and last relay labels. In the same-side case the two assigned square sums reduce the middle label to a linear or a quadratic polynomial in the chosen even root, and square hits against each forbidden old port have density zero. Freeze the resulting path and iterate.

**Control.** In the frozen first-25-prime bank the route 67–333–343–441–43 touches no other bank label. A two-edge route is impossible (the gap is 24, not a difference of even squares), so four is optimal for positive odd integer relays in this example. Composite relays do not certify a prime path, and fixed prime marks are not moved.

[Full construction](https://github.com/eliottcassidy2000/math/commit/eafc962e1c77983a85f7e3be03ef7cce6ae9da39).