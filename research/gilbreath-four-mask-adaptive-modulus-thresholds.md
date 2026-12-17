# Feedback does not lower the four-mask modulus thresholds

On the four-site near-dyadic mask, with at most one arbitrary wrong report, the least modulus permitting **four** reads is still 11 even with feedback; the least permitting **three** is still 17. At modulus 5, five reads are necessary in the worst case, but an adaptive bank can identify all clean masks in four and use the fifth only on some faulty transcripts, without rereading any report partition.

This keeps the same address and guarded factors as the [fixed mod-five bank](https://github.com/eliottcassidy2000/math/blob/67aaec3582be59c936d85a46ae16cd153feab92d/research/gilbreath-mod-five-four-mask-bits-exact-five-error-correcting-reads.md) and the [fixed modulus thresholds](https://github.com/eliottcassidy2000/abstract-structures/blob/25beee2bd7192c4f4ef7923f9ebe991102349871/research/gilbreath-four-mask-modulus-first-three-four-read-threshold.md). The modulus is fixed throughout each adaptive protocol. Zero entries and arbitrary lies in the entire residue alphabet are allowed.

## Exact decision test

Keep disjoint sets C (masks consistent without a lie) and E (masks consistent using the lie). For each query and potential answer y, let B_y be its genuine-answer fiber. Its successor is
```
C' = C ∩ B_y,
E' = (E ∩ B_y) ∪ (C \ B_y).
```
A node stops exactly when at most one mask remains possible. This recurrence permits all adaptive choices, so exhausting it rules out protocols, not just banks. Two reports with the same partition of masks are equivalent for this test even if the residue labels differ: the adversary can return any symbol, and one may relabel every branch. Empty fibers are retained as legal corrupt reports. The constant partition can be dropped: simulate its known answer, since any protocol succeeding with the full original budget must also succeed on that branch.

Two useful prunes are exact necessary conditions. With d queries left, transcript packing requires |C|(1+(m−1)d)+|E|≤m^d, since each clean hypothesis has one no-lie and (m−1)d distinct one-lie transcripts after padding a short decision tree. Also if two clean masks remain and d≤2, success is impossible. If the next answer is the same for both masks they remain clean with at most one read left; otherwise a genuine answer for one makes the other a spent-lie rival, and one final read cannot distinguish the clean mask (which can lie) from that rival. In particular, a three-read protocol requires its first report to be injective.

For the clean-path bound use a second counter: once its budget expires, a node with a clean candidate must already be resolved. This gives the exact optimum among protocols whose total worst-case budget is five. The distinct variant marks previously used partitions; it is only needed to exhibit the no-reread strategy, not for lower bounds.

## Exhaustive reproducible certificate

The four-read successes for moduli 2 through 17 are exactly 11, 13, 14, 15, 16, 17. Modulus 12 is a genuine hole; allowing adaptive choices does not fill it. The three-read success in this range is just 17. At modulus 5, no protocol of worst-case length five can promise at most three reads on all clean masks; the returned four-clean/five-worst tree uses distinct partitions on each path. Here f_j=max(1,s+1−4j) if j is unguarded, and f_j=1 otherwise.

```js
function audit(m,H,C=H,distinct=false){
 const rows=[],seen=new Set;
 for(let s=0;s<16;s++)for(let T=0;T<16;T++){
   const f=Array.from({length:4},(_,j)=>(T>>j&1)?Math.max(1,s+1-4*j)%m:1);
   const b=Array(m).fill(0);
   for(let x=0;x<16;x++)b[f.reduce((a,v,j)=>(a*(x>>j&1?v:1))%m,1)]|=1<<x;
   const v=b.filter(Boolean),key=v.sort((x,y)=>x-y).join();
   if(v.length<2||seen.has(key))continue;
   seen.add(key);rows.push({s,T,b});
 }
 const pop=x=>{let k=0;for(;x;x&=x-1)k++;return k;}, memo=new Map;
 function solve(c,e,d,k,used=0n){
   if(pop(c|e)<=1)return [];
   if(!d||k<=0&&c||pop(c)*(1+(m-1)*d)+pop(e)>m**d||(d<=2&&pop(c)>1))return null;
   const key=[c,e,d,k,distinct?used:0n].join();if(memo.has(key))return memo.get(key);
   for(let i=0;i<rows.length;i++){
     const bit=1n<<BigInt(i); if(distinct&&(used&bit)) continue; const sons=[];let ok=true;
     for(const b of rows[i].b){let t=solve(c&b,(e&b)|(c&~b),d-1,k-1,used|bit);if(t===null){ok=false;break;}sons.push(t);}
     if(ok){const t=[i,sons];memo.set(key,t);return t;}
   }
   memo.set(key,null);return null;
 }
 return {rows,tree:solve(65535,0,H,C),states:memo.size};
}
const good4=[],good3=[];
for(let m=2;m<=17;m++) {
 if(audit(m,4).tree)good4.push(m);
 if(audit(m,3).tree)good3.push(m);
}
if(String(good4)!=="11,13,14,15,16,17"||String(good3)!=="17")throw Error("threshold");
if(audit(5,5,3).tree||!audit(5,5,4,true).tree)throw Error("clean latency");
```

The [adaptive-pivot atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/adaptive-pivot-charging/README.md) suggested pricing the remaining hypothesis classes rather than the number of active entries. Three independent archive draws informed the exact check: [ternary Lucas two-omission windows](https://github.com/eliottcassidy2000/math/commit/a165e9f962778573e12b84204a067dc4339bc7de) separate forbidden combinations from individual bad reads; [first discrepancy p-adic probes](https://github.com/eliottcassidy2000/math/commit/b1970831792659fb346a207aa90de59fa79ca65b) distinguish naming the first differing answer from recognizing its later consequence; [radix-seven address banks](https://github.com/eliottcassidy2000/math/commit/7a7adcb5cd02ece09b356ede32c9c362d3f4584b) make physical probe availability part of the lower bound. This is a finite abstract readout theorem, not a prime-occurrence law or a Gilbreath wall certificate.
