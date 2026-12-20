# Gilbreath guard multiplicity enters an exact linear regime at three

An odd-prime guard chooses one offset residue that contains no marked site. The skipped odd sites remain covered after any k−1 guard-prime erasures exactly when each receives at least k distinct guards. In these three cap-seven shapes the large-prime tail dictates the exact budget as soon as **k = 3**, with no further optimization over CRT choices.

| Half-gap word | Span H | Holes h | Minimum number of odd guard primes for k ≥ 3 | Least maximum guard prime for k ≥ 3 |
|:--|--:|--:|:--|:--|
| 765154515673 | 110 | 43 | 43k−56 | (43k−71)-th prime above 55 |
| 6515451545156 | 106 | 40 | 40k−53 | (40k−68)-th prime above 53 |
| 37651545154515673 | 146 | 56 | 56k−78 | (56k−98)-th prime above 73 |

In particular two erasures need **73, 67, 90** odd primes respectively and cutoff **373, 337, 467**. All three thresholds really begin at k=3: the [certified k=2 optima](https://github.com/eliottcassidy2000/math/blob/862c9950f3815a106a4c90f9048762d59b1dc56c/research/littlewood-gilbreath-cap-seven-one-erasure-sharp-guard-cutoffs.md) fall short of the uncapped efficiency by 1, 2, and 3 units respectively, for both goals.

## Reusable proof

For any even-offset board of span H, an odd prime p>H/2 hits at most one offset per residue, and every hole has its own safe residue for every such prime. For p≤H/2 let m(p) be the largest number of holes in any safe residue class. For maximum-prime optimization, the small primes can pay at most `sum m(p)` units of coverage. For total-prime optimization, they save at most `sum max(0,m(p)−1)` against the all-singleton solution. The two bounds become exact simultaneously if one can choose a largest class at each contributing small prime such that no hole lies in more than k chosen classes. Use the first kh−sum m(p) large primes as interchangeable singletons, one per residual unit. The small-prime choice plus this assignment defines a consistent CRT start phase. The check below gives such a choice with load at most three for every shape in the table. It proves the formulas for every larger k without sampling more cutoffs.

This is a dual named-report problem to [whole-lane erasure](https://github.com/eliottcassidy2000/math/blob/e4d636f169a7a5fe4aaff835e5c15c129b19931a/research/shannon-elliptic-sparse-multiquadratic-lanes-and-sperner-erasure.md): an elliptic trace bank uses incidence to **recover** a lost read, while an adjacency bank needs several independent prime labels to **retain** a composite certificate. The result concerns freely chosen residue phases, not which prime tuples actually occur.

```js
const rows=[["765154515673",71,56,[[3,1],[5,2],[7,4],[11,6],[13,2],[17,6],[19,1],[23,4],[29,1],[31,1],[37,6],[41,10],[43,10],[47,8],[53,2]],373],["6515451545156",68,53,[[3,2],[5,3],[7,4],[11,3],[13,1],[17,2],[19,1],[23,4],[29,1],[31,4],[37,2],[43,6],[41,8],[47,6],[53,3]],337],["37651545154515673",98,78,[[3,1],[5,3],[7,3],[11,1],[13,4],[17,1],[19,2],[23,4],[29,2],[31,8],[37,1],[41,5],[43,3],[47,1],[53,14],[59,12],[61,8],[67,10],[71,2],[73,3]],467]];
const P=[];
for(let p=2;p<=500;p++)if(P.every(q=>q*q>p||p%q))P.push(p);
for(const [w,coverage,saving,cert,expected] of rows){
  const Z=[0];for(const g of w)Z.push(Z.at(-1)+2*+g);
  const H=Z.at(-1),B=Array.from({length:H/2-1},(_,j)=>2*j+2).filter(b=>!Z.includes(b));
  let c=0,s=0;const M=new Map(cert);
  for(const p of P.filter(p=>p>2&&2*p<=H)){
    const safe=Array.from({length:p},(_,r)=>r).filter(r=>Z.every(z=>z%p!==r));
    const hit=r=>B.filter(b=>b%p===r).length;
    const m=Math.max(...safe.map(hit)); c+=m;s+=Math.max(0,m-1);
    if(m&&(!safe.includes(M.get(p))||hit(M.get(p))!==m))throw Error("not optimal");
  }
  const load=Math.max(...B.map(b=>cert.filter(([p,r])=>b%p===r).length));
  const p=P.filter(p=>2*p>H)[3*B.length-c-1];
  if(c!==coverage||s!==saving||load>3||p!==expected)throw Error("check");
  console.log({w,load,needed:3*B.length-s,cutoff:p});
}
```
