# A pooled error across signs, spans and bits has exact fixed price seven

Use width seven, ordinary prime-gap cap 14, at most two gaps above 8, and no endpoint pin. The alphabet is the set of arithmetically admissible half-gap words. Top parity is trusted. Count the full ternary direction log as baseline; an additional observation is one half-span residue or one named second bit of an entry of the difference triangle. The array of extra observations is fixed before reading anything. **One error total** can corrupt any direction, residue or second-bit report. Recover the first strictly positive hot depth, with depth zero excluded.

The minimum fixed number of extra reports is **seven on the wheel**: one half-span residue mod 5 (or 7) and six second bits, or residues mod 5 and 7 and five bits. This is different from [one bad sign *plus* one bad fresh bit](https://github.com/eliottcassidy2000/math/blob/5e2e497cbd02f3900a3875a0412154dde26a4404/research/gilbreath-wrong-sign-span-mod5-mod7-fresh-faults.md), and from the [pooled no-span repair with third bits](https://github.com/eliottcassidy2000/math/blob/29d952cebafe5c2cc35ef8de9f72d142325f536e/research/hardy-gilbreath-width-seven-single-pooled-error.md). The bit menu here contains only second bits.

| Half-span reports | Number of residual pair constraints | Minimum fresh bits | One optimal bit mask |
|---|---:|---:|---:|
| none | 983 | impossible | — |
| mod 3 | 345 | 7 | 144736323 |
| mod 5 | 273 | 6 | 142868547 |
| mod 7 | 259 | 6 | 10518595 |
| mod 3 and 5 | 168 | 5 | 10489859 |
| mod 5 and 7 | 128 | 5 | 77827 |
| mod 7 and 8 | 127 | 5 | 5187 |
| arbitrarily many, equal-span pairs alone | 85 | 5 | 5187 |

A bit mask is in triangular row-major order, with the top-left cell at bit zero. For mod 5 and 7, the five (depth, zero-based column) sites are (0,0),(0,1),(1,5),(2,0),(2,3).

## Proof and replay

Two realizations that agree on trusted parity and disagree on target label must have report distance at least three. Let `s` be their direction distance, `d` the half-span difference, and `z` the XOR of their full second-bit masks. For chosen span moduli `M`, their residual obligation on a fresh bank `B` is

    popcount(B & z) >= 3 - s - #{q in M : d mod q != 0}.

Nonpositive obligations can be dropped. Generate the 983 pairs with `s<=2` using the [linked wheel replay](https://github.com/eliottcassidy2000/math/blob/5e2e497cbd02f3900a3875a0412154dde26a4404/research/gilbreath-wrong-sign-span-mod5-mod7-fresh-faults.md); retain the sign distance alongside the two existing fields. That replay generates all 10,146 admissible words (the prime window has eight sites, so only 2,3,5,7 can be obstructing), in 128 parity classes. The no-span blocker is `3354333` versus `7354333`: distance two in signs and zero in second bits. The 85 equal-span constraints apply to *every* possible number of span reports, even arbitrary functions of the exact span; four bits fail these alone. A single span report is no stronger than reporting the exact span once, which still needs six bits. Equivalently every nonzero span displacement has absolute value at most 12, so mod 13 represents the most informative possible single comparison on these pairs and needs six. The only single moduli requiring at most six bits are 5,7,8,9,10,11,12 and every modulus above 12. These facts prove the global seven-report minimum.

Use the following replacement for the earlier fixed-bank routine. Try caps `k` in increasing order; return `-1` for failure. At every branch take a deficient constraint. Every completing bank must include some `d`-subset of that constraint's still-available cells, so this recursion is exhaustive and does not assume independence of cell reads.

```js
function feasible(as,k){
 const seen=new Set();
 function dfs(M){
  if(seen.has(M))return -1; seen.add(M);
  let A=0,D=0,C=Infinity;
  for(const [a,t] of as){
   const d=t-pc(a&M); if(d<=0)continue;
   const b=a&~M,n=pc(b);
   if(n<d || k-pc(M)<d)return -1;
   let c=1;for(let i=0;i<d;i++)c=c*(n-i)/(i+1);
   if(c<C){C=c;A=b;D=d;}
  }
  if(!D)return M;
  function take(a,d,u){
   if(!d)return dfs(M|u);
   while(pc(a)>=d){
    const b=a&-a;a^=b;
    const r=take(a,d-1,u|b);if(r>=0)return r;
   }
   return -1;
  }
  return take(A,D,0);
 }
 return dfs(0);
}
// pairs entries are [d,z,s]; mods contains the chosen half-span moduli.
const as=pairs.map(([d,z,s])=>[z,3-s-mods.filter(q=>d%q!==0).length])
              .filter(([,t])=>t>0);
```

This lower bound is over the admissible wheel class, not claimed sharp on finite actual primes. As one check, sieving consecutive primes through 20,000,000 and restricting to realized words already forces five fresh bits under mod 5 or mod 7 alone, and four under mod 5 and 7 jointly. That finite subset does not force the whole wheel lower bound. These are sharp finite readout statements, not estimates for the left wall anchored at prime 2.

## Selecting after the sign report lowers seven to three, sharply on primes

Keep the same single pooled lie, and the same second-bit-only menu plus one optional half-span read. If the entire fresh bank is selected *after* reading the signs but *before* any fresh answer, **three reports suffice**. Half-span modulo 5 or modulo 7 is sufficient; a larger or exact half-span delivers no improvement in the optimal histogram. In fact even requiring that a span read be included never raises the worst case above three, though it changes the distribution at budgets one and two:

| Optional span channel | Mixed transcripts costing 1, 2, 3 | When that read is compulsory |
|---|---|---|
| mod 5 | 2727, 205, 34 | 2587, 320, 59 |
| mod 7 | 2727, 205, 34 | 2612, 306, 48 |
| exact half-span | 2727, 205, 34 | 2612, 306, 48 |

Thus the span can instead be read **first** and the bit locations picked from the sign report alone; this also guarantees a total of at most three. There is no physical bit reread.

For completeness, enumerate received direction logs from each word with either zero or one changed ternary symbol. Keep the parity on the key. Retain each word with remaining allowance (e=1) when the signs were reported truthfully and (e=0) otherwise. For unlike labels in one received fiber, the chosen fresh responses must differ at least (1+e_i+e_j) times. This criterion is both necessary and sufficient by disjoint answer balls, even when one coordinate is a residue with more than two symbols. Pass these pair demands to the same `feasible` routine, extending the bit mask by setting bit 28 exactly when the respective span readings differ. To test a compulsory span report, start its search at `dfs(1<<28)` instead of `dfs(0)`.

```js
const H=new Map();
for(const g of groups.values())for(const a of g){
 const s=a.s.map(x=>x+1).join(''), n=s.length;
 for(let i=-1;i<n;i++)for(let t=0;t<(i<0?1:3);t++){
   if(i>=0 && Number(s[i])===t)continue;
   const key=a.p+'/'+(i<0?s:s.slice(0,i)+t+s.slice(i+1));
   if(!H.has(key))H.set(key,[]);
   H.get(key).push([a,+(i<0)]);
 }
}
for(const q of [5,7,0]){
 const hist={};
 for(const g of H.values()){
   const C=[];
   for(let i=0;i<g.length;i++)for(let j=0;j<i;j++){
     const [a,b]=g[i],[c,d]=g[j];
     if(a.hit===c.hit)continue;
     const delta=sum(a.key)-sum(c.key);
     const z=(a.z^c.z) | ((q?delta%q:delta)!==0 ? 1<<28 : 0);
     C.push([z,1+b+d]);
   }
   if(!C.length)continue;
   let k=1;while(feasible(C,k)<0)k++;
   hist[k]=(hist[k]||0)+1;
 }
 console.log(q,hist);
}
```

**Unconditional lower bound even with fresh feedback.** The words `7623432` and `5423432` occur at prime starts **2,398,523 and 9,493,051**. Trial division throughout the two intervals gives exactly:
```
2398523 2398537 2398549 2398553 2398559 2398567 2398573 2398577
9493051 9493061 9493069 9493073 9493079 9493087 9493093 9493097
```
They give identical parity and direction transcripts, with left-edge heights `7,1,3,0,3,0,3` and `5,1,1,0,1,0,1`. Each has the lie unused; the labels are depth two and never. For any two-query adaptive protocol, answer query one by the first word's true response. Both remain possible, and the first word still has its lie. Then answer query two by the second word's true response along this branch. The final transcript fits both words with at most one error each. This lower bound allows any deterministic fresh read, not just the offered bit locations. In particular there is no gain from fresh feedback for the worst case once an optional span residue is available.
