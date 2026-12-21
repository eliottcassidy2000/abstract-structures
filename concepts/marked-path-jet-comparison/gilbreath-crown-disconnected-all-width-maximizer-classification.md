# Equality classification for the disconnected Gilbreath crown at every width

This extends [Littlewood's first-width classification](https://github.com/eliottcassidy2000/math/blob/d93eea220cdb34458e3fdadfda4b625f6065292f/research/littlewood-gilbreath-disconnected-all-palettes-star-charge.md) to every K, using the [off-tree four-cycle proof](https://github.com/eliottcassidy2000/abstract-structures/blob/eb2ee1943bc79b2e8e0d5188174ee9456e2be8a2/concepts/marked-path-jet-comparison/gilbreath-crown-both-disconnected-all-palettes-exact.md) of the capacity also obtained by [Kaczynski](https://github.com/eliottcassidy2000/math/blob/4cf3e58b8d183ac3666739ca72ea77f38dcfa144/research/gilbreath-crown-both-disconnected-full-palette-frontier.md). Use its notation m≥4, 3≤q≤m, T(z)=binomial(z+m−1,m−1), L=K−2(q−1)≥0, Q=q−2. Let S be the set of v in 0…L maximizing T(L−v)(T(v)+Q). Then every maximizing ordered closed rectangle is the live-singleton construction, with the nonzero width on its multiple-component shore assigned entirely to one component. The exact number of maximizing ordered closures is

    2 q binomial(m,q) Σ_{v∈S} (1 if v=0, else q−1).

For example m=q=5 gives ten maximizers at K=8, fifty at K=12 (v=0 and 1 tie, capacity 280), and forty at K=13 (v=2, capacity 630). Counts concern closed inventory sets, not individual choices of independent coordinates.

## Strictness below the width budget

With d=L−W≥1, concentrate component widths, and bound the two ranks by T(W_A)+e and T(W_B)+f with e≤f, e+f≤Q+d. If f≥Q, at most e+f−Q increments suffice to erase e and trim f to Q, one increment per erased unit. If at least one increment is used, it raises T by at least m−1>1 and gives strict inequality in the product (zero product cannot maximize). If no increment is needed, the unused width gives strict increase instead. If f<Q, one increment absorbs all e strictly, since e≤f<Q≤m−2. Hence a maximizer has W=L and N=q+1.

## Equality forces the entire marked board

Every off-tree edge touches a pure guard, so one shore has no more than one nonpure component. Call that shore A. Since a maximizer has positive rank, A has one nonpure component. The other shore B has at most q−1 components and its rank bound T(W_B)+Q is strict if it has fewer than q−1 components or loses even one rank from its ordinary size. Consequently A has exactly two components, one a pure point, and B has q−1 nonpure components. Two positive widths on B would make concentration strictly improve its bound since T has strictly increasing differences. Thus at most one B component has positive width.

Let the pure point have color 0. Its row in the component matrix is constant color 0. Every B component must have a different color on its edge to A's nonpure component: a repetition would share the same signature. None of these other colors is 0, since that would give a non-star color-0 class (q−1≥2). Index the distinct colors by i=1,…,q−1.

The rainbow tree uses all q−1 edges of the nonpure row and one edge of the pure row. Every B component has lower coordinate exactly one in color 0: this is an unused incident coordinate on off-tree edges and follows by zero excess at the tree edge. Saturation leaves no mass on any unnamed color. Thus if its width is v_i, its other lower coordinate is K−v_i−1 in color i. Zero excess on the i-edge now fixes coordinate i of the nonpure A component at v_i+2. This reconstructs exactly Euler's lower-bound shape and all its sizes. Conversely that construction attains equality at each v in S.

Choose the palette, its pure color, an ordered orientation, and (when v>0) one live color to carry that width. The resulting closures are distinct: their pure point names the orientation and color, then the named thresholds and widths recover the choices. Even for q=3 the pure point distinguishes the two orientations.

This is an equality theorem for the finite tensor model. No bound on the absolute sizes or adjacency of prime gaps follows.
