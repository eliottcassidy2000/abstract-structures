# One unramified prime bit can read the full finite sign signal

Combine the [Kummer auxiliary sensor](https://github.com/eliottcassidy2000/math/blob/f8da614cd6d4df382662576710fd52f69ed3d66a/research/gilbreath-signed-shell-kummer-auxiliary-sensor.md), the [equal-drift pairing](https://github.com/eliottcassidy2000/math/blob/175ee1c4f7978cbf1febfd1f60a582caadf79f05/research/gilbreath-primorial-shell-exact-sign-readout.md), and the [free-pair growing register](https://github.com/eliottcassidy2000/math/blob/42a3d8a58b8fa43750cea98cef1b2ace17a7a024/research/gilbreath-shrinking-shell-growing-exponent-registers.md). The 3-adic bit remains the fixed detector. An auxiliary prime outside the support can be an **exact** detector too if it is allowed to depend on the maximum height. No bound on the size of this auxiliary prime is claimed.

Use the cheap normalization D=c·3^e ∏_(p≠3) p^(e_p), with positive exponents, and let the paired expensive set have e≥2. The unmatched face has e=1. Choose a sensor of order m coprime to the support, with every p≠3 killed and 3 of order m. Its single equality bit χ(D)=χ(3c) reads e≡1 mod m. For the shell below X, if 3^(m+1)c∏_(p≠3)p > X, there is no expensive drift in that residue class; the bit sees exactly the full total variation, at every placement with this upper bound and both populations defined. For example, m > log X/log 3 suffices in these normalizations. Chebotarev gives such a prime for each m, and m can be chosen within a bounded distance of any desired bound by taking an appropriate residue modulo the product of the support primes. No shell averaging or subtraction of main terms is used for exactness.

## The aliases die one at a time at macroscopic register order

Put T=log X and a=log 3. Suppose k≥3, and choose the surviving support's thin-shell exponent η>0 so hT^η→∞, 0<h≤1. Let f be the fraction of full sign total variation seen by the bit. For m=o(T) the free pair can be chosen away from 3, so (1−f)=(1+o(1))/m, as long as m→∞ or is fixed; excluding the face changes the relative error in the bulk alias count by O(m/T).

If am/T→λ>0 instead, then
```
(T/((k−1)a)) (1−f) → Σ_(j≥1) (1−jλ)_+^(k−2).
```
Indeed, by the exact mixture identity, 1−f is precisely the expensive probability of seeing the face's residue. Only e=1+jm with j≥1 can contribute. There are O(1) relevant j. The remaining k−1 exponents have residual height R_j=T−log c−a(1+jm); the usual shell law yields leading count h(R_j)_+^(k−2)/((k−2)!∏_(p≠3)log p). To justify endpoint truncation when R_j=o(T), apply the absolute error O(1+(R_j)_+^(k−2−η)) instead of a relative one; that slice is o(hT^(k−2)). Divide by the expensive count asymptotic to hT^(k−1)/((k−1)!∏_p log p). For λ>1 the bit is already exactly sharp; at λ=1 the limit alone is zero, while exactness is governed by the finite inequality above.

This reads the unmatched population and does not classify individual signs or count actual prime runs. The detector depends on height through its multiplicative order; the fixed mod-27 bit incurs no such growth.
