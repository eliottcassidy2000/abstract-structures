# Consecutive Collatz rails: no pooled break bit, but logarithmic adaptive location

The [first double-hit barrier](https://github.com/eliottcassidy2000/abstract-structures/blob/a55e9f65a56cff26e354195fe9ba2bbdbfc6cf1f/concepts/cut-codes/collatz-consecutive-rails-first-double-hit.md) shows that consecutive merger scales cannot pool two within-pair distinctions in an \(O(\sqrt m)\) crop. Nevertheless an outside-pair edge can locate the scale. Here is the sharp-order answer, in the literal once-only physical cell model with one wrong reply.

Take \(G\) consecutive smaller orders \(m+1536i\), \(0\le i<G\), each paired with its partner 12 larger. On either signed rail the smaller order is always one break class and the larger always the other, as noted in [the proportional-order construction](https://github.com/eliottcassidy2000/math/blob/60869dce0520bde72b5abe48fc2195fb07ac6ce7/research/collatz-literal-pooled-table-hypergraphs-by-proportional-orders.md). Thus the \(2G\) sorted boards have alternating labels.

* For any fixed \(G\) and crop constant \(C\), for sufficiently large \(m\), every cell in the common square of side \(C\sqrt m\) is a threshold comparison or constant, after a known bit flip. Every fixed classifier therefore needs **\(3(2G-1)\)** reads, unless no feasible classifier exists at all. A depth-\(Q\) adaptive classifier must satisfy **\(2G(Q+1)\le 2^{Q+1}\)**.
* On an infinite subsequence of actual consecutive banks on either rail, there are enough distinct cells for every threshold in a crop of side \(O_G(\sqrt m)\). There the fixed bound is attained, and the adaptive optimum is **\(\log_2 G+\log_2\log_2 G+O(1)\)** as \(G\) grows. The aperture constant can be taken \(O(\sqrt G\log G)\).

## Why the narrow crop is a line of comparison cuts

For product \(x=ab\) and odd order \(v\), cell parity is \(x-\lfloor x/v\rfloor\bmod2\). With \(D=1536(G-1)\) and \(x\le C^2m\), the spread of the unrounded quotients is at most \(C^2(D+12)/(m+D+12)<1\) for sufficiently large \(m\). The floor quotients are decreasing in \(v\), so they have at most one unit jump. Thus any useful read is a cut of the ordered boards. In particular every pair of adjacent boards, even the two straddling a scale boundary, needs three distinct reads at its own cut in a fixed bank: otherwise one corrupted bit makes their observations ambiguous. Three at every cut suffice.

For feedback, fix any length-\(Q\) answer transcript. Its cuts are fixed on that path. The at-most-one-lie candidates form a union of at most two integer intervals: among the lower and upper inequality constraints, only the strongest lower bound or the strongest upper bound can enlarge the honest interval upon removal. Ties or constant reads cannot increase the number of intervals. At a valid terminal transcript each candidate interval has size at most one because the classes alternate. Pad a short branch with arbitrary comparison questions up to depth \(Q\); this cannot expand its feasible set. Each board supplies \(Q+1\) distinct transcripts (honest or the lie at each one index), and each transcript accepts at most two boards. This proves the stated sphere count even though the objective is only the class, not the board.

## Physical copies for all cuts

Let \(r\in\{297,1227\}\) choose the rail, and \(\ell=r-1536(G+1)\). Take a fixed positive multiple \(q\) of 1536 and set \(m=qt^2+\ell\) for arbitrarily large integral \(t\). The orders are \(m+d_j\) with \(d_j=1536\lfloor j/2\rfloor+12(j\bmod2)\). The factor pair \((qt-u,qt+u)\) has product \((qt)^2-u^2\). To read the cut between boards \(j\) and \(j+1\), take any integer \(u>0\) with
\[
 q(-\ell-d_{j+1})<u^2\le q(-\ell-d_j).
\]
For all large \(t\) the quotients at the boards are exactly \(q\) before the cut and \(q-1\) after it, since all deviations from \(qv\) are bounded independent of \(t\). All factors are positive and belong to every candidate table. The gap between the square-root endpoints is at least \(6\sqrt{q/(-\ell)}\) since consecutive \(d_j\) differ by at least 12. For \(L\) copies per cut it is enough to take \(q\ge(-\ell)(L+1)^2/36\). Distinct \(u\)'s use distinct literal cells. There is no shared physical reread, including across equal comparison thresholds.

Use [Rivest–Meyer–Kleitman–Winklmann–Spencer's one-error binary comparison search](https://people.csail.mit.edu/rivest/pubs/RMSKW80.pdf) to locate the full board in \(\log_2(2G)+\log_2\log_2(2G)+O(1)\) comparisons. Supply as many physical copies per cut as the depth, so the same theorem applies to once-only cells. In this construction the asymptotic aperture constant is \(\sqrt q\), giving the stated bound. This is an existence result for selected \(m\), not a uniform guarantee that a particular preassigned bank contains factors in all narrow windows.

**Exact controls.** For \(G=3,r=297,q=9216,t=100\), the starting order is 92,154,153. The five cuts have respectively 7, 1030, 9, 1237 and 11 cells of the supplied diagonal form inside side 928,940. One first-cut cell is \((914266,928934)\). The exact adaptive budgets in the full threshold library for \(G=1,\ldots,12\) are \(3,5,6,7,7,7,8,8,8,8,8,9\). These finite values follow from the recurrence below; every cut only needs as many physical copies as the optimal depth.

```js
function optimum(G){
 const n=2*G, full=(1<<n)-1, even=Array.from({length:G},(_,i)=>1<<(2*i)).reduce((a,b)=>a|b,0);
 const caps=Array.from({length:n-1},(_,i)=>(1<<(i+1))-1), memo=new Map;
 function can(A,B,d){
  const S=A|B;if(!(S&even)||!(S&(full^even)))return true;if(d===0)return false;
  const key=A+","+B+","+d;if(memo.has(key))return memo.get(key);
  for(const c of caps){
    const a=A&c,b=(B&c)|(A&~c),u=A&~c,v=(B&~c)|(A&c);
    if(can(a,b,d-1)&&can(u,v,d-1)){memo.set(key,true);return true;}
  }
  memo.set(key,false);return false;
 }
 for(let d=0;d<20;d++)if(can(full,0,d))return d;
}
const expected=Array.from({length:12},(_,i)=>optimum(i+1));
if (JSON.stringify(expected)!=='[3,5,6,7,7,7,8,8,8,8,8,9]') throw Error('replay');
```

The comparison is for literal observations of known merger candidates, not a statement about trajectories reaching a merger or a proof of Collatz.
