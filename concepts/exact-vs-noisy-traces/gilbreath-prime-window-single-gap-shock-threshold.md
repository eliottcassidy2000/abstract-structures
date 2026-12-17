# Prime-window single-gap shocks: exact integer thresholds behind frozen residues

Start with the two consecutive-prime windows in [the actual width-eight census](https://github.com/eliottcassidy2000/math/blob/8995dd69c3f3326925ceb7fcc0c404323dfd23ff/research/gilbreath-homometric-word-pairs-hide-independent-mersenne-gap-bits.md). Keep every prime residue mod 4 and both named boundary gap words fixed. Increase just one original (full) gap j by 4h, with j=8,…,126 counted from zero and h>0. As an integer input tape, this translates the later labels by 4h; it is not claimed those labels are still prime. The question is what magnitude of this invisible change survives to the actual integer output.

At depth 128, counted from the prime row at depth 0, the unedited output is eight integer zeros in both windows. The exact first successful single-gap increases are:

| Window starts at | First nonzero entry | First all eight nonzero |
|---:|---|---|
| 62,312,617 | +84, only site 13: (4,4,0,0,0,0,0,0) | +96, only site 13: (8,8,4,4,8,8,8,8) |
| 71,475,221 | +92, only site 35: (4,4,4,4,0,0,0,0) | +128, only site 95: (4,4,4,4,4,4,4,4) |

At prime-row depth 127 (one earlier), the first starts with eight twos and the second with eight zeros. The same minimal +84 and +92 changes first break those earlier rows, at the same sites. The first changed earlier row is (2,6,2,2,2,2,2,2); the second is (0,4,0,4,0,0,0,0). This tracks the unnormalized full difference; dividing by two recovers the first window's eight ones in the prior report. The first prime after the last gap is 62,314,949 or 71,477,717 respectively.

## Exact unbounded single-site response

For any fixed finite base tape, replace gap j by gap j+T, T≥0. Every cell is eventually affine in T, with slope either zero or one. At a parent pair with affine data (a,b),(c,d), if a=c the new data are (0,|b−d|). Otherwise they are (1,(a−c)(b−d)): the slope difference is ±1. The threshold for this particular local affine formula is max(0,−(a−c)(b−d)); include the ancestral thresholds when using it. Thus the maximum of these local thresholds is an exact common onset for the *whole triangle* to agree with its eventual affine descriptions. Necessity for the whole triangle follows by choosing a maximizing cell: if every ancestor and that cell were already given by the affine formulas at a smaller T, its two affine parents would force the opposite sign. A threshold for the last row alone may be lower.

The slope array is exactly a single-site Pascal triangle modulo two, because abs(a−c) of two bits is XOR. At gap-depth 127 all 128 binomial coefficients are odd. Each of the specified 119 middle sites therefore eventually drives every output linearly, even though changing it by any multiple of four preserves the entire mod-4 tape. The maximum exact whole-triangle onsets over those 119 sites are 6,052 and 2,260, respectively. For example the centrally marked j=63 of the second window has *exact eventual row* (T−144,…,T−144) for T≥144. The smaller shock at j=95 establishes that a rightmost large Orange regime is not needed to produce the first all-eight change.

This relates three old archive mechanisms without identifying them: [tropical five-face packet](https://github.com/eliottcassidy2000/math/commit/8f999e50ca16a7b1d7ee4a84aef5e57f90e4afb1) motivates keeping affine branches and their switching thresholds; [Vieta perfect aliquot carriers](https://github.com/eliottcassidy2000/math/commit/8f7e73b7589c84362992545318c6defb6c48db57) motivates distinguishing the numerical equality from its arithmetic realization; [Sierpiński tournament substitution](https://github.com/eliottcassidy2000/math/commit/09bb9668ec1833f122a2ab02d68c8b686f20f6d1) illustrates recursion of the surviving support. Here the Sierpiński array measures an exact integer *slope*, not only an input parity.

## Replay
~~~js
function prime(n) {
  if (!(n&1)) return n===2;
  for (let p=3;p*p<=n;p+=2) if (n%p===0) return false;
  return n>1;
}
for (const [p0,first,all,cut] of [[62312617,84,96,6052],[71475221,92,128,2260]]) {
  let ps=[]; for(let n=p0;ps.length<136;n+=2) if(prime(n)) ps.push(n);
  const gaps=ps.slice(1).map((n,i)=>n-ps[i]);
  const fold=(j,T,depth)=>{
    const a=Int32Array.from(gaps); a[j]+=T;
    for(let t=0;t<depth-1;t++) for(let i=0;i<a.length-t-1;i++) a[i]=Math.abs(a[i+1]-a[i]);
    return Array.from(a.slice(0,8));
  };
  let onset=0;
  for(let j=8;j<=126;j++){
    let r=gaps.map((b,i)=>[+(i===j),b]);
    while(r.length>8) r=r.slice(1).map(([a,b],i)=>{
      let [c,d]=r[i],x=a-c,y=b-d;
      if(!x)return [0,Math.abs(y)];
      onset=Math.max(onset,-x*y); return [1,x*y];
    });
    if(!r.every(([a])=>a===1))throw Error("slope");
  }
  if(onset!==cut)throw Error("onset");
  for(const depth of [127,128]){
    let base=fold(0,0,depth),f=0,k=0;
    for(let T=4;T<=all;T+=4)for(let j=8;j<=126;j++){
      const v=fold(j,T,depth);
      if(!f&&v.some((n,i)=>n!==base[i]))f=T;
      if(!k&&v.every((n,i)=>n!==base[i]))k=T;
    }
    if(f!==first||(depth===128&&k!==all))throw Error("cutoff");
  }
}
~~~

Neither result concerns the leading left wall or gives a prime-perturbation theorem. The arithmetic target is now concrete: one needs an interior magnitude constraint, not just consecutive-prime mod-4 word counts, that can rule out such integer shocks on admissible inputs.
