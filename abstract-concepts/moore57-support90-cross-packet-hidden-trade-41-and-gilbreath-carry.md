# Hidden cross-packet changes require 41 packets of each sign

This is a comparison for the hypothetical 90-site mod-five equality layout, not a proof of existence or nonexistence. The [same-sign cycle fingerprints](https://github.com/eliottcassidy2000/math/blob/b5e18a762bf5725b0e0972831d57a312e0722dec/research/moore57-support90-packet-gram-local-cycle-fingerprints.md) and [two-sided grid compression](https://github.com/eliottcassidy2000/math/blob/d30883fce6a95cd924e81210dd31d4e77a91cbee/research/moore57-support90-cross-packet-and-grid-compression.md) keep the incidence marks on the 45 support sites of each sign. The compression of the cross-packet adjacency L is not injective on arbitrary matrices. Here we give a uniqueness threshold for binary packet graphs when both *separate named coverage banks* are fixed.

Let M and N be the 45 by 90 matrices of plus and minus five-packet support addresses. Assume two candidate completions use the same M,N, and give the same ML and LNᵀ, with L and L' their respective cross-packet matrices. The separate reads have a direct interpretation: for each opposite packet, the two-packet neighbors cover exactly the support addresses not covered by its five-packet neighbors, by the unique length-two route to an opposite-sign support site. Thus preserving those two named complement banks is sufficient. Preserving only MLNᵀ (or only packet degrees) is a weaker condition to which this proof does not apply.

## At least five deletions and five additions at every changed packet

The equation M(L−L')=0 says that the removed and inserted five-sets at any changed minus packet cover the same addresses. Within each family the sets are disjoint, by no four-cycles. One removed five-set meets each distinct inserted five-set in at most one point, again by no four-cycles. Its five addresses therefore need at least five inserted five-sets; cardinality on the two sides agrees. The equation (L−L')Nᵀ=0 gives the same conclusion at each changed plus packet. In particular the old cross degree is at least five on every changed packet. The exact signed relation says cross degree = same-sign degree + 3, so each changed packet has old internal same-sign degree at least two.

## Named pairs and the extra same-sign charge

Take the smaller changed bank to have k packets; the other has l≥k. Each changed packet on the other side selects at least ten unordered pairs via its removed neighbors. The selections are disjoint across centers (no four-cycle), and cannot use two packets with a common support site (also no four-cycle) or two adjacent packets (no triangle). Those two exclusions are disjoint, since adjacent vertices cannot have a common neighbor.

If t_i counts the changed packets containing support address i, then Σt_i=5k. The number of excluded common-support pairs is Σ C(t_i,2), bounded below by 45 C(q,2)+rq where 5k=45q+r and 0≤r<45. The [49-edge bound](https://github.com/eliottcassidy2000/abstract-structures/blob/fc7f36aeb5b34aaed383805ba6c02d6abcced111/abstract-concepts/moore57-mod-five-packet-edge-boundary-negative-source-pair-veto.md) excludes at least max(0,2k−49) additional pairs: the total same-sign degree on the k changed packets is at least 2k, and among at most 49 same-sign edges only the internal ones are counted twice. Therefore
```
10l ≤ C(k,2) − 45 C(q,2) − rq − max(0,2k−49).
```
For k=1,…,40 the right side is less than 10k. At k=40 it is 399, missing by one. Thus any hidden change needs **at least 41 packets on both shores**. With either shore fixed at 55 of its 90 named packets, L is unique. At k=41 the right side is 417, forcing l=41 and every removed degree to be five except for at most one six on each shore: degree six consumes five extra pair slots, seven consumes eleven. In particular a boundary trade would remove 205 or 206 edges, with equally many added. Existence of such a trade is not asserted.

## A Gilbreath carry read that likewise needs the separate banks

Write x_t for row t of the absolute-difference array on a nonnegative integer tape x₀, E for the forward shift, Δ=E−1, and ε_t(i)=1 when x_t(i+1)−x_t(i) is negative and odd, zero otherwise. Over Z/4, x_(t+1)=Δx_t+2ε_t. For a power of two h≥2 take the three marked reads x_h(i), x_h(i+h), and x_(2h)(i). Then
```
[x_h(i)+x_h(i+h)−x_(2h)(i)]/2
 = x₀(i+h/2)+x₀(i+3h/2)
   + Σ_(t=h)^(2h−1) [(1+E)^(2h−1−t) ε_t](i)     (mod 2).
```
The numerator is even. Indeed (1+E)^h=1+E^h mod 2, cancelling every comparison flag in the first h rows when the three reads are combined. The signed seed term follows from Δ^h=1+E^h+2E^(h/2) mod 4 and hence (1+E^h)Δ^h−Δ^(2h)=2E^(h/2)(1+E^h). The first congruence follows by repeated squaring starting at h=2. In the surviving sum only Pascal submask addresses contribute. For the prime half-gap seed this yields an exact half-time carry check; it does not bound or prescribe the late comparison flags and does not prove the conjecture. Tested 600 integer tapes across h=2,4,8,16,32,64.

## Archive connections

- [Bounded Toeplitz cluster census](https://github.com/eliottcassidy2000/math/blob/215959828ed9d954244bd4605cf939e975c7b000/05-knowledge/results/lrc_k8_caratheodory_toeplitz_exhaustive_kps.out): an extremal spectral read is distinct from reconstruction inside its fiber; the latter here needs two named coverage banks.
- [Ellipse six-colour extension](https://github.com/eliottcassidy2000/math/blob/215959828ed9d954244bd4605cf939e975c7b000/05-knowledge/results/conic_boundary_support_20261020j/README.md): control repeated common-neighbor contacts and retain named boundary lists. Here a valid pair budget needs both the common-support and same-sign-adjacency exclusions.
- [Palindrome family audit](https://github.com/eliottcassidy2000/math/blob/215959828ed9d954244bd4605cf939e975c7b000/05-knowledge/results/session174_palindrome_symmetry_20261103/palindromes/FAMILIES_AUDIT.md): a padded symmetric report need not be a valid canonical palindrome. Likewise the projected cross matrix does not itself certify a realizable packet graph, especially at the 41-by-41 boundary.

## Exact arithmetic check
```js
const choose2=x=>x*(x-1)/2;
const bound=k=>{
 const q=Math.floor(5*k/45), r=5*k%45;
 return choose2(k)-45*choose2(q)-r*q-Math.max(0,2*k-49);
};
for(let k=1;k<=40;k++)if(bound(k)>=10*k)throw Error(k);
if(bound(40)!==399||bound(41)!==417)throw Error("endpoint");
```
