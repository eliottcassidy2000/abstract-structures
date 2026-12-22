# Exact one-erasure affine-plane cover cost for every finite field and every number of directions

2026-12-22. Closes the live-budget question left open by the clean prime-power counterfamilies in [Euler](https://github.com/eliottcassidy2000/math/blob/bc4af668d2d793dac553be6cd2cf334c7287a95f/research/euler-affine-nonprime-four-direction-quotient-counterfamily.md), [Heraclitus](https://github.com/eliottcassidy2000/math/blob/530b8ab87db89586723f69dc083179c5ed93bc87/research/heraclitus-affine-four-direction-prime-power-quotient-and-order-nine.md), and [Cauchy's last-line obstruction for selected coset families](https://github.com/eliottcassidy2000/math/blob/bdfbddf7630119007bb899f1b3ca2320eb92ac4d/research/cauchy-affine-prime-power-coset-omissions-last-line-erasure-obstruction.md). The new remainder argument proves the last-line bound universally, including **ALL numbers of directions**, not merely m=b+2.

## Theorem

Choose m distinct line directions of AG(2,q), q any prime power, and require each of its q² points to be covered b times, where 1≤b<m≤q+1. Read distinct named physical lines; an adaptive adversary may announce one erasure on a query. The exact worst-case number of successful reads is

    G=(b+1)q-1.

The corresponding successful-plus-erased attempt bound is (b+1)q. The result holds against an adaptive erasure (not an oblivious randomized-fault model). It is a marked incidence theorem, not a general Jordan partition or Erdős conjecture.

### Stronger clean-cover lemma

For ANY clean b-fold cover of N lines, call a selected line essential if it contains a point of coverage exactly b. Every essential line contains at least

    (b+1)q-N

such points (the inequality is void if the right side is nonpositive).

Proof. Omit all unselected lines from the m chosen directions. Let k=m-b; no point is incident with more than k omitted lines. Fix a selected essential line in direction i, and let A_i be its omitted parallel labels of size a. Let the total omitted lines in other directions be K=mq-N-a. Choose affine coordinates so that the lines in direction i are x=u, and all remaining directions have forms y=c_j x+v (distinct slopes, including c_j=0 if necessary). The omitted intersections with x=u are the roots of the monic product

    F(u,Z)=∏_(j≠i) ∏_(v∈A_j) (Z-c_j u-v),

of Z-degree K and total degree K over F_q. Let H(Z)=(Z^q-Z)^(k-1), degree L=(k-1)q. On each of the a omitted lines x=u, at most k-1 other omissions can meet at a point, so F(u,Z) divides H(Z). If a>0 this also gives K≤L.

Divide H by monic F over F_q[u][Z]:

    H=Q F + Rem,   deg_Z Rem<K.

The total degree of the remainder is at most L: every monic division step preserves this bound since F has total degree K. For every u∈A_i, specialized division has zero remainder. The coefficient of Z^j in Rem is a polynomial in u of degree ≤L-j, vanishing at a distinct u's. Whenever j>L-a its degree is strictly smaller than a, so it is identically zero. Hence

    deg_Z Rem ≤ L-a.

At the essential selected line u=u0, let r count the points with exactly k omissions (and therefore exactly b selected lines). This is positive. The specialized F(u0,Z) has each root multiplicity ≤k and exactly r roots of multiplicity k. Consequently gcd(F(u0,Z),H) has degree K-r and divides the nonzero specialized remainder. Nonzero follows because F has a root of multiplicity k while H has multiplicity k-1 at every field point. Thus

    K-r ≤ L-a,
    r ≥ K+a-L = (b+1)q-N.

If a=0, direct incidence counting gives K≤(k-1)q+r, the same bound. If k=1 and a>0, K=0 so such an essential selected line cannot occur; the a=0 counting case still applies. No characteristic restriction arises: polynomial division and root multiplicities replace the rational-primitive obstruction from the earlier prime-field argument.

### Turn the lemma into an online lower bound

Follow any strategy along its all-success trajectory until its first clean b-cover, containing N lines. If N≥(b+1)q-1 already, the claimed lower bound follows unless the adversary insists on a failure, in which case it may erase the final query as below. The last queried line is essential, because otherwise the previous prefix was already a b-cover. Erase this last query. At least r points on that line now lack one unit of coverage. Every other physical line intersects this line in at most one point, and re-reading the erased line is forbidden. Thus at least r further successful reads are required. The total is ≥N-1+r≥(b+1)q-1. The argument also applies if N is large, since r≥1. The erasure can be chosen online from the actual first-cover prefix by inspecting whether the next proposed line would complete the cover.

Upper bound: query b complete parallel classes. If one line fails, query a complete unused direction: its q lines meet the missing line once each. Exactly bq-1+q successful reads suffice. If no failure, bq suffice. This proves equality.

In particular, inexpensive prime-power clean covers are not counterexamples to the live law. They necessarily contain many critical points on every essential last queried line. For q=27,b=2, all four-direction quotient examples still need 80 successes in the worst case. For q=9, every b and number of available directions have the same serial bound (e.g. b=2 gives 26 successes). The proof works even for all q+1 directions.

## Exact finite replay

Enumerated all line subsets of the full affine planes q=2,3,4, thereby including every allowed subfamily of named directions. For each nontrivial exact minimum coverage b and positive bound, checked each essential line individually. Total 25,893 clean covers and 213,862 essential-line incidences, of which 124,878 attain equality. (Counts are 28,641,25224 covers and 78,3324,210460 incidences respectively.)

```js
function pop(x){x-=(x>>>1)&0x55555555;x=(x&0x33333333)+((x>>>2)&0x33333333);return (((x+(x>>>4))&0x0f0f0f0f)*0x01010101)>>>24}
let allC=0,allE=0,allT=0;
for(let q of [2,3,4]){let add=(a,b)=>q===4?a^b:(a+b)%q,mul=(a,b)=>{if(q!==4)return a*b%q;let r=0;while(b){if(b&1)r^=a;b>>=1;a<<=1;if(a&4)a^=7}return r},neg=a=>q===4?a:(q-a)%q;let pts=[];for(let x=0;x<q;x++)for(let y=0;y<q;y++){let s=1<<x;for(let t=0;t<q;t++)s|=1<<(q*(t+1)+add(y,neg(mul(t,x))));pts.push(s)}let n=q*(q+1),checks=0,ess=0,tight=0;for(let M=0;M<2**n;M++){let b=q+1,N=pop(M),critical=Array(n).fill(0);for(let s of pts)b=Math.min(b,pop(s&M));if(b===0||b===q+1)continue;let B=(b+1)*q-N;if(B<=0)continue;for(let s of pts)if(pop(s&M)===b){let S=s&M;while(S){let i=31-Math.clz32(S&-S);critical[i]++;S&=S-1}}for(let i=0;i<n;i++)if(critical[i]){ess++;if(critical[i]<B)throw Error("counterexample");if(critical[i]===B)tight++}checks++}allC+=checks;allE+=ess;allT+=tight}
if(allC!==25893||allE!==213862||allT!==124878)throw Error("census");
```

Three fresh archive routes:
- [May projection defects and negative space](https://github.com/eliottcassidy2000/math/blob/651c04b83728bef1bfc5593ea9c71f06374fbc62/07-reflections/projection-defects-and-negative-space.md) separates coincident visible quotient counts from a named obstruction. Here the nonzero polynomial remainder retains the precisely missing multiplicity rather than merely the total omitted count.
- [June unit spines as traceable sections](https://github.com/eliottcassidy2000/math/blob/651c04b83728bef1bfc5593ea9c71f06374fbc62/07-reflections/unit-spines-as-traceable-sections-s628.md) distinguishes a static graph carrier from a legal path through its layers. Here cheap clean covers by themselves do not bound the chronological adversarial first-cover path.
- [June tile-address recurrence S57](https://github.com/eliottcassidy2000/math/blob/651c04b83728bef1bfc5593ea9c71f06374fbc62/07-reflections/tile-address-recurrence-codex-s57.md) retains both strip and crossing coordinates so the quotient does not lose the named free tile. Here the two coordinates u,Z of the remainder retain simultaneously a chosen physical line and every critical point on it.

This is stronger than the prime-field all-m=b+2 bound and survives all extension fields, all cross-ratios, and all direction counts for one announced erasure.
