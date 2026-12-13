# Exact low spectrum of freely ordered folds

The [unrestricted chronology endpoints](https://github.com/eliottcassidy2000/math/commit/281740ab18bfed602dfef7a487e88d6c51ea5c21) identify the minimum and maximum. Let d be the least positive driver. Every absolute signed sum |x+Σ ε_a a| in [0,d] is attainable by a serial fold order, and every attainable height is such a signed sum. Thus one subset-sum table gives the entire low spectrum, including holes, not just its minimum.

For a named signed sum in that range, maintain the signed partial sum z, initially x. At z≠0, take a remaining positive driver whose assigned signed term opposes z, and at z=0 take either sign. After taking absolute values this is precisely a legal fold. If it stalls at z≠0 with positive terms left, all remaining signed terms have the same sign as z; the final absolute signed sum is then strictly greater than d, a contradiction. Use zeros anywhere. Conversely, each actual fold assigns a term opposite to the current signed partial sum, with either sign allowed at zero.

The uniform threshold is sharp. For initial x=ε>0 and a single driver d, d+ε is a signed value but not a serial output. For integer data, d+1 can therefore already fail. This is about freely ordered drivers, not an arithmetic permission to reorder consecutive prime gaps.
