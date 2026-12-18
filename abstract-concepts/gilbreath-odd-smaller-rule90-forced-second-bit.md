# One physical comparison bit per mixed-parity gate lifts Rule 90 mod 4

This is the marked lift missing from the [two-color Pascal bank](https://github.com/eliottcassidy2000/math/blob/69a32f332c5fa79a474171037948cb05b1748899/research/gilbreath-pascal-two-color-cut-certificate.md) and the [actual prime-residue ambiguity](./gilbreath-prime-mod8-input-mod4-apex-blindness.md). It is also a subtraction/marked-height distinction parallel to the [Collatz suffix-gap charge](./collatz-gap-chain-in-band-suffix-charge.md).

Let G_t(i) be row t after taking adjacent absolute differences of nonnegative integer half-gaps. Write P_t for the low bit and H_t for the second bit. For adjacent inputs a,b define E_t(i)=1 just if their parities differ and the odd input is the smaller. With A=1+shift over F₂, direct reduction modulo four gives

    P_(t+1) = A P_t,
    H_(t+1) = A H_t + E_t.

Indeed with equal parities, the absolute difference is even and its second bit is the XOR of the input second bits. With unequal parities subtract the even input from the odd first; this signed result has the same second-bit XOR, and negating an odd integer toggles exactly that bit mod 4. Thus the only extra data are active Rule 90 comparisons and which side is smaller. There is no sign read at an equal-parity gate.

For a named apex after d steps at i, the exact correction to the unforced Pascal read of the input second bits is

    XOR_{t=0}^{d−1} XOR_{j ⊆ (d−1−t)} E_t(i+j),

where subset means binary submask. This follows by iterating the second-bit update and factoring A^r as the product of (1+shift^(2^a)) over set bits a of r. Thus a single apex needs only the named odd-smaller gates in its backwards Pascal light cone. Two redundant palettes of the input reads do not by themselves make either palette robust to missing comparison marks.

## Actual prime check and the exact remaining gap

Start the half-gap tape at (5−3)/2 and use 4,097 half-gaps through prime 38,917. Checked every gate of the truncated triangle against the two-bit update; 10,638 gates were active and odd-smaller. For d=1,2,4,...,4096, the correction bits at the left apex were

    0 1 1 0 1 0 1 1 0 1 0 1 1.

Here the second bit of the actual left half-gap apex is zero at each tested depth. At eight of these thirteen depths the correction is one, so the source-only Pascal read gives the wrong second bit. This is a correction on actual prime data, not a synthetic comparison defect or an extrapolated pattern.

To connect to the real prime-2 wall, if its current leading value is 1, the next value remains 1 exactly when the current left interior half-gap is 0 or 1. The new observer detects a first violation of value 2 or 3 modulo four. A separate magnitude certificate is necessary for values 0 or 1 modulo four above 1. In fact for any depth d≥1 and any positive M divisible by four, compare the two synthetic width-(d+1) tapes consisting entirely of ones except that the second tape's final entry is 1+M. They have identical inputs mod M and identical **complete** comparison ledger E (all zero). After one step the second tape is zero except for a rightmost M; the first is all zero. The right spike reaches the left boundary at depth d, and not earlier. The two exact integer apices then differ by M, with the prime-2-style wall test succeeding on one and failing on the other. This is a sharp separation of residue lifting from first-hit certification on arbitrary tapes; it does not realize prime data.

Next obligation: combine the actual odd-smaller correction with a height bound at precisely the first candidate violation, rather than trying to infer all heights from a fixed residue precision.
