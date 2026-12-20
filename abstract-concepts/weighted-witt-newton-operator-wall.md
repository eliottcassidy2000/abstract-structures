# Weighted Witt–Newton operator wall

Carrier: the strict weighted truncation of the Witt-coordinate polynomial ring over a field of characteristic p. Marks: one integer stride per lane, its truncation depth, and the global weight cap. A forward difference by p^a in lane depth d costs p^(a+1−d). The algebra has a basis of difference monomials below the global wall and below the lane periods.

Operation and inverse read: use digit polynomials for binomial functions on the integer orbit, then take named finite differences at zero. Each test selects a single operator basis coefficient. The model forgets integral lifts and cross-prime gluing. Test two depth/stride pairs with the same cost but different parameter maps before inferring an integral object.

[Source and proof](https://github.com/eliottcassidy2000/absolute-shtuka/blob/58bf51f920fbef151f970d15f55d48a944681a7b/research/heraclitus-project11-witt-translation-newton-annihilator.md)
