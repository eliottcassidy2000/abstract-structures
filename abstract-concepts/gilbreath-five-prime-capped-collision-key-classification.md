# Only 48 signed-step keys can carry a five-prime cap collision

For p residues modulo 2m with 4|m and m≥8, the four half-gap residues have three signed differences x,y,z modulo m. The [five-prime collision](https://github.com/eliottcassidy2000/math/commit/4d9b19e6e942f69c69c9c9091655beb768c294bc) is algebraically possible with both caps if and only if 2y≡±2 and one endpoint step belongs to {±y}, the other to {±y,±(y−2),±(y+2)}. The middle step has four possible classes, each allowing twelve endpoint pairs. Formal lifts achieve both apices by changing one outer half-gap and reversing only one live odd comparison.

The filter drops every other residue key before any prime matching and is complete over positive integer gap lifts. It does not guarantee that surviving keys have actual prime representatives: distinct ordered residue keys, an admissible CRT template and actual consecutive prime windows are separate claims. This is an exact finite search reduction, not a prime-3 apex theorem.

[Proof and 19,392 exact residue checks](https://github.com/eliottcassidy2000/math/blob/07d88b11ac946e49fb86a1d6a9e57e37bdb540c9/research/gilbreath_five_prime_collision_exact_residue_key_filter.md).
