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
