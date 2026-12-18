# One harder corner in the seven-line Fano menu

The [uniform Fano multicover](https://github.com/eliottcassidy2000/abstract-structures/blob/f114a81807497a9181e137bd7c55fbd489b39f16/concepts/exact-vs-noisy-traces/marked-binary-multicover-and-fano.md) and its [all-plane extension](https://github.com/eliottcassidy2000/abstract-structures/blob/4437a9a2123eccfb1455a4488a05c4f5d2ba0a8c/concepts/exact-vs-noisy-traces/marked-projective-plane-multicover-all-orders.md) use the same demand at every point. Raise the demand at one point P to h, while each other point needs b, where h≥b≥1. Multiplicities are allowed. Put d=max(0,3b−h). The exact minimum is

    N(b,h) = h + 4 floor(d/6) + R[d mod 6],
    R = (0,1,2,3,4,4).

Moreover an optimal bank always starts with the three lines through P. Thus in this heterogeneous family the optimal worst-case and clean-rival costs still fit in one algorithm, despite the [general prefix-cover obstruction](https://github.com/eliottcassidy2000/abstract-structures/blob/ac4b87047aaddc222b3e23cbda0a70eddca05b6f/abstract-concepts/marked-chart-clean-latency-multicover-frontier.md).

[Euler’s parallel projective-plane result](https://github.com/eliottcassidy2000/math/blob/6f46f9124a797bfb1a450bf52862993979fbec07/research/projective-plane-line-multicover-uniform-and-one-hard-point.md) gives the dual budget-to-maximum-demand curve for every plane order. Inverting it at order two gives the same six-step staircase. The argument here exhibits the even-triple balance defect directly and gives an explicit optimal penciled prefix.

## The off-pencil balance penalty

The three lines through P partition the six other points into three pairs. Call those three lines the pencil. Every line outside the pencil meets each pair once. Label the two points on each pair by 0 and 1 so the four off-pencil line types are 000, 011, 101, 110. For example, in the binary model take P=1 and pairs (2,3),(4,5),(6,7); the first entries XOR to zero, and changing an entry adds P.

Fix the number y of off-pencil tests. Write a_j for the smaller of the two hit counts on pair j from those tests. Then the minimum number of pencil tests before imposing h is the sum of max(0,b−a_j): one pencil test hits both members of a selected pair. Always a_j≤floor(y/2). Four distinct off-pencil lines increase both hit counts in every pair by two. Residual sizes 0,1,3 all attain the floor simultaneously (for 3 take distinct lines). Residual size 2 attains it in two pairs but misses by one in the third. It cannot attain full balance in all three pairs even with a different allocation of a longer bank: if all three bit marginals are balanced, the four off-pencil multiplicities must all equal y/4. This follows by solving the three binary marginal equations and the sum equation, or from the order-four Hadamard matrix.

Consequently for 0≤y≤2b−1 the minimum number of pencil tests before imposing h is

    f(y)=3b−3 floor(y/2)+ 1[y≡2 mod 4].

In that range each pair needs at least one pencil test. The exact cost for that y is y+max(h,f(y)). For y≥2b the cost is at least h+2b. If b≥3, y=2b−1 gives h+2b−1, because f(y)=3≤h. If b=2, the same bound suffices when h≥3, and at h=2 the pure pencil gives cost 6, no worse than h+2b. If b=1 the pure pencil costs max(3,h)≤h+2b. So a minimizing bank always exists with y≤2b−1 and contains all three pencil lines.

## Six-step law

For h≥3b use the pencil alone, costing h. Otherwise minimize the excess function

    y + max(0,d−3 floor(y/2)+1[y≡2 mod 4]).

The minimum can be taken over all y≥0: outside y≤2b−1 the excess is at least 2b, and the witnesses just given attain at most that, within the allowed range. For d=0,…,5 direct evaluation gives R. When d≥6, each y in {0,1,2,3} costs at least d, whereas y=4 costs d−2. Removing four off-pencil slots translates y to y−4 and d to d−6 with an additive cost of four. This proves the formula.

Examples: with six demands b=4 and one demand h=6, the optimum is ten rather than the pencil-only cost of twelve: y=4 gives a balanced four-line packet and six pencil tests. At b=6, increasing the hard demand from 12 through 18 makes the optimum 16,17,18,18,18,18,18. In particular the short staircase is visible even when all inputs have large demands.

In the noisy marked model with these as the required disagreement counts, add the marked lie budget and the common erasure budget to N for the adaptive worst case. The minimum ordinary prefix is the pencil of size three, and it is available in an optimal bank. The fixed cost is obtained by raising all seven demands by the marked lie allowance plus the erasure allowance before applying N. This counts reads to certify a promised lift, not actual prime-edge regeneration.

## Archive links

The [rooted-cycle card](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/rooted-cycle-observations) suggested making the hard point the root. Three archival analogies reviewed: the [tournament sphere-packing note](https://github.com/eliottcassidy2000/math/commit/7207e482906555e51f7315f95ef5b63c5349bb62) separates equality of small counts from a genuine incidence structure; the [signed pencil result](https://github.com/eliottcassidy2000/math/commit/1aeb87fe0beebf0d38eadd24acd4e34aed16014f) suggests splitting the rooted family before taking a global envelope; and the [co-incidence corner audit](https://github.com/eliottcassidy2000/math/commit/18012009f98f47e576352d4c9495a87a6c11e4dd) motivates using the simultaneous marginal constraints rather than independent capacities. The exact balance penalty here follows from the four stated types, not from those separate problems.

## Exhaustive small replay

```js
const lines=[];
for(let i=1;i<=7;i++)for(let j=i+1;j<=7;j++){
 const k=i^j;if(j<k)lines.push([i-1,j-1,k-1]);
}
function formula(b,h){
 const d=Math.max(0,3*b-h);
 return h+4*Math.floor(d/6)+[0,1,2,3,4,4][d%6];
}
let checked=0;
for(let b=1;b<=4;b++)for(let h=b;h<=3*b+2;h++){
 let found=-1,pencil=false;
 for(let N=h;N<=Math.max(3*b,h);N++){
  const v=Array(7).fill(0),w=Array(7).fill(0);
  let hit=false;
  function rec(j,k){
   for(let a=j===6?k:0;a<=k;a++){
    w[j]=a;for(const i of lines[j])v[i]+=a;
    if(j===6){
     if(v[0]>=h&&v.slice(1).every(x=>x>=b)){
      hit=true;
      if(lines.every((L,s)=>!L.includes(0)||w[s]>0))pencil=true;
     }
    }else rec(j+1,k-a);
    for(const i of lines[j])v[i]-=a;
   }
  }
  rec(0,N);
  if(hit){found=N;break;}
 }
 if(found!==formula(b,h)||!pencil)throw Error([b,h,found,pencil]);checked++;
}
if(checked!==32)throw Error("replay");
console.log(checked);
```
