# The Pascal tetrahedron prices every extra set of vertex addresses

An unknown edge of K4 can be queried by an edge-equality bit or by a vertex-incidence bit (the complement of the corresponding triple probe). Physical replicas of one logical query count as separate addresses. There are no rereads of any physical address. For t≥1 adversarial lies, suppose each vertex has up to r replicas and each equality has at least max(t−r+1,0) replicas, with the exception r>t requiring no equality replicas. The exact fixed budget is

    6t+5         for r=0,
    6t+4−2r      for 1≤r≤t,
    4t+3         for r≥t+1.

For 1≤r≤t, every optimal bank uses all r replicas at every vertex, has t−r equality copies on one opposite pair and t−r+1 on all four other edges. For r≥t+1, every optimum uses only vertex probes: t copies at one vertex and t+1 at each of the others. So a further vertex layer initially saves two reads per layer, until the last layer saves one and removes all equality queries. This extends the [one-layer fixed theorem](https://github.com/eliottcassidy2000/math/blob/316d0b865a091efca3ae94c211ecaff848b1d463/research/gilbreath-pascal-tetrahedron-fixed-arbitrary-lie-budget.md). The inventory is a mathematical model of physical copies; no claim is made that a given Pascal collar supplies all of them.

## Proof

For a fixed bank, Hamming distance must be at least d=2t+1 between every two hidden edges. Let y_a count vertex probes, w_ab count equality probes, Y=sum y_a, and X=sum w_ab. For two edges ab and ac meeting at a, distance is (w_ab+y_b)+(w_ac+y_c). Thus for each of the four stars at a, the three pairwise sums are ≥d, and their sum is even. Since 3d is odd, each star pays at least one extra unit. Summing the 12 distances gives

    4X+6Y ≥ 12d+4 = 24t+16.

For r≤t this implies X+Y≥6t+4−Y/2≥6t+4−2r. Taking y_a=r and choosing weights t−r and t−r+1 as stated attains the bound. Adjacent edges cannot both be in the opposite pair, and are therefore separated by at least d. Opposite edges of low weight contribute 2(t−r)+4r, which is at least d if r≥1. If r=0, however, that low opposite pair contributes only 2t and fails. In that zero-vertex case the exact bound is instead **6t+5**: the two lowest weights anywhere must sum to d, forcing one weight t and all five others t+1 (or a higher total). In particular the formula 6t+4−2r is for 1≤r≤t. All equality is a separate case.

For 1≤r≤t the lower bound is saturated only if Y=4r and each of the four stars has slack exactly one. For a star, the three local scores must then be {t,t+1,t+1}: subtract pairs to solve the three linear equations. Thus every vertex is incident to exactly one deficient edge, forcing the opposite pair.

For arbitrary vertex capacity, 6(X+Y)−2X≥24t+16 gives X+Y≥4t+3. All-vertex banks with weights (t,t+1,t+1,t+1) attain it. At equality there can be at most one equality probe. If there is exactly one, say ab, then Y=4t+2 and all four star slacks are exactly one. At stars c and d not incident to ab, the three neighboring vertex scores must each be {t,t+1,t+1}; it follows y_c=y_d=t and y_a=y_b=t+1. But then at star a the edges ac and ad have distance only 2t. So no equality probe is possible at optimum. With no equality probes all pairwise sums of vertex weights must be at least 2t+1. If a weight is t−h with h>0, the others must each be at least t+1+h, exceeding the budget. Hence the unique profiles are the stated four permutations.

In the zero-layer case assume at least t+1 equality replicas per edge for the matching construction; if each edge has only t replicas, correction of t lies is impossible. For r≥1 and t=0 the noiseless optimum is three probes when at least one vertex layer is available, consistent with the all-vertex proof. The theorem concerns fixed recovery in a known component, not prime gaps.


## Three lies on one vertex layer: 15 adaptive reads

With one copy of each vertex probe and exactly three copies of each equality (22 addresses in total), the fixed optimum is 20. The adaptive optimum is 15. I ran the following decision recurrence: depths 11,12,13,14 reject; depth 15 accepts. Candidate layers record errors already used. Drop any state admitting two candidates for which the remaining separating addresses can all be split between their remaining lie budgets; the full double-consistent transcript then also defeats every adaptive subtree. The ordinary transcript volume bound provides another pruning rule. Both are necessary conditions only, so the final acceptance still checks both branches of each query.

```js
const E=[3,5,6,9,10,12];
const masks=[1,2,4,8,16,32,...[7,11,13,14].map(t=>
  E.reduce((s,e,i)=>s|((t&e)===e?1<<i:0),0))];
function pc(x){let n=0;for(;x;x&=x-1)n++;return n;}
function volume(q,k){let c=1,s=1;for(let i=1;i<=Math.min(q,k);i++){
  c=c*(q-i+1)/i;s+=c;
}return s;}
const M=new Map();
const slot=(R,i)=>i<6?((R>>(2*i))&3):((R>>(i+6))&1);
function can(a,b,c,d,R,q){
  const live=a|b|c|d;
  if(pc(live)<=1)return true;
  if(q<=0||pc(a)*volume(q,3)+pc(b)*volume(q,2)
            +pc(c)*volume(q,1)+pc(d)>2**q)return false;
  const budget=i=>((a>>i)&1)?3:((b>>i)&1)?2:((c>>i)&1)?1:0;
  for(let i=0;i<6;i++)if(live&(1<<i))
    for(let j=i+1;j<6;j++)if(live&(1<<j)){
      let sep=0;
      for(let k=0;k<10;k++)if(((masks[k]>>i)^(masks[k]>>j))&1)sep+=slot(R,k);
      if(sep<=budget(i)+budget(j))return false;
    }
  const key=a+64*b+4096*c+262144*d+16777216*R+1099511627776*q;
  if(M.has(key))return M.get(key);
  for(let i=0;i<10;i++)if(slot(R,i)){
    const w=i<6?1<<(2*i):1<<(i+6),m=masks[i],l=63^m;
    if(can(a&m,(b&m)|(a&l),(c&m)|(b&l),(d&m)|(c&l),R-w,q-1)
       &&can(a&l,(b&l)|(a&m),(c&l)|(b&m),(d&l)|(c&m),R-w,q-1)){
      M.set(key,true);return true;
    }
  }
  M.set(key,false);return false;
}
for(let q=11;q<=15;q++)if(can(63,0,0,0,65535,q)!==(q===15))throw Error(q);
```

The initial mask 65535 encodes six counters equal to three (two bits each) and four single-use flags. The memoization key is exact in JavaScript integer precision at these depths. Rejected depth 14 also excludes all shorter depths.
