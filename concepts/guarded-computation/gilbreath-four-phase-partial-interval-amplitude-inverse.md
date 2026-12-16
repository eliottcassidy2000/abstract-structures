# A partial four-phase row can erase the amplitude's sign exactly

The [complete four-phase autocorrelation](https://github.com/eliottcassidy2000/abstract-structures/blob/8dfb598f163a0bc7ea0d056f2d02a7b66f4c626e/concepts/guarded-computation/gilbreath-four-phase-autocorrelation-and-exact-start-moments.md) counted starts, and the [two-phase reciprocal checksum](https://github.com/eliottcassidy2000/math/blob/25092539c8afc4d2409494032cb6a4034cb4288a/research/heraclitus_gilbreath_alternating_amplitude_reciprocal_support_inverse.md) keeps the named gap labels. For the four-phase half-gaps g,g+d,g,g−d the last one to three vertices produce a new distinction: the named center-gap weights sometimes identify d, and sometimes identify only its sign pair.

## Exact law at a fixed initial phase

Let p>=7 be prime, n>=p, and n=4m+j with 0<=j<4. Put ell_i=m+1_{i<j} for i=0,1,2,3. Let a0 be the least circular distance of 1/4 from zero, and choose k=0 if p=1 mod 4 and k=1 if p=3 mod 4. Set L=max(0,p−a0−ell_(k+2)) and e=ell_k−ell_(k+2) in {0,1}.

For g≠0, after dividing offsets by 8g, take the complements C0 of the first pair of lanes and C1 of the second pair before its translation by h=(2+d/g)/4. Then w(g)=|C0∩(h+C1)|. The complements, if nonempty, are circular intervals with **the same right endpoint** and lengths L−e and L. To check this, if 1/4 is positive a0, the original pair starts at zero and its last covered point is a0+ell_(k just chosen)−1: it is the second lane k=1 that sets this endpoint. If 1/4 is −a0, the pair starts at −a0 and its last covered point is ell_0−1. For p<=n the two lanes touch or overlap in each pair: the first interval after aligning their starts has length at least a0. The only borderline p=4m+3=n has a0=m+1, and its first lane in each pair has that length. Thus the interval statements hold also there, with empty complements if the cover fills the circle.

For p not dividing d, h covers everything except 1/2, whose weight is zero (flat arithmetic progression of n>=p vertices). Consequently the positive **nonsingular** weights are two copies each of 1,...,L−1, and one L if e=0 and L>0. If L=0 there are none. The g=0 weight is p−2, or p−1 if p divides d, in which latter case every other weight is zero. The nonsingular peaks and the full support provide two different inverse observations.

## Recovering the amplitude

Assume d is a unit and there is at least one nonzero accepted center gap. Let A be the set of those nonzero labels and K=|A|. The corresponding h form the consecutive modular interval [e−(L−1), L−1]; its center is e/2. Its length is K=2L−1−e. Therefore the normalized reciprocal labels d/g=4h−2 are an arithmetic progression of step 4 with center 2e−2.

- **e=0:** the sum of the reciprocals is −2K/d, so support alone recovers d. The unique nonsingular peak occurs at h=0, hence one peak label also recovers d.
- **e=1, K<p−1:** the reciprocal sum vanishes, but the sum of the squares of the reciprocals is 16K(K²−1)/(12d²). This coefficient is nonzero and recovers d up to sign. Reflection h→1−h preserves *every* overlap weight, so no observation of w resolves the remaining sign.
- **e=1, K=p−1:** support is completely indifferent to the unit amplitude. Weight labels still recover exactly the sign pair: the two nonsingular peaks are h=0,1, giving g=−d/2,+d/2. This full-support case is p=n for p=3 mod 4, or n=p,p+1 for p=1 mod 4.
- **No nonzero accepted center gap:** the full weights distinguish zero d from a unit by w(0), but do not distinguish unit amplitudes.

For example with p=11 and d=1, vertex counts 24 and 26 respectively yield the unique nonsingular peak g=5 and the two tied peaks g=5,6. The weighted survey is genuinely less informative after extending by two vertices. These are wheel laws, not primality or a proof of Gilbreath.

## Direct check
```js
function test(p,n,d){
 const mod=x=>(x%p+p)%p, m=Math.floor(n/4),j=n%4, a0=p%4===1?(p-1)/4:(p+1)/4;
 const ell=(k)=>m+(k<j?1:0), k=p%4===1?0:1, L=Math.max(0,p-a0-ell(k+2)), e=ell(k)-ell(k+2);
 const w=Array.from({length:p},(_,g)=>p-new Set(Array.from({length:n},(_,i)=>mod(8*g*Math.floor(i/4)+[0,2*g,4*g+2*d,6*g+2*d][i%4]))).size);
 const V=w.map((x,g)=>[g,x]).filter(([g,x])=>g&&x), hist=V.map(t=>t[1]).sort((a,b)=>a-b);
 const exp=[];for(let t=1;t<L;t++)exp.push(t,t);if(!e&&L)exp.push(L);
 if(String(hist)!==String(d?exp:[]))throw Error(["hist",p,n,d,L,e,hist,exp]);
 if(!V.length)return;
 const inv=g=>{for(let h=1;h<p;h++)if(g*h%p===1)return h;throw Error()};
 const K=V.length, s=mod(V.reduce((v,[g])=>v+inv(g),0)), t=mod(V.reduce((v,[g])=>v+inv(g)**2,0));
 if(mod(d*s)!==mod((2*e-2)*K))throw Error(["first",p,n,d]);
 if(e&&mod(d*d*t*12)!==mod(16*K*(K*K-1)))throw Error(["second",p,n,d]);
 const max=Math.max(...hist), M=V.filter(x=>x[1]===max).map(x=>x[0]).sort((a,b)=>a-b), v=mod(-d*inv(2));if(String(M)!==String((e?[v,mod(-v)]:[v]).sort((a,b)=>a-b)))throw Error(["peak",p,n,d]);
}
let cases=0;
for(let p=7;p<=43;p+=2)
 if(!Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).some(q=>p%q===0))
  for(let n=p;n<=4*p;n++)for(let d=0;d<p;d++){test(p,n,d);cases++;}
if(cases!==24928) throw Error(cases);
```

## Three older archive inputs

- [Dilated lonely-runner sieve](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/01-canon/theorems/THM-1013-dilated-sieve-compact-floor.md): the extra speed may destroy a previous modular witness. Here an extra vertex literally erases a phase and can leave the sign pair as an exact ambiguity.
- [Metagraph tiling flip census](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/05-knowledge/results/Gn_tiling_truths_s181.out): the four order-four classes have fibers 5,1,1,1, but counts do not say which physical tiling is flipped. Likewise the weight histogram cannot replace the named peak labels. Use the census rows, not its unverified prediction fields.
- [Z/7 spectral core atlas](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/04-computation/apex_core_atlas_klein.py): the autocorrelation eigenvalue changes with the worst Fourier mode. Here retaining the translate label lets one extract the first and second reciprocal moments rather than only the extremal scalar weight. The exact inverse above is by arithmetic progressions, not by the script's numerical spectral comparisons.
