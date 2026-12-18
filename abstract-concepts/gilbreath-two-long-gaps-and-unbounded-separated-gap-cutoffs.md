# Two exceptional gaps and unlimited separated gaps have exact cooling cutoffs

Extend the [one-long-gap wheel proof](https://github.com/eliottcassidy2000/abstract-structures/blob/906f2b2bfd4cb45816e588b8f03271dabd3c50eb/abstract-concepts/gilbreath-one-long-gap-exact-arithmetic-cooling-cutoffs.md). Use increasing odd sites and ordinary gaps bounded by 10, 12 or 14. A long gap is one exceeding 8. All the depths below refer to consecutive absolute differences of **half**-gaps. A cone is assumed arithmetically admissible: at no prime do its sites occupy all residues.

| Maximum ordinary gap | At most one long gap | At most two long gaps | Unlimited long gaps under separation condition |
|---:|---:|---:|---|
| 10 | 18 | 24 | Separation ≥9 gives 19; ≥15 gives 18 |
| 12 | 23 | 26 | Separation ≥12 gives 32; ≥13 gives 26; ≥15 gives 24; ≥23 gives 23 |
| 14 | 23 | 27 | Separation ≥12 gives 32; ≥13 gives 26; ≥15 gives 25; ≥23 gives 23 |

Separation is the difference of the long gaps' indices, not the number of gaps *between* them. Every displayed cutoff is sharp for admissible finite tapes and therefore gives an upper bound on actual prime cones above 31. These are not claims that the terminal admissible tapes are realized by consecutive primes. The listed ≥15 and ≥23 conditions are the least integer separations at which the one-exception cutoff returns: testing ≥14 and ≥22, respectively, leaves a hot cone above that cutoff. For cap 10 the simple geometric argument would require separation 19, and for caps 12 and 14 it would require 24. The arithmetic wheel improves these and lets a fixed local proof cover blocks with arbitrarily many separated exceptions.

## Why the finite test proves every depth

A nonbinary apex has a nonbinary parent. Enumerate one-cell hot words at all starts modulo 15015 and append or prepend exactly one half-gap to a hot word. Reject a candidate if it violates the exception budget or minimum separation, if the new site is not a unit, or if its site pattern exhausts the residues of an additional prime. All admissibility and spacing conditions are inherited by subwords, so the recursion is complete. At every tested width, the prime tests with p>13 are independent of the stored start by CRT. Widths at most 33 have at most 34 sites, so only primes 17,19,23,29,31 outside the base wheel can obstruct. As soon as a row of candidates is empty, every greater depth is impossible, even in a cone with arbitrary overall length.

The at-most-two terminal widths are 24,26,27. Their surviving counts, when retaining the start mod 15015 but not the starts at the larger probes, are 2,4,20. The cap-10 extremal pair of long gaps has index separation 2; at cap 12 a terminal pair has separation 11 or 14. At cap 14 every terminal pair is adjacent: separation at least two reduces 27 to 26. Separation is an extra integer register, distinct from merely counting exceptional gaps.

```js
const W=15015, large=[17,19,23,29,31];
const unit=Array.from({length:W},(_,x)=>[3,5,7,11,13].every(p=>x%p));
function solve(C,K,S){
  let F=new Map();
  for(let r=0;r<W;r++)if(unit[r])for(let h=2;h<=C;h++){
    const s=(r+2*h)%W;
    if(unit[s])F.set(r+':'+h,[r,s,+(h>4),[h]]);
  }
  for(let n=2;n<=33;n++){
    const G=new Map(),seen=new Set();
    function add(r,s,k,a){
      const key=r+':'+a.join(',');
      if(seen.has(key))return; seen.add(key);
      const b=a.slice();
      for(let j=n-1;j>0;j--)for(let i=0;i<j;i++)b[i]=Math.abs(b[i]-b[i+1]);
      if(b[0]<=1)return;
      for(const p of large)if(n+1>=p){
        let r=0,m=1n;
        for(const h of a){r=(r+h)%p;m|=1n<<BigInt(r);}
        if(m===(1n<<BigInt(p))-1n)return;
      }
      G.set(key,[r,s,k,a]);
    }
    for(const [r,s,k,a] of F.values())for(let h=1;h<=(k>=K?4:C);h++){
      const l=(W+r-2*h)%W,b=(s+2*h)%W,j=k+ +(h>4);
      if(unit[l]&&(h<=4||a.slice(0,S-1).every(x=>x<=4)))add(l,s,j,[h,...a]);
      if(unit[b]&&(h<=4||a.slice(Math.max(0,a.length-S+1)).every(x=>x<=4)))add(r,b,j,[...a,h]);
    }
    if(!G.size)return [n-1,F.size];
    F=G;
  }
  throw Error('no cutoff at the declared horizon');
}
for(const [c,k,s,d] of [
  [5,2,1,24],[6,2,1,26],[7,2,1,27],[7,2,2,26],
  [5,99,9,19],[5,99,14,19],[5,99,15,18],
  [6,99,12,32],[6,99,13,26],[6,99,15,24],[6,99,22,24],[6,99,23,23],
  [7,99,12,32],[7,99,13,26],[7,99,15,25],[7,99,22,25],[7,99,23,23]
])if(solve(c,k,s)[0]!==d)throw Error([c,k,s,d]);
```

For all unlimited cases the replay uses 99 as a sentinel, greater than every tested cone width, so it imposes no additional bound. This adds a genuine restriction on real prime rows, still conditional on a local gap bound and gap spacing. The unrestricted wall remains open.