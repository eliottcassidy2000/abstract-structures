# Reflected matchings give exact edit costs at the Erdős #361 half cutoff

Inspired by the reflection/safe-point method and the exact even half-cutoff question in [Zhuang–Li–Cai–Yang, §15](https://arxiv.org/html/2612.28414v1#S15). This is an unconditional local stability result, not an unrestricted proof of that question.

Let (n=2m), (L=\lfloor n/3\rfloor), (I=[L,m]\cap\mathbb Z), and (D=m-L). The interval (I) avoids (n) as a sum of distinct elements: two elements sum to at most (n-1), and three sum to at least (3L+3>n). Write a candidate as ((I\setminus R)\cup S), where (S\subseteq[1,L-1]\cap\mathbb Z) is the inserted lower block and (R\subseteq I) the removed upper elements.

## Exact cost when the lower total fits

If (q=\sum S\le D), the minimum number of upper deletions is **(\lceil q/2\rceil)**. In deficit coordinates (u=m-y), the two-upper witnesses from using all of (S) are the disjoint pairs (u+v=q), (0\le u<v\le D). These force the lower bound. Remove the (\lceil q/2\rceil) smallest deficits. The two smallest surviving distinct deficits sum to more than (q), excluding every two-upper witness involving *any* subset of (S). A sum using at most one upper element is at most (m+q<n), and no sum with three upper elements works. The case (S=\varnothing) costs zero.

For (s=|S|) this gives a triangular obstruction: (q\ge s(s+1)/2). No such modification improves on (I); from four inserted elements onward it strictly loses. The three-insertion tie requires (S=\{1,2,3\}) (and (D\ge6)).

## No gain from any one or two lower insertions

For one inserted (x), the exact deletion count is
[
d(x)=\max\{0,\lfloor(n-x-1)/2\rfloor-\max(L,m-x)+1\}.
]
The only obstructions are the disjoint reflected pairs in (I) summing to (n-x). For even (n\ge32), (D\ge6). On (x\le D), the count is (\lceil x/2\rceil). On (D<x<L), it is (\lfloor(n-x-1)/2\rfloor-L+1\ge1). Thus the only points of cost one are (1,2) and those (x\in[L+r-2,L-1]), where (n=3L+r).

For two insertions, if either costs at least two by itself, we are done. Otherwise:
- The pair (1,2) has total 3 and costs two by the preceding exact formula.
- One insertion from each end gives disjoint forbidden edges: the low insertion uses vertices in ([m-2,m]), the high one in ([L,L+2]); (D\ge6).
- Two high insertions are possible only for (r=0), with (S=\{L-2,L-1\}). The point (L+3\in I) is forbidden by the sum of both insertions, and the single insertion (L-1) forbids the edge (\{L,L+1\}). At least two deletions are required.

Hence any improvement over the interval for even (n\ge32) needs **at least three lower elements with total greater than (D)**. The paper reports the exact numerical formula for (32\le n\le100); the exclusion above is uniform and does not require that computation.

## General finite reduction

For arbitrary (S), first reject if a subset of (S) sums to (n). Otherwise let (Q) be its distinct subset sums (including 0). Force deletion of any (y\in I) with (n-y\in Q). On the remaining vertices form the graph with edges (\{y,z\}) for distinct (y,z$ with (n-y-z\in Q). The optimum is the number of forced deletions plus the minimum vertex-cover size of this graph. This is exact because three upper elements already overshoot. Each fixed value of (n-y-z) gives a reflection matching, but taking only those matching sizes separately loses forced singletons and sharing across matchings. A uniform upper bound on the allowed set size needs a simultaneous certificate for larger lower blocks; we have not shown it.

## Replay

Direct integer subset-sum bitsets checked 113,460 two-insertion / one-deletion boards and 2,668 lower blocks of total at most (D), for even (32\le n\le100). The replay checks the two-insertion lower bound and the boundary of the explicit top-deletion construction, not global optimality. A minimal replay:

```js
function hits(n, a) {
  let bits = 1n;
  for (const x of a) bits |= bits << BigInt(x);
  return Boolean((bits >> BigInt(n)) & 1n);
}
let pairBoards = 0, blocks = 0;
for (let n = 32; n <= 100; n += 2) {
  const m = n / 2, L = Math.floor(n / 3), D = m - L;
  const I = Array.from({length:D+1}, (_, i) => L+i);
  for (let x=1; x<L; x++) for (let y=x+1; y<L; y++)
    for (let j=0; j<I.length; j++) {
      if (!hits(n,[x,y,...I.filter((_,k)=>k!==j)])) throw Error("pair");
      pairBoards++;
    }
  function scan(S=[], q=0) {
    if (q) {
      const cut = I.length - Math.ceil(q/2);
      if (hits(n,[...S,...I.slice(0,cut)]) ||
          !hits(n,[...S,...I.slice(0,cut+1)])) throw Error("total");
      blocks++;
    }
    for (let x=(S.at(-1)??0)+1; x+q<=D; x++) scan([...S,x],x+q);
  }
  scan();
}
console.log({pairBoards,blocks});
```

A useful comparison with the Petersen tile work: a family of disjoint defects certifies a sharp price only when a single repair hits *all* the defect families. The deficit cut gives such a repair in the small-total regime. The second cited link in the user's Slack prompt, the arXiv article above, is the inspiration for this note; no claim is attributed to the separately supplied Hexagon item, whose text was not verified.
