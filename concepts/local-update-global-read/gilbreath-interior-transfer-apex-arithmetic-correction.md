# Correction: the unedited 1181 half-gap height is zero

In the [interior-transfer note](https://github.com/eliottcassidy2000/abstract-structures/blob/e219ce70af11077bdf45ecf55f7247d2b526e967/concepts/local-update-global-read/gilbreath-interior-transfer-fixed-gaps-versus-fixed-diagonal.md), the scalar replay exits at the `heights` check because the unedited folded height is **0**, not 1. The edited height is 2. Replace `fold(D,3)!==1` by `fold(D,3)!==0` in that check. The leading-apex comparison remains 1 versus 3, and the inverse label lists and exact two-skip budget are unchanged.
