# One longer gap: exact arithmetic-wheel cooling cutoffs

The [two-prime cap-four contraction](https://github.com/eliottcassidy2000/math/blob/main/research/gilbreath-cap-four-two-prime-local-proof.md) cools after four normalized difference rows if all ordinary gaps are at most eight. Permit **at most one** longer gap in the whole dependency cone. For increasing odd sites, with ordinary gap bound 10,12,14 respectively, the sharp first all-binary depths under full prime **admissibility** are

    maximum ordinary gap    10   12   14
    sharp binary depth      18   23   23.

Admissibility means the sites of that cone do not cover all residues of any prime. Therefore the upper bounds apply to arbitrary actual prime cones all above 23 in these three classes. Sharpness here is for arithmetic admissibility, not for consecutive-prime realization. In a scan of consecutive primes through 10,000,000, the largest hot depth encountered with at most one longer gap and maximum gap at most 14 was 11, for the block from 1,225,061 to 1,225,127 with half-gaps (3,3,3,4,3,2,1,5,1,3,3,2). This is not a proof that 11 is sharp for genuine primes.

## Compression and complete replay

If an apex is >1, at least one parent is >1, since a difference of binary entries is binary. Grow hot cones by one gap at either end, keeping the unique-long-gap marker and the starting site modulo 15015. Require every site to be coprime to 15015. For 17,19,23 it suffices to test that the partial sums omit a residue, since the allowed starts at these primes combine independently with the base by CRT. Primes ≥29 cannot see all classes at the widths needed. At the last hot width there are respectively 2,4,8 pairs (start residue modulo 15015, gap word). At the next width there are none; the parent test rules out every greater width too. The finite certificates grow only from a proved hot parent, not from conjectured random residue behavior.

```js
const W=15015, primes=[3,5,7,11,13], extra=[17,19,23];
const unit=Array.from({length:W},(_,r)=>primes.every(p=>r%p));
function census(C,N){
  let F=new Map();
  for(let r=0;r<W;r++)if(unit[r])for(let h=2;h<=C;h++){
    const s=(r+2*h)%W;
    if(unit[s])F.set(r+':'+h,[r,s,h>4,[h]]);
  }
  let counts=[F.size];
  for(let n=2;n<=N;n++){
    let G=new Map(),seen=new Set();
    function add(r,s,used,a){
      const key=r+':'+a.join(',');
      if(seen.has(key))return; seen.add(key);
      const z=a.slice();
      for(let k=z.length-1;k>0;k--)for(let i=0;i<k;i++)z[i]=Math.abs(z[i]-z[i+1]);
      if(z[0]<=1)return;
      for(let p of extra)if(n+1>=p){
        let b=0,mask=1;
        for(const h of a){b=(b+h)%p;mask|=1<<b;}
        if(mask===(1<<p)-1)return;
      }
      G.set(key,[r,s,used,a]);
    }
    for(const [r,s,used,a] of F.values())for(let h=1;h<=(used?4:C);h++){
      const l=(r+W-2*h)%W,t=(s+2*h)%W,k=used||h>4;
      if(unit[l])add(l,s,k,[h,...a]);
      if(unit[t])add(r,t,k,[...a,h]);
    }
    counts.push(G.size); F=G;
  }
  return counts;
}
for(const [c,n,last] of [[5,19,2],[6,24,4],[7,24,8]]){
  if(census(c,n).slice(-2).join()!==last+',0')throw Error('cutoff');
}
```

## Why this needs arithmetic beyond the first two primes

The two-prime wheel alone cannot give even a finite cutoff once one gap of 14 is allowed. Start at any odd site x≡2 mod 15 and take the half-gap word

    7, (3,2,1,2,1,2,3,1), (3,2,1,2,1,2,3,1), ...

After the first gap the site has residue 1. The cycle adds 30 in physical coordinates and uses only residues coprime to 15. The periodic tail's integer difference row is zero after eight steps; its left-edge trace until then is (3,1,0,0,0,0,0,1). The marked first cell, started at 7, therefore reaches 2 at depth eight and remains 2 forever. This is an exact integer counterexample to transferring the two-prime contraction unchanged to the one-exception case, not a prime sequence. The combined wheel and integer parent filter overcome the obstruction for the actual bounded-gap class above. As a possible next move, use the terminal bank to test two exceptions with a prescribed separation, rather than weakening the cap on the whole triangle.