# Odd Lucas support: the rounded read bound can miss exponentially

The [prime-radix Lucas model](https://github.com/eliottcassidy2000/math/blob/a7548afc89a63f3f8d6c2f9918b8e499f3c267b4/research/gilbreath-prime-radix-lucas-cyclic-cover-quantization.md) asks for a set of distinct starts B in Z/N, N=p^m, such that the translates b+S cover every position at least r times. Here S is the support whose base-p digits lie in [0,d_j] for a depth d. Exact constant coverage was classified there. For coverage at least r, counting only gives ceil(rN/|S|). There is a different obstruction that can make this rounded lower bound exponentially too small even with every start available.

## Two translates must overlap exactly in the dense-digit case

Let h=(p−1)/2 for odd p. The translates of S are pairwise intersecting iff **every digit d_j ≥ h**. Indeed translates intersect for every pair iff S−S is the whole group. If every digit is at least h, every balanced base-p digit in [−h,h] is a difference of allowed digits, and balanced base-p expansion gives all residues modulo p^m. For the converse, take a deficient digit d_j≤h−1 and project to modulus p^(j+1). A representative signed difference uses digits between −d_i and d_i. Its magnitude after deleting higher digits is at most d_j p^j + (p^j−1) ≤ h p^j−1. The resulting interval contains fewer than p^(j+1) integers, hence cannot contain all residues.

Each site is covered |S| times when all starts are used. To demand r=|S|−1 we must omit a family of pairwise disjoint translates. Consequently the minimum read budget is **N−1 iff all depth digits are at least h** (for |S|=1 the budget is zero and the criterion still holds except the vacuous N=1 case, which we exclude). If the depth has a low block of a zero digits and all its remaining digits are dense, then the translates lie in p^a cosets, forming a clique in each coset. The exact answer is N−p^a.

With all digits equal to h, |S|=((p+1)/2)^m, and the counting bound misses the optimum by floor((2p/(p+1))^m)−1. At p=3,m=2,d=4 the support is {0,1,3,4}: seven reads would leave two overlapping omitted starts, so exactly eight reads correct one wrong whole report (r=3). At width 42, d=41=(1112)_3: on the 81-site ternary carrier there are 24 support slots, and 23-fold coverage takes exactly 80 reads, not the rounded 78. These are indexed support-only examples, not claims about which integer weighted coefficients survive in a prime apex.

## Contrasting case with sharp rounding inside each coset

If S is a consecutive interval of length L scaled by p^a, then the p^a cosets are independent cycles of size M=N/p^a. The exact budget is p^a ceil(rM/L). On each cycle put k=ceil(rM/L) starts in a balanced pattern: at index i use the bit floor((i+1)k/M)−floor(ik/M). Every length-L cyclic interval contains at least floor(Lk/M) starts, by telescoping the same formula over the integer lift. This includes depth digits consisting of low zeros, then full digits and at most one top partial digit, then high zeros. One difference between the two families is that an interval can distribute its omission, but a clique cannot omit two starts anywhere within the same coset.

## Independent small replay

```js
for(const p of [3,5,7])for(let m=1;p**m<=125;m++){
 const N=p**m,h=(p-1)/2;
 const dig=i=>Array.from({length:m},(_,j)=>Math.floor(i/p**j)%p);
 for(let d=0;d<N;d++){
  const D=dig(d),S=Array.from({length:N},(_,i)=>i).filter(i=>dig(i).every((v,j)=>v<=D[j]));
  const R=new Set(S.flatMap(u=>S.map(v=>(u-v+N)%N)));
  if((R.size===N)!==D.every(x=>x>=h))throw Error([p,m,d]);
 }
}
const S=[0,1,3,4],win=[];
for(let B=0;B<512;B++){
 if(Array.from({length:9},(_,x)=>S.reduce((a,s)=>a+(B>>((x-s+9)%9)&1),0)).every(v=>v>=3))
  win.push(B.toString(2).replaceAll("0","").length);
}
if(Math.min(...win)!==8)throw Error("nine-site case");
```

Archive draws: the [Collatz multiplicative horizon audit](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/collatz_mod6_20260917_scaffolding_audit.md) separates residue reachability from a true first crossing; the balanced-digit argument here is only a reachability statement. The [tournament frontier](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/hardy_a000568_verified_frontier_20261211.md) separates local mark profiles from physically distinct faults: here the overlap graph is needed, not just |S|. The [marked cyclotomic Kummer intake](https://github.com/eliottcassidy2000/math/commit/15b5f16216c4bddb104b80ee92c3ef455274d638) suggests selecting the first precision at which a missing class is witnessed; projecting at the first deficient depth digit is the equivalent certificate here. None settles Gilbreath's prime-2 wall.
