# Exactly 27 mixed reads protect the full Gilbreath block against one lie

**Finite exact.** In the standard cutoff-2909 forced block, distinguish the actual 25-rank word from every other permitted word, even when one answer is wrong. Reads are distinct and fixed in advance. A read is either unindexed site membership or a single binary digit at a known rank. Distance three from the actual readout to each rival is necessary and sufficient; this is not pairwise decoding between all rivals.

[Weil's five-read result](https://github.com/eliottcassidy2000/math/blob/baeec5290941f20a625116d84b243e4416015190/research/weil-gilbreath-anchor-one-lie-optimal-five-mixed-reads.md) protects just the marked rank. [The nine-digit result](https://github.com/eliottcassidy2000/abstract-structures/blob/9ca6de7b37e9d6498ec39cd04e1375846b1b26c8/abstract-concepts/gilbreath-one-lie-with-indexed-digit-repair.md) minimizes indexed digits with unrestricted sites. Here we minimize the **combined** number of both types for all 25 ranks. The answer is **27**.

## Lower certificate: the closest rivals already force 27

Use just the 29 valid tapes made by replacing a single actual prime with a single admitted composite. For each, retain the full set of physical reads that disagree with the actual tape. Take the incidence components of these sets: two sets are in the same component if there is a chain of intersecting sets. The five components have respectively 18, 1, 6, 1, 3 rivals and 36, 6, 21, 6, 12 usable reads. Reads outside all five do not help on these rivals. The components have disjoint read inventories, so their minima add.

For each component, branch on an unsatisfied rival and every way to add exactly its current deficit in discrepant reads. Every valid extension contains at least one such choice. Identical selected sets can be coalesced; a branch is pruned if its size plus a necessary deficit exceeds the current best. This exact verifier gives minima **10 + 3 + 8 + 3 + 3 = 27**.

## Upper certificate: no farther rival raises the cost

The replay takes one minimum bank from each component and tests the union on all 41,031 non-actual legal tapes. Its closest rivals have distance three. The particular bank has 15 site reads and 12 indexed digits (bit 0 is units):

```
P14957573 P14957737 P14957771 P14957809 P14957821 P14957849 P14957947 C14957561 C14957581 C14957741 C14957759 C14957801 C14957837 C14958007 C14958131 968184:3 968185:2 968185:3 968188:3 968189:2 968190:2 968191:3 968192:4 968193:2 968197:2 968208:2 968208:3
```

P names true-prime inclusion, C names composite exclusion. Neither bank size nor replay is an infinite leading-wall result. The exact 27 differs from the one-erasure minimum 23 and from “use all 35 sites plus nine digits,” which is only a combined upper bound.

## Three archive transfers

- [Weighted tournament subsequence deck](https://github.com/eliottcassidy2000/math/blob/a06a1ef1d71f6e65adb282537e0871d59c3475c5/05-knowledge/results/tournament_word_weighted_subsequence_exact_motif_threshold_20261211.md): preserving the prescribed ordered mod-4 word is the exact legal-subsequence test. The marked digit sees the ordering that a site report omits.
- [Recamán normalizer inverse pair](https://github.com/eliottcassidy2000/math/blob/a06a1ef1d71f6e65adb282537e0871d59c3475c5/research/euclid-recaman-normalizer-one-pair-cube-seam.md): recognition and synthesis require different readouts. The distance test accepts only the right observed word under a faulty report, without identifying the fault or cataloguing rival labels.
- [Reusable divisor screens](https://github.com/eliottcassidy2000/math/blob/8858078b461c9f290bbd0bd1271ed04163b94e96/research/littlewood-gilbreath-rank-free-cap67-25-global-actions.md): covering whole rival discrepancy sets rather than all individual sites makes the incidence structure decisive. Disconnected components here give a provably additive lower certificate.

## Replay

```js
console.log((()=>{
const seq=[14957561,14957573,14957581,14957633,14957653,14957681,14957699,14957729,14957737,14957741,14957759,14957771,14957801,14957809,14957821,14957827,14957837,14957849,14957863,14957893,14957897,14957947,14958007,14958017,14958019,14958029,14958037,14958043,14958049,14958059,14958061,14958103,14958107,14958127,14958131];
const word=[0,0,0,0,0,0,1,0,0,0,1,0,0,1,0,1,0,0,1,0,1,0,1,1,1];

const truth=[14957519,14957573,14957633,14957653,14957681,14957729,14957737,14957771,14957809,14957821,14957849,14957863,14957893,14957897,14957947,14958017,14958019,14958029,14958037,14958043,14958049,14958059,14958061,14958103,14958107,14958127,14958133], C=[14957561,14957581,14957699,14957741,14957759,14957801,14957827,14957837,14958007,14958131],r0=968183;
const good=truth.slice(1,-1), reps=[];
for(const p of good)for(const c of C){
const vals=good.filter(v=>v!==p).concat(c).sort((a,b)=>a-b);
if(vals.every((x,i)=>((x>>1)&1)===word[i]))reps.push({p,c,vals});
}

const act=[...good.map(x=>"P"+x),...C.map(x=>"C"+x)];
const site=new Map([...good,...C].map((x,i)=>[x,1n<<BigInt(i)]));
const dt=good.map((x,i)=>Array.from({length:24},(_,d)=>d<2?0n:(act.push((r0+i+1)+":"+d),1n<<BigInt(act.length-1))));
const mask=v=>v.reduce((m,x,i)=>{m^=site.get(x);let t=x^good[i];while(t){let b=t&-t;t^=b;m|=dt[i][31-Math.clz32(b)]}return m;},good.reduce((m,x)=>m|site.get(x),0n));
const M=reps.map(o=>mask(o.vals)), W=[];
let D=0n;for(const m of M)D|=m;
const comp=[];for(const m of M){let q=m;for(let i=comp.length-1;i>=0;i--)if(comp[i]&q){q|=comp[i];comp.splice(i,1);}comp.push(q);}
const bits=m=>{const a=[];for(;m;){let b=m&-m;m^=b;a.push(b);}return a};
const label=m=>bits(m).map(b=>act[b.toString(2).length-1]);
const out=comp.map(q=> ( {acts:label(q),rows:M.filter(m=>m&q).map(label)} ));

const pop=m=>{let n=0;for(;m;m&=m-1n)n++;return n;};
function solve(masks,K=3,bound=99){
 let best=bound,ans=[],seen=new Set();
 const choose=(n,k)=>k===1?n:k===2?n*(n-1)/2:n*(n-1)*(n-2)/6;
 function go(m,c){
  if(c>best||seen.has(m))return;seen.add(m);
  let todo=null,min=Infinity,cost=0;
  for(const f of masks){
   const need=K-pop(f&m);if(need<=0)continue;
   if(c+need>best)return;
   const d=f&~m,n=pop(d),t=choose(n,need);
   if(t<min){min=t;todo=d;cost=need;}
  }
  if(todo===null){if(c<best){best=c;ans=[];}ans.push(m);return;}
  function add(u,a,k){if(!k){go(m|a,c+cost);return;}while(u){const b=u&-u;u^=b;add(u,a|b,k-1);}}
  add(todo,0n,cost);
 }
 go(0n,0);return {best,ans,n:ans.length,seen:seen.size};
}
const sol=comp.map(q=>solve(M.filter(m=>m&q)));

const bank=sol.reduce((m,x)=>m|x.ans[0],0n);
let n=0,bad=0,min=99,example;
function visit(i,j,A){
 if(i===good.length){if(A.every((x,k)=>x===good[k]))return;n++;const m=pop(mask(A)&bank);min=Math.min(min,m);if(m<3){bad++;if(!example)example=[A,label(mask(A))]};return;}
 for(let k=j;k<=seq.length-(good.length-i);k++)if(((seq[k]>>1)&1)===word[i])visit(i+1,k+1,[...A,seq[k]]);
}
visit(0,0,[]);
if(String(sol.map(x=>x.best))!=="10,3,8,3,3"||n!==41031||bad!==0||min!==3||pop(bank)!==27)throw Error("certificate");
return {sums:sol.map(x=>x.best),n,min,bank:label(bank)};
})());
```
