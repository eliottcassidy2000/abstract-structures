# Exact pair cancellation across a hot Gilbreath row

Start from [Gauss's sparse hot transport](https://github.com/eliottcassidy2000/math/blob/af0a14aa7d5ef6316e729ca4262e681e9822be26/research/gilbreath-exact-sparse-hot-carry-transport.md), where hot locations carry named heights, and the [abstract-structures carry card](https://github.com/eliottcassidy2000/abstract-structures/blob/1a1b51a52ad370574e8705386062e029b10d3af0/abstract-concepts/gilbreath-two-boundary-trace-pascal-and-integral-carry.md), where parity can be right despite a hot integer. This note gives a complementary *correlated* shortcut when one common first carry is uncertain. A box model assigning independent possible heights to the two hot drivers cannot certify this shortcut.

Let x=(x_0,...,x_(W−1)) be the initial binary suffix, S_j=sum_(k<j)x_k, and c,d the two incoming heights. The first new row satisfies y_j=c−S_j at every j with S_j≤c, since drivers subtract before cooling, and hitting zero at this prefix count is still exact. Otherwise the cooled value is its parity. Write F_a(v)=|v−a|. For a>=b>=0 and 0<=v<=a we have

    F_b(F_a(v)) = |(a−b)−v|.

At an even index j, if S_(j+1)<=c and the entering second-row height v<=c−S_j, then pairing drivers y_j,y_(j+1) is exactly one binary fold by x_j. Both conditions remain valid if c is replaced by any larger value, with the old suffix, d, and the already compressed prefix fixed. The paired-exit height is independent of c on the entire certified half-line.

More explicitly, for odd W start v_0=d and define v_(i+1)=|v_i−x_(2i)| for i=0,...,(W−1)/2. Put

    K = max(S_W, max_i(S_(2i)+v_i)),

where the inner maximum ranges only over entering heights of the pairs. For every integer c>=K all W+1 drivers occur in pairs in the second row, so the second endpoint is v_((W+1)/2), exactly. This needs only a lower bound for the uncertain c, not its parity, exact value, or upper bound. Once d is specified this endpoint is binary iff the sum of the even-address drivers is at least d−1. The criterion is for the all-paired branch, not a necessary condition for ordinary integer cooling.

The smallest correlation witness is initial x=(0), second carry d=0 and first carry in {2,4}. The intermediate drivers are the same unknown value c twice. The true second endpoint is zero. Replacing those two linked driver values with independent intervals [2,4] of even parity spuriously allows endpoint two.

## Exact and prime checks

There are 60,016 checks across all odd widths up to nine, all binary suffixes, second carry 0 through 10, and first carry K through K+7. Each check compares to both ordinary integer appends.

Through prime 100,000, cut after the last hot cell of each initial row, holding that cut fixed for two appends. Among 3,692 starts whose next incoming carry is hot, 3,064 allow at least one correlated pair, for 7,806 compressed pairs. The largest prefix uses 26 pairs; only one start qualified for the completely paired endpoint. For 113→127→131 the two incoming carries are both 5. Three pairs take the second-row height to 3 without reading any of those six intermediate heights, and the ordinary remaining fold finishes at 0. The partial-prefix check complements, but does not replace, exact sparse transport on the remaining interior. No statement about prime-2 midpoint or infinite carry bounds follows.

## Three archive checks

- [Square-sum reflection letters](https://github.com/eliottcassidy2000/math/blob/45712c279dd3a0f203b41dac564aa422e16b944b/05-knowledge/results/pollock_pell_square_letters_20261128/README.md): two signed sum reflections compose to a difference shift, provided the written labels are actual graph contacts. The fold pair here agrees on one branch only; the inequality v<=a is the physical contact.
- [Fibonacci word and mode output](https://github.com/eliottcassidy2000/math/blob/6b1cec638786ef21c2d6d9bd81426818f7cd80ee/05-knowledge/results/fibonacci_word_ergodic.out): the finite word at tournament order 11 has only three length-three factors rather than the four expected under the exploratory Sturmian comparison. Word order matters beyond the scalar count; the pair rule uses even-address ones, not total ones alone.
- [Sylow-profile exact census](https://github.com/eliottcassidy2000/math/blob/065d6e8cd8e6eb6c7587c7135916024c7538a7e8/04-computation/experiments/even_graphs_20261019/sylow_formula_check.out): at order eight, the two-three-cycle action and the product of two separately named three-cycle actions have different pair orbits and counts. Likewise two occurrences linked by the same unknown c must not be treated as independent choices.

## Prime replay

```js
function scan(N=100000){
 const P=[],s=new Uint8Array(N+1);for(let p=2;p<=N;p++)if(!s[p]){P.push(p);for(let j=p*p;j<=N;j+=p)s[j]=1;}
 const A=new Int32Array(P.length);let L=0, pending=[];
 const stats={hotStarts:0,somePairs:0,pairs:0,maxPairs:0,fullyPaired:0,firstInhibited:0,witness:null};
 for(let i=2;i<P.length;i++){let y=(P[i]-P[i-1])/2,hot=-1;for(let j=0;j<L;j++){const a=A[j];A[j]=y;if(y>1)hot=j;y=Math.abs(y-a);}A[L++]=y;
 for(const o of pending){if(o.c<0){o.c=A[o.m];continue;}if(o.c<=1)continue;stats.hotStarts++;
  const d=A[o.m],w=o.x.length;let z=d,S=0,j=0;
  while(j<w&&S+o.x[j]<=o.c&&z<=o.c-S){z=Math.abs(z-o.x[j]);S+=o.x[j]+(o.x[j+1]??0);j+=2;}
  stats.somePairs+=j>0;stats.pairs+=j/2;stats.maxPairs=Math.max(stats.maxPairs,j/2);stats.fullyPaired+=j===w+1;stats.firstInhibited+=j===0;
  if(o.p===113)stats.witness={primes:[o.p,P[i-1],P[i]],c:o.c,d,pairs:j/2,pairedPrefixAuditedExit:z,final:y};
  let a=o.c;
  for(let k=0;k<j;k++)a=Math.abs(a-(o.x[k]??0));
  for(let k=j;k<=w;k++){z=Math.abs(z-a);a=Math.abs(a-(o.x[k]??0));}
  if(z!==y)throw Error(JSON.stringify({o,d,w,j,z,y}));
 }
 pending=pending.filter(o=>L-o.L<2);if(i+2>=P.length||hot+1>=L)continue;
 let m=hot+1;pending.push({m,L,p:P[i],c:-1,x:Array.from(A.slice(m,L))});
 }
 return stats;
}
console.log(scan());
```
