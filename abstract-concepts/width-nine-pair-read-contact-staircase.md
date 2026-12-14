# Width-nine pair reads have an exact contact staircase

[Proof](https://github.com/eliottcassidy2000/math/blob/c637abdbc0f5117505b33f5ef8a6ca595c1bcd45/research/gilbreath_width9_all_contact_thresholds_two_twist_rails_20261214.md): for the inverse stencil (1+z)^9 over F₂, a free comparison component with k positions creates at most 4k contacts. Detection through t≥4 therefore needs free components of size at least h=floor(t/4)+1 and density at least (h−1)/h, even on an adaptive all-zero branch.

A guarded rail bank attains this bound for all fixed h. Retain two phase types, identity and multiplication by 3 within blocks of sixteen. A weight-two inverse on the identity rail forces at least ten on the twisted rail; in the reverse direction it forces at least six. Giving the identity group the larger size when h is odd makes the minimum hidden weight exactly 4h. This sharp asymmetric pair bound is stronger than merely forbidding two simultaneous weight-two returns.

The comparison density changes at contact counts 4,8,12,… . The certificate is about a binary sparse-contact model, not a count of contacts in an actual prime-gap cone.

## Exact cyclic formula at general two-digit widths

[The wider calculation](https://github.com/eliottcassidy2000/math/blob/dd67ee6ffb39072533c912a1d672eebebc0fe7d8/research/gilbreath_two_digit_twist_exact_return_and_density_20261214.md) compresses to the (2B/A)-cycle for width B+A. For multiplier a, the least return weight on a weight-two payload is twice the shorter cyclic distance of a⁻¹. After the first half-block shift each column is a contiguous run. Counting column boundaries proves the lower bound, and a choice of an unwrapped source half gives equality. This extends the complete sharp staircase to B/A≥8, with an even-h subfamily also covered at ratio four.
