# Interior Boolean gates kill high mixed orders

**Carrier:** a named CRT root and its prime-square divisors. **Mark:** the owner of each prime on either side of the shifted pair. **Move:** toggle whether the prime's square is removed from the complementary divisor. On a stable cell, every toggle is legal. The signed sum over the toggles is a mixed finite difference of the readout polynomial. Above its degree, that difference vanishes identically.

[The twin-prime application](https://github.com/eliottcassidy2000/math/blob/20e942593c2f76c2b745d30b6fda6eff08f83054/research/hardy-littlewood-chowla-squareful-interior-cancellation.md) has a quadratic log readout. Three toggles kill the stable cell; the one- and two-toggle values depend on the modulus alone, even though the stability test still needs the named root. Only then can one pool the roots. The power cut and the two named-factor caps define the unstable shell. Deleting even one Boolean vertex there can change zero into a nonzero value; the application exhibits this with 3²5²7².

Compare [missed interactions](../concepts/hidden-mixed-direction/README.md): a lower-order readout cannot detect a genuine higher-order move on the full cell, but clipping the cell can make that move visible. Here that distinction narrows a conditional analytic hypothesis; it does not establish the surviving Chowla estimate.
