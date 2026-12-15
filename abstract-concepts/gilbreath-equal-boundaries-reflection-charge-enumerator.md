# Equal Gilbreath boundary traces: exact dyadic charge polynomial

The [equal-trace atlas input](https://github.com/eliottcassidy2000/abstract-structures/blob/1a1b51a52ad370574e8705386062e029b10d3af0/abstract-concepts/gilbreath-two-boundary-trace-pascal-and-integral-carry.md) separates marked parity from integer height. [Nemenyi](https://github.com/eliottcassidy2000/each-problem/blob/ac24f444382419479c35c17e42caadccc481221d/gilbreath/equal-boundary-trace-involution-and-width-parity.md) counts equal raw traces; [Euclid](https://github.com/eliottcassidy2000/each-problem/blob/21affb15ff0f358920dfd5e6d14b856fd07301f6/gilbreath/dyadic-packet-optimal-charge-by-residue-fold.md) prices unrestricted pairs. The joint question is whether requiring equality makes the cheapest compatible pair more expensive, and what it does to the rest of the costs.

Let T be a power of two; L the initial suffix width; S the residue-folded initial word; U the Pascal-transformed common boundary word, of length T. Euclid's identity with the same U on both sides reads S_i=U_(T-1-i)+U_(i-L) mod 2, with indices mod T. Set j=i-L and sigma(j)=-1-L-j. Each fixed point of sigma requires a zero syndrome. Each two-cycle requires equal syndrome on its two entries. These conditions are sufficient.

Suppose f fixed points pass, b two-cycles have syndrome one, and g two-cycles have syndrome zero. A fixed point contributes either 0 or 2 to the total charge (the common bit is used on both ends). A one-cycle pair with nonzero syndrome, i.e. a two-cycle with syndrome one, contributes exactly 2 with two orientations. A zero-syndrome two-cycle contributes either 0 or 4. Thus the generating polynomial of all compatible **equal** endpoint words, counted once, is

    2^b q^(2b) (1+q²)^f (1+q⁴)^g.

The minimum 2b=wt(S) equals the unrestricted minimum whenever equality is feasible, but equality may eliminate most realizations. For even L and T>=2, f=0 and charge modulo 4 is fixed by S. For odd L and T>=2, f=2 and a fixed channel can change it by 2. This supplies the dyadic reflection explanation of the width-parity jump and identifies the two free one-site switches. Verified the complete histogram by 1,050,696 (T,L,S,U) comparisons at T=1,2,4,8.

## Actual binary packets through prime 200,000

For eight appends at the marked fixed cut, using the original eligibility and rejecting nonbinary incoming integers:

| Initial width | Genuine equal traces | Total charge ≤2 | Hit own suffix's minimum |
|---:|---:|---:|---:|
|64|75|3|22|
|65|63|6|6|
|256|70|2|27|
|257|69|2|6|
|512|65|2|18|
|513|65|1|6|

In particular, both 512 and 513 have 65 genuine equal traces; 18 versus 6 actually hit their own minimum. These samples overlap. Equal traces don't give an infinite supply of cheap packets. When sliding the cut to look for cheap packets, both the exact reflection and its fixed points change with width; don't identify the pre-shift matching condition with the post-shift one.

## Three unrelated archive draws

- [Delannoy diagonal-step tally](https://github.com/eliottcassidy2000/math/blob/b7167e2996d1bac2764555795a6bbd1db3571a83/05-knowledge/results/gk_extend_s112.out): the archived g_k(2)=2k line shows a count uniform in k; the diagonal-step identity in its commit counts marked paths, not just existence of a path. Here the whole charge polynomial distinguishes cases with the same minimum.
- [Cooper–Apéry half-period](https://github.com/eliottcassidy2000/math/blob/afd2430733dede632aac3ba65c984caf1030e59d/01-canon/theorems/THM-4669-cooper-s7-and-apery-numbers-agree-at-the-half-period-modulo-p-squared.md): its k↔n−k antisymmetry cancels a linear perturbation before reduction mod p². Here reflection removes redundancy in the binary constraint, while the fixed points must be treated separately. These are different cancellations.
- [Synchronous tournament solution audit](https://github.com/eliottcassidy2000/math/blob/722e29c0e851ac71755b90d0f038389ba9f80226/05-knowledge/results/session97_overnight_arithmetic_carriers_20261029/audit/check_tournament_solution_independent.py): the same rigid strong host has different winner sets under two distinguished arc choices, even though relabeling transports each solution. Likewise a passing suffix can permit many equal boundary words without actual primes selecting the cheapest.

## Prime replay

```js
function census(N=200000,T=8){
 const mask=(1<<T)-1,z=3&mask,zi=mask;
 const mul=(a,b)=>{let r=0;for(let j=0;j<T;j++)if(b>>j&1)r^=a<<j;return r&mask;};
 const p=[1],q=[1];for(let i=0;i<520;i++){p.push(mul(p.at(-1),z));q.push(mul(q.at(-1),zi));}
 const a=new Uint8Array(N+1),P=[];for(let n=2;n<=N;n++)if(!a[n]){P.push(n);for(let j=n*n;j<=N;j+=n)a[j]=1;}
 const B=[64,65,256,257,512,513].map(w=>{let S=new Uint8Array(1<<T);
  for(let c=0;c<1<<T;c++){let y=0;for(let i=0;i<T;i++)if(c>>i&1)y^=(q[i+1]^p[w])<<i;S[y&mask]++;}
  return {w,S,total:0,possible:0,real:0,hist:Array(9).fill(0),optimal:0,pending:[]};
 });
 const A=new Int32Array(P.length);let L=0;
 for(let n=2;n<P.length;n++){let x=(P[n]-P[n-1])/2,hot=-1;
  for(let j=0;j<L;j++){const prev=A[j];A[j]=x;if(x>1)hot=j;x=Math.abs(x-prev);}A[L++]=x;
  for(const o of B){
   for(const v of o.pending){if(A[v.m]<=1&&A[v.m]===A[L-1]){v.c|=A[v.m]<<v.age;v.age++;}else v.age=-1;if(v.age===T){o.real++;let pc=0;for(let i=0;i<T;i++)if(v.c>>i&1)pc^=p[i];let h=0;for(let j=0;j<T;j++)h+=(pc>>j)&1;o.hist[h]++;let b=0;for(let j=0;j<T;j++)b+=(v.fold>>j)&1;o.optimal+=2*h===b;}}
   o.pending=o.pending.filter(v=>v.age>=0&&v.age<T);
   if(L<2*o.w||n+T>=P.length)continue;
   const m=L-o.w; if(hot>=m||x>1)throw Error('nonbinary initial suffix');let b=0;
   for(let j=0;j<o.w;j++)if(A[m+j])b^=p[j];o.total++;
   if(o.S[b]){o.possible++;{let fold=0;for(let j=0;j<T;j++)if(b>>j&1)fold^=p[j];o.pending.push({m,age:0,c:0,fold});};}
  }
 }
 return B.map(({w,total,possible,real,hist,optimal})=>({w,total,possible,real,hist,optimal}));
}
console.log(census());
```
