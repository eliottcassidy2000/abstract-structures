# Feedback saves one pooled read at the five-hot Gilbreath seam, but cannot lower the short product thresholds

Two different goals are involved: certifying that a carry state cools, and recovering every bit of an abstract palette. They have different feedback laws.

## Genuine 1279-to-1301 seam: exactly six pooled reads with one false report

The [four-parity certificate](../abstract-concepts/gilbreath-five-hot-seam-four-pooled-parities.md) gives four linear probes on the actual five-hot initial state. A zero four-bit syndrome certifies cooling after the known drive 10001. It also exhibits a 4-dimensional affine space of valid initial states containing the actual state and 15 noncooling alternatives. The syndrome on that space is invertible. Fixed pooled reads need seven to correct one lie; feedback reduces certification to exactly six. This handles a wrong parity report, not a wrong drive letter.

In general, for the decision zero versus nonzero in a k-bit register with one wrong parity answer, adaptive parity queries require exactly k+2 reads:

* Read the k coordinates in order. Upon the first 1, measure that parity twice more. If either repeat says 1, the register is nonzero. If both say 0, the first 1 was the lie. All unseen coordinates can now be read without redundancy. If the initial k results are all 0, measure their total XOR twice. Return nonzero exactly when both report 1. Indeed a nonzero register could have produced the initial all-zero sequence only by hiding a unique 1, thus exhausting the lie. Every repeated query is a fresh report.
* For the lower bound, suppose k+1 reads suffice and fix the transcript 100…0, possible at the zero register. Pad early stops if needed. Write L for the first functional and M for the matrix of the remaining k, selected along this transcript. Every nonzero vector in the kernel of M can imitate the transcript with at most one lie (possibly at the first query), so M must be invertible. Now take the M-preimage of each unit vector. If L is 1 there, the register can imitate the transcript with one later lie. Hence L vanishes on a basis, so L=0. More generally, take the transcript with a single 1 **at the first nonzero functional on the all-zero path**. Any preceding zero functionals carry no information on that transcript; fewer than k suffix probes already leaves a nontrivial kernel. With exactly k suffix probes the basis contradiction applies. If the all-zero path never asks a nonzero functional, no algorithm distinguishes any inputs. The argument holds on any affine bad subspace after subtracting the reference answers.

The sharpness uses the 15 actual bad alternatives rather than assuming all nonzero checksums fail on the full height box. No claim about future prime seams follows.

## Product-address palette: the least moduli for three and four reads do not change

In the [four-mask address chart](gilbreath-four-mask-modulus-first-three-four-read-threshold.md), allow selection of later address/guard pairs based on previous reports. The minimum worst-case counts at q=2 through 11 are respectively **9, 8, 6, 5, 7, 5, 5, 5, 5, 4**. In particular composite modulus 6 needs more reads than modulus 4. The least modulus for four reads is still 11, and the least for three remains 17.

For three reads, the very first query of any one-error identification protocol must be injective: if two masks have the same first clean reply, of the two remaining reads the next either separates them or does not. If it separates them, one history can lie on this read and both histories can match on the final read using the other history's lie. If it does not separate them, either history uses its lie on the final read. So an ambiguous first reply cannot identify both. Conversely, three separate measurements of one injective row suffice. The linked fixed-bank proof already settles which modulus first admits such a row.

For the full small-modulus budget, keep sets A and B of masks consistent with zero and exactly one wrong report. For a row fiber F, update to (A∩F, (B∩F)∪(A\\F)). These sets contain all and only possible masks after that reply. Induct on the budget, minimizing across query rows and taking the worst reply. The capacity cut |A|(1+d(q−1))+|B|≤q^d is valid even with feedback: each clean candidate generates 1+d(q−1) distinct transcripts through the first erroneous position and its symbol; an already-spent candidate generates one. The following self-contained replay exhausts all addresses and guards.

```js
const pop = new Uint8Array(65536);
for(let i=1;i<65536;i++)pop[i]=pop[i>>1]+(i&1);
function feasible(q,D){
 const rows=new Map();
 for(let s=0;s<16;s++)for(let g=0;g<16;g++){
   const F=Array(q).fill(0);
   for(let x=0;x<16;x++){
     let v=1;
     for(let j=0;j<4;j++)if((x&g)>>j&1)v=v*Math.max(1,s+1-4*j)%q;
     F[v]|=1<<x;
   }
   rows.set(F.join(','),F);
 }
 const memo=new Map();
 function win(a,b,d){
   if(pop[a|b]<=1)return true;
   if(!d || pop[a]*(1+d*(q-1))+pop[b]>q**d)return false;
   const k=a+65536*b+4294967296*d;
   if(memo.has(k))return memo.get(k);
   for(const F of rows.values()){
     if(F.every(f=>win(a&f,(b&f)|(a&~f),d-1))){
       memo.set(k,true);return true;
     }
   }
   memo.set(k,false);return false;
 }
 return win(65535,0,D);
}
[9,8,6,5,7,5,5,5,5,4].forEach((d,i)=>{
 if(feasible(i+2,d-1)||!feasible(i+2,d))throw Error(i+2);
});
```

## Two wrong reports modulo five: seven with feedback rather than nine

The [exact fixed-bank result](https://github.com/eliottcassidy2000/math/blob/7ed41df3e99c9b083d877fa4a59a2520ce39ae23/research/heraclitus-gilbreath-mod-five-four-mask-all-fault-budgets.md) takes nine reads for two wrong symbols. In the same model with feedback, seven are necessary and sufficient. Use a third set C for candidates that have spent both lies. It updates to (C∩F)∪(B\\F), using the pre-report B. Each clean candidate can generate 1+4d+16 binom(d,2) suffix transcripts. An already once-wrong candidate can generate 1+4d; a twice-wrong candidate one. Distinct candidates must support disjoint transcripts. Here is the exact replay of infeasibility at six and feasibility at seven. It also works with zero reports and repeated physical measurements.

```js
const p = new Uint8Array(65536), rows=new Map();
for(let i=1;i<65536;i++)p[i]=p[i>>1]+(i&1);
for(let s=0;s<16;s++)for(let g=0;g<16;g++){
 const F=Array(5).fill(0);
 for(let x=0;x<16;x++){
  let v=1;
  for(let j=0;j<4;j++)if((x&g)>>j&1)v=v*Math.max(1,s+1-4*j)%5;
  F[v]|=1<<x;
 }
 rows.set(F.join(','),F);
}
const memo=new Map();
function win(a,b,c,d){
 if(p[a|b|c]<=1)return true;
 if(!d||p[a]*(1+4*d+8*d*(d-1))+p[b]*(1+4*d)+p[c]>5**d)return false;
 const key=a+65536*b+4294967296*c+281474976710656*d;
 if(memo.has(key))return memo.get(key);
 for(const F of rows.values())if(F.every(f=>
  win(a&f,(b&f)|(a&~f),(c&f)|(b&~f),d-1))){
   memo.set(key,true);return true;
 }
 memo.set(key,false);return false;
}
if(win(65535,0,0,6)||!win(65535,0,0,7))throw Error("feedback threshold");
```
