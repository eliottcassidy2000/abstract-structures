# Three physical marks for the four-prime veto, and a density bound for actual dilated runs

The [minimum signed prime banks](https://github.com/eliottcassidy2000/abstract-structures/blob/f526166ae899e96aaec6a9904edf939920e04f74/abstract-concepts/gilbreath-eight-window-shortest-signed-prime-certificates.md) say which tests force failure; they do not specify the minimum number of physical choice coordinates one needs to inspect. Separately, the [sharp dilation theorem](https://github.com/eliottcassidy2000/math/blob/c0446809c23abca05578602d5808747b2b9efdc0/research/weil-gilbreath-hub-sharp-exponential-dilation.md) gives a local lower bound on scale; it does not by itself count actual starts. These are two different ways to retain a named witness instead of averaging it away.

## Marked read budgets in the eight-return wheel

Number the 40 choice blocks consecutively, starting at 1. For a fixed signed bank and one coherent phase per prime, intersect the retained digit sets at each coordinate. The phase tuple is impossible iff at least one intersection is empty. A set of coordinates certifies the bank precisely when it intersects the set of failed coordinates for **every** phase tuple. Two full or short phase clocks may be combined only after their shared physical coordinates are aligned.

| Window length, start slot | Signed bank | Conflict per phase tuple, in phase order | Unique smallest read set |
|---|---|---|---|
| 4, 1 | 383, −151 | 5 | {5} |
| 4, 4 | 211, −151 | 22 | {22} |
| 4, 5 | 211, −157, −167 | 22; 32 | {22,32} |
| 5, 1 | 211, 311, −137, −199 | 21; 1; 1; 9 | **{1,9,21}** |
| 5, 4 | 383, −149 | 37 | {37} |
| 5, 4 | 251, −137 | 30 | {30} |

Each displayed conflict is the *only* empty coordinate in that phase tuple. Thus every distinct named coordinate in the corresponding row is obligatory, not just sufficient. The four-prime five-prefix veto has four phase tuples but exactly three necessary physical reads; the tests and their read budget are distinct resources. This is the fixed-bank model, not a minimization over larger prime banks with alternative read sets.

Replay, with `O` and `gen` from the [exact phase diagram](https://github.com/eliottcassidy2000/abstract-structures/blob/d69f965c4f0ed58cd8f12fd959b2c9145ee725ba/abstract-concepts/gilbreath-hub-decision-diagram-five-seven-eight.md): run the following as a function body.

```js
const D=[3,3,2,2,3],digits=O.map((_,w)=>D.map((d,k)=>Math.floor(w/D.slice(k+1).reduce((x,y)=>x*y,1))%d));
function mark(X){return X.flatMap(S=>D.map((d,k)=>S.reduce((v,w)=>v|(1<<digits[w][k]),0))); }
const gen8=gen(8),test=(n,j,bank)=>{
 const short=gen(n),h=bank.map(p=>(p>0?gen8:short).find(x=>x.p===Math.abs(p)).H.map(x=>{const a=mark(x);return p>0?a:[...Array(5*j).fill(7),...a,...Array(5*(8-n-j)).fill(7)];}));
 const hit=[],go=(i,a)=>{if(i===h.length){hit.push(a.flatMap((x,j)=>x?[]:[j+1]));return;}for(const v of h[i])go(i+1,a.map((x,j)=>x&v[j]));};go(0,Array(40).fill(7));
 const M=[];const add=(A)=>{if(hit.every(H=>H.some(c=>A.includes(c))))M.push(A);};const U=[...new Set(hit.flat())].sort((a,b)=>a-b);
 for(let k=1;!M.length&&k<=U.length;k++){function f(i,Q){if(Q.length===k){add(Q);return;}for(let j=i;j<U.length;j++)f(j+1,[...Q,U[j]]);}f(0,[]);}
 return [n,j+1,bank,h.map(x=>x.length),hit,M];
};
return [[4,0,[383,-151]],[4,3,[211,-151]],[4,4,[211,-157,-167]],[5,0,[211,311,-137,-199]],[5,3,[383,-149]],[5,3,[251,-137]]].map(x=>test(...x));
```

## An unconditional rarity bound for actual consecutive-prime runs of this dilated shape

Let N_m(X) count distinct first primes of consecutive-prime intervals wholly in [2,X] whose offsets are a positive integral dilation of some m-return cap-291 hub tape. Allow the dilation and word to vary with the start. Set B=180m+1 and let F_m be the compulsory prime product of the [dilation theorem](https://github.com/eliottcassidy2000/math/blob/c0446809c23abca05578602d5808747b2b9efdc0/research/weil-gilbreath-hub-sharp-exponential-dilation.md), whose proven rate is
`log F_m=(kappa+o(1))m`, with `kappa=29.33976973604…`. Then
```
N_m(X) <= pi(B) + X/(18 F_m).
```
Indeed, if the first prime exceeds B, every endpoint exceeds B. A compulsory p divides the dilation: otherwise its multiply-translated endpoint set still covers every class mod p, so some endpoint is a multiple of p. We know p<=B by cardinality and hence that endpoint could not be prime. The first physical gap is at least 18 before dilation (every low half-gap is at least 9). Each such start therefore supplies its own distinct consecutive-prime gap of length at least 18 F_m. The sum of all those gaps is at most X. The small-start cases contribute at most pi(B).

In particular, for fixed epsilon>0 and
`m=ceil((1+epsilon) log log X / kappa)`, the fraction of primes below X serving as such starts is at most `(log X)^(-epsilon+o(1))`, by the prime number theorem. The same bound holds for starts of runs with at least this many returns, by taking their first m returns without deleting any prime tests. This is unconditional, concerns *actual consecutive primes* and allows every scalar at once. It is a density bound for this one hub shape, **not** a maximum-length bound or a statement about arbitrary Gilbreath runs. A separate useful consequence is that unscaled runs starting above B cannot reach any depth with F_m>1.

## Three historical connections

- [Map-graph cut/cycle split](https://github.com/eliottcassidy2000/math/blob/55afd043d7a3bd4d272d5a32a9a65f07681f1b58/01-canon/theorems/THM-1382-map-graph-star-flips-nested-cut-cycle.md): a whole vertex-star operation must keep its incident arcs together. Here the test object is likewise the incidence from each coherent phase tuple to its failed coordinates; keeping only the number of failed coordinates per tuple cannot recover a read set.
- [Affine V4 lifts and the marked projector](https://github.com/eliottcassidy2000/math/blob/55afd043d7a3bd4d272d5a32a9a65f07681f1b58/01-canon/theorems/THM-2746-c3-quotient-affine-v4-lifts-and-a4-projector-defect.md): the same coarse quotient conceals distinct lifts, and the correct small marked factor detects them. Here the four phase tuples have three observably different failure supports; the two that report block 1 are indistinguishable on these failure supports.
- [Determinant double-plane prism](https://github.com/eliottcassidy2000/math/blob/55afd043d7a3bd4d272d5a32a9a65f07681f1b58/research/eight-plane-determinant-cover-prism-coordinate-lattice.md): labeled local intersections are used to build a global Gram, and opposite labels cannot be pooled. The counting analogue here is that different starts supply *disjoint marked first-gap intervals*, not an arbitrary multiset of returns. That injective marking is precisely what makes the total length budget valid.
