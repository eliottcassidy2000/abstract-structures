# Last-digit CRT packet guard

For a marked CRT prefix r mod W, precompute admissibility bitsets on the final lift digit k for each residue r mod p. Intersect guards on that same k before materializing the physical start r+Wk. In the length-85 cap-291 census the method cuts 20,641,000 bounded CRT candidates to 480 at the scalar stage, and then zero, giving actual length at most 84 through 10²⁰.

[Proof and replay](https://github.com/eliottcassidy2000/math/blob/4a819e5f06f7eb0b8b90b2eee17ee7998fa57475/research/gilbreath-cap291-last-digit-crt-packets-actual-upper84.md).
