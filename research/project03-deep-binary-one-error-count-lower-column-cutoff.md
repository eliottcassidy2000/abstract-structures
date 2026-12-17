# At sharp height the deep binary one-error bank needs only q+1>5m−3

Let N=2^k q, k≥3, m=2^(k−2), g=3m, and b=q+1. The [deep binary exact-count theorem](https://github.com/eliottcassidy2000/abstract-structures/blob/af5be561286dc375c0d8bf7868222f6187d74b86/research/project03-one-error-deep-binary-times-large-odd-prime-exact-count.md) gave the optimum (g+4)b+3g−9 for b>6m−3. The same optimum holds for **b>5m−3** whenever the sharp-height upper bank is available, in particular for every prime q≥17, by the [six-column construction](https://github.com/eliottcassidy2000/abstract-structures/blob/706c6f634b69f205c6b469559e6722b58ecfcb41/research/project03-six-full-columns-at-height-from-prime-17.md). At depth four this now covers q=17 and 19 (moduli 272 and 304). The separate [depth-three theorem](https://github.com/eliottcassidy2000/abstract-structures/blob/b8d205c0f34408705e3eb88e4467f6a13fdaa939/research/project03-one-error-depth-three-all-odd-primes-from-five.md) goes down to q=5.

## Retain the exact number of pure leaves

Use the indexed-count inequality from the deep theorem. If t panels have only one pure leaf, f branches consist entirely of such panels, and p pure columns are used, the indexed count is at least
```
(g+t)b+(3−f)(2b−p−2)+p.
```
The pure leaves cost exactly 2g−t, not merely g. The other pure gates may be ignored in this lower bound. For f=0,1,2 minimize over p by taking p=b (for f=2 the expression is independent of p). Subtracting the proposed optimum gives
```
(t−f)b−t−g+3+2f.
```
For f=0, t≥1, this is at least b−g+2. For f=1 and 2, t≥fm, and the respective bounds at t=m and t=2m are (m−1)b−4m+5 and (2m−2)b−5m+7. For f=3 take p=0 in the bound; then t=g and the difference is (3m−4)b−6m+9. Each quantity is positive for m≥2 and b≥3m−1. Hence all 2g pure leaves are forced already at b≥3m−1 whenever the proposed upper bank is available. This does not on its own force the remaining pure separators.

## The actual bottleneck

After the pure leaves are forced, the simple-column argument in the deep theorem excludes at most 2m+g−3=5m−3 columns in any branch from being simple. Thus b>5m−3 suffices to produce the required witness column in every branch and charge m−1 pure separators per branch, giving the original exact count. The earlier threshold came from using a uniform lower bound for pure leaves, rather than charging each omitted pure leaf to its named forced cells over all columns. The argument concerns a finite read bank, not the arithmetic orbit being measured.
