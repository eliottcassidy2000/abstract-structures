# Exact register for the zero-surplus fourth-exponent gaps at 6.93

Assume a hypothetical positive Collatz cycle all of whose odd sites are in [a,6.93a), with a≥25339. Write its inverse odd step with b halvings as x↦(2^b x−1)/3. As in the [fourth-exponent spacing proof](https://github.com/eliottcassidy2000/math/blob/e35cb798a6c01bb11ad5642e293c483bc4c463a7/research/heraclitus-collatz-0110-fourth-exponent-spacing-693.md), b≤4 and every source of b=4 lies in [a,S), S=(20.79a+1)/16. A gap starts with b=4 and ends just before the next b=4; its odd length is j and total halvings B. Every gap has j≥5. Its signed charge 2B−3j is at least one: if nonpositive, the destination is less than (sqrt(8)/3)^j S<a. Charge one requires odd j, B=(3j+1)/2. At j=11 the strict upper bound (2^17/3^11)S<a already holds, and every subsequent odd j decreases the multiplier by 8/9. Thus charge one requires (j,B)=(5,8),(7,11),(9,14), here called A,B,C. Consequently if r counts exponent-four edges then r≤2h−3k. At a≥25339 this gives r/k<0.17 from 2^(h/k)≤3+1/a and (3a+1)^200<2^317 a^200 at the smallest a. The global surplus 2h−3k−r is zero only if every gap is in the stated register.

**The new word test.** The counts of legal words in A,B,C are exactly **1,4,15** in the local-height model. For length two, every individual word in the first type can be followed by every individual word in the second, except C followed by C, which has no witnesses. For a run without A there are at most three gaps; if C occurs, at most two. In fact three B gaps admit all 64 concatenations. These witnesses are actual inverse segments for some arbitrarily large declared floor a, not completions to the specially named minimum chart or to a cycle.

**Exact replay method.** For each prefix write the inverse affine map as (Ux−V)/D, initialized at (U,V,D)=(1,0,1); a letter b replaces these by (2^b U,2^b V+D,3D). Put X=x/a. For a necessary enclosure at each prefix use lower bound X≥D/U and upper bound X≤(cap·D+V/25339)/U, with cap 6.93 internally and S/a≤(20.79+1/25339)/16 at each marked boundary. For sufficiency use the limiting cap 20.79/16, omit V/25339, and require strict overlap of the bounds: then a sufficiently large a and an x/a strictly in the intersection realize the word. Exact integrality gives a single residue x mod 3^j because the multiplier is a 3-unit; choosing an odd x in its progression makes every inverse site odd. This works for concatenations as well, where j denotes total length. A strict final boundary permits the next exponent-four source as a height test; one may prescribe that next step's integrality by lifting the residue mod 3 arbitrarily farther. The inequalities rule out all remaining words, rather than rejecting them at one finite cutoff. The no-A exclusions also follow from multiplying the upper factors: minuses only lower the output, and S/a times each of (2^14/3^9)^2, (2^11/3^7)^2(2^14/3^9), (2^11/3^7)^4 is <1 at a≥25339.

**Archive comparisons.** The [July coverage census](https://github.com/eliottcassidy2000/math/blob/b8df839a9d7fbe901253ea293d959d54ee56388d/01-canon/theorems/THM-951-census-pipeline-deathstar-S43.md) compiles finite obstructions before any witness search; likewise the 1+4+15 word set is a fixed prefilter, not a scan of starts. The [October Pell/zeta scale note](https://github.com/eliottcassidy2000/math/blob/b8df839a9d7fbe901253ea293d959d54ee56388d/05-knowledge/results/pell_zeta_scale_20261011.md) explicitly distinguishes a limiting profile from a literal witness, which here is bridged by an open interval and the integral residue. The [September Berggren clock boundary](https://github.com/eliottcassidy2000/math/blob/b8df839a9d7fbe901253ea293d959d54ee56388d/05-knowledge/results/ternary_berggren_20260925.md) keeps ternary address and ordinary edge time separate; both are retained by the prefix triple (U,V,D), not by a charge alone.

```js
const R=25339n;
const lt=(a,b)=>a[0]*b[1]<b[0]*a[1];
function nonempty(w, favorable){
  const ends=new Set([w.length]);
  for(let i=1;i<w.length;i++)if(w[i]==="4")ends.add(i);
  let lo=[1n,1n],hi=favorable?[2079n*R+100n,1600n*R]:[2079n,1600n];
  let U=1n,V=0n,D=1n;
  for(let j=1;j<=w.length;j++){
    const t=2n**BigInt(w[j-1]);U*=t;V=t*V+D;D*=3n;
    const cap=ends.has(j)?(favorable?[2079n*R+100n,1600n*R]:[2079n,1600n]):[693n,100n];
    const l=[D,U],h=[cap[0]*D*R+(favorable?V*cap[1]:0n),cap[1]*R*U];
    if(lt(lo,l))lo=l;if(lt(h,hi))hi=h;
  }
  return favorable ? !lt(hi,lo) : lt(lo,hi);
}
const Z={};
for(const [key,j,B] of [["A",5,8],["B",7,11],["C",9,14]]){
  Z[key]=[];
  function w(s,b){
    if(s.length===j){
      if(b===B && nonempty(s,true)){
        if(!nonempty(s,false))throw Error("no strict limit");
        Z[key].push(s);
      }
      return;
    }
    for(let e=1;e<=3;e++)if(b+e+(j-s.length-1)<=B)w(s+e,b+e);
  }
  w("4",4);
}
function count(pattern){
 let a=0,b=0;
 const visit=(i,s)=>{if(i===pattern.length){a+=nonempty(s,true);b+=nonempty(s,false);return;}for(const w of Z[pattern[i]])visit(i+1,s+w);};
 visit(0,"");return [a,b];
}
for(const p of ["A","B","C","AA","AB","AC","BA","BB","BC","CA","CB","CC","BBB","BBC","BCB","CBB","BBBB"])console.log(p,count(p));

```
