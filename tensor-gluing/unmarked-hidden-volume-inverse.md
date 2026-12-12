# Global hidden volume becomes an exact inverse by adding one marked test port

The [precision inverse](hidden-depth-precision-inverse.md) uses the largest target row. One can instead use only global hidden-volume measurements on two nearly identical registered banks. Add one fixed port in the tame sector (wild depth 0), with that port identified but all original ports left unmarked. This is a finite comparison experiment; the same sector can be treated after tame splitting.

With original multiplicities m_d and maximum depth b, let L_k and L'_k be the log-residue-field volumes of the first hidden ideal at precision p^k on the original and augmented banks. Then
```
L'_k−L_k = Σ_d m_d min(k,d).
```
The old-to-old blocks are unchanged. A map from the new depth-zero source to an old depth-d target has only cutoff h=0, of multiplicity one, and its digit length is min(k,d) by the [clipped law](https://github.com/eliottcassidy2000/math/commit/88bf9cc9de6400a4ef86a4b2a0355b34cdf238b3). Any block into the new target has no surviving digit, including its self-block. Since independent blocks add their log sizes, this proves the identity.

The first differences in k are the tail counts Σ_(d≥k)m_d. Second differences therefore recover every positive depth multiplicity. Subtract the corresponding Σ_(d>0)m_d p^d from the original ambient size to recover m_0. Unlike a max-row measurement, this is a genuine two-run scalar-volume inverse. It requires the ability to attach one test port, not access to a labeled original decomposition.

For a complete composite bank one can add a single orbit of prime-to-p order e and apply this argument in its primitive-e tame sector: each irreducible factor there contributes exactly one depth-zero port over its own residue field. Repeat for the available orders and invert by divisibility as in the [marked inverse](hidden-power-multiplicity-inverse.md). This is the gluing analogue of taking a directional derivative of a quadratic budget. The quadratic old–old term cancels, revealing exactly one linear Ferrers profile. No inverse of the untreated scalar volumes is assumed.
