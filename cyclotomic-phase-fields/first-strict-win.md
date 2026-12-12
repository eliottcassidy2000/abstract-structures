# First strict win along one nested digit address

The fixed-depth [strict-win frequency](https://github.com/eliottcassidy2000/math/blob/03b25b5b64af1d4d377b48877d5ded1b7166c477/05-knowledge/results/four_orbit_gaussian_heat_minimum_and_repunit_shapes_20261212.md#when-the-coupled-rail-wins-and-how-often) is not the waiting-time law. Reveal an infinite independent uniform base-p digit address from left to right. Each prefix is a cutoff (add 1 to its integer value). Let τ be the first depth at which the two band counts agree and are positive. Then τ is almost surely finite, has infinite mean, and
```
Pr(τ>L) ~ 2 sqrt((p+1)/(π(p−1)L)).
```

## Exact generating function

Put ρ=1/p and a=(1−ρ)/4. The three types (+,−,0) of the running digit sum form a Markov chain with transition ρI+(1−ρ)1·(1/4,1/4,1/2), starting in type 0. The first nonzero type takes a geometrically distributed number of steps with generating function W(z)=2az/(1−(1−2a)z). After the first sign, sum sign increments and skip zero types while charging their raw duration. The discounted same-sign and opposite-sign probabilities of the next nonzero step are
```
d=z(ρ+a)+2a²z²/(1−(1−2a)z),
e=za+2a²z²/(1−(1−2a)z).
```
For 0<z<1 take the smaller positive root r of d(r+r⁻¹)=1+d²−e². Then
```
E[z^τ] = W(z) e/(1−dr).
```
Indeed after the first plus, start at height 1 and heading plus; the minus case is its reflection. The discounted first-hit functions on x≥1 satisfy F₊(x)=d F₊(x+1)+e F₋(x−1), F₋(x)=e F₊(x+1)+d F₋(x−1), with F₋(0)=1. The bounded solution has F₋(x)=rˣ and F₊(x)=r^(x−1)e/(1−dr). Uniqueness follows from contraction since d+e<1.

At z=1 the two weights become d₀=(1+ρ)/2 and e₀=(1−ρ)/2. The next nonzero observation has mean duration 1+2a/(2a)=2, so 1−d−e∼2(1−z). The root equation gives (1−r)²/r=(1−d−e)(1−d+e)/d. Therefore 1−E[z^τ]∼2 sqrt((1+ρ)/(1−ρ)) sqrt(1−z). The monotone power-series Tauberian theorem applied to (1−E[z^τ])/(1−z)=Σ Pr(τ>L) z^L yields the claimed tail (Γ(1/2)=sqrt(π)).

In fact there are almost surely infinitely many strict wins on one random nested address. At every return to zero after a nonzero step the residual return problem starts with one of two equivalent signs, and the same discounted kernel gives another return almost surely. Their mean recurrence time is infinite. This is not a statement about every deterministic address: repeating the digit zero never visits either band.