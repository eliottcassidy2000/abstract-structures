# Rule 90 two-sided clipped cores are exactly palindromic ruler prefixes

The [sharp affine cutoff](https://github.com/eliottcassidy2000/math/blob/0a1278c3b6eff163298748e0efa447bc7b92187b/research/hardy-rule90-affine-cutoff-sharp-second-half-dyadic.md) counts the last clipped-core collisions. There is an exact classification of **all** cores that can clip at both ends, including those whose collisions stop earlier than the cutoff.

Write the occupied locations of singleton row t in half-lattice coordinates, so they are the submasks of t in increasing order. Let p_0<p_1<⋯ be the positions of the 1 digits in t, starting with position zero for the units digit. A proper prefix core retaining its first m occupied sites is a full-row core when m is a power of two. Otherwise put a=v₂(m) and b=floor(log₂(m−1)). The core can also occur as a clipped suffix, in some row at or before the same time, **iff**

    p_b − p_a = b − a.

In that case it is a palindrome and can clip at both ends in **that same row**. Its maximal allowed padding at either clipped end, in physical lattice sites, is 2g_a−1, where g_a=2^p_a−Σ_(i<a)2^p_i. All prefix or suffix realizations of the same nonfull core have the same padding.

## Proof

List occupied positions by the ordinary binary counter on selected bits. The gap between occupied indices i−1 and i in that list is g_(v₂(i)), where

    g_j = 2^p_j − Σ_(i<j) 2^p_i.

The g_j are nondecreasing: g_(j+1)−g_j=2^p_(j+1)−2·2^p_j, with equality exactly for consecutive selected positions.

A prefix with m occupied sites is determined by its ordered gap list of length m−1. The **multiset** of its gaps already determines that ordered list among prefixes with m sites: sort the gaps and split into the successive buckets of sizes #{1≤i<m : v₂(i)=j}. The buckets are fixed by m, and monotonicity forces each bucket's gap level. This argument includes ties. If the same core also occurs as a suffix, reflect that row to obtain a prefix with its gap list reversed. The multiset is unchanged. Consequently the list must equal its reversal; conversely a palindrome occurring as a prefix also occurs as a suffix in the same symmetric row.

For a non-power-of-two m, reversal pairs step indices i and m−i. If v₂(i)<a their valuations agree. Otherwise one of their valuations is exactly a. Every level a through b occurs among the indices 1,…,m−1, including at powers of two. Thus palindromicity is equivalent to g_a=⋯=g_b, which is exactly the consecutive-digit test. The next excluded occupied site is step m and has gap g_a. Since level a already occurs inside the core, its inferred gap does not depend on which realization was used. For power-of-two m, the retained submask list is exactly the full row on the lowest log₂(m) selected bits, so it contributes no clipping deficit.

Together with the [padding-interval count](https://github.com/eliottcassidy2000/math/blob/4fbd1d8da276e2caaa1adf8e03f9790bde972697/research/hardy-rule90-wide-finite-time-affine-intercept.md), this gives the complete deficit for k≥2T: deduplicate the palindromic nonfull prefixes seen by T and add (w+4g_a−1−k)_+ for each, where w is the physical core width. There is no need to keep separate left and right occurrence lists. This describes a public additive orbit only.

## Replay

Checks the two-sided cores and their exact padding against direct enumeration through T=128.

~~~js



function boundary(T){
 const info=new Map();let row=1n,D=2*T+1;
 for(let t=0;t<=T;t++){
  const inds=[];for(let i=0;i<=2*t;i++)if(row>>BigInt(i)&1n)inds.push(i);
  const get=(x,w)=>{let z=info.get(x);if(!z){z={x,w,L:-1,R:-1,full:false};info.set(x,z);}return z;};
  get(row,2*t+1).full=true;
  for(let i=1;i<inds.length;i++){
    const x=row>>BigInt(inds[i]);get(x,2*t-inds[i]+1).L=Math.max(get(x,2*t-inds[i]+1).L,inds[i]-inds[i-1]-1);
    const j=inds.length-i-1,y=row&((1n<<BigInt(inds[j]+1))-1n);
    get(y,inds[j]+1).R=Math.max(get(y,inds[j]+1).R,inds[j+1]-inds[j]-1);
  }
  row=(row<<2n)^row;
 }
 let A=0,I=1,max=0,who=[];
 for(const z of info.values())if(z.full){A++;I+=1-z.w;}else{
 I+=z.L+z.R+2;
 const cut=z.w+z.L+z.R+1;if(cut>max){max=cut;who=[];}
 if(cut===max)who.push(z);
 }
 return {T,D,A,I,max,who:who.slice(0,5).map(z=>({...z,x:z.x.toString(2)})),num:info.size,profiles:[...info.values()]};
}



for(let T=0;T<=128;T++){
 const actual=boundary(T).profiles.filter(x=>!x.full&&x.L>=0&&x.R>=0);
 const want=new Map();
 for(let t=1;t<=T;t++){
  const p=[];for(let i=0;(1<<i)<=t;i++)if(t>>i&1)p.push(i);
  const N=1<<p.length, pos=Array.from({length:N},(_,v)=>p.reduce((s,q,i)=>s+((v>>i)&1)*(1<<q),0));
  let x=1n;
  for(let m=2;m<N;m++){
   x|=1n<<BigInt(2*pos[m-1]);
   if((m&(m-1))===0)continue;
   const a=Math.log2(m&-m), b=Math.floor(Math.log2(m-1));
   if(p[b]-p[a]===b-a)want.set(x,2*(pos[m]-pos[m-1])-1);
  }
 }
 if(actual.length!==want.size||actual.some(o=>want.get(o.x)!==o.L||o.L!==o.R))throw Error(T);
}

~~~

## A single column per dyadic scale in the wide boundary

The whole deficit for k≥2T needs no core enumeration. Write T=P+j with P dyadic, δ=2P−T, and Z=4P−k. Then

    deficit = Σ_(r a power of two, r≤P/2) (J_r+1)(Z−J_r)
    J_r = min(r−δ, floor((Z−1)/2)),

where terms with J_r<0 are omitted. This sharpens the partition used in the [independent logarithmic evaluator](https://github.com/eliottcassidy2000/math/blob/c3e9ebaae28d0fa4d086d0afe8ea8c8b4f9923ef/research/hardy-rule90-entire-affine-deficit-logarithmic-evaluator.md): for k≥2T there is only one possibly contributing progression column per dyadic scale.

A nonfull palindromic core with m occupied sites and b=floor(log₂(m−1)) has a unique earliest proper-prefix time u, obtained by keeping the lowest b+1 occupied time digits. These digits are uniquely recovered from the observed levels g_0,…,g_b via 2^p_i=g_i+Σ_(h<i)2^p_h. The prefix is already proper at u because m<2^(b+1). Therefore each core has one pair (u,m).

Put Q=2^p_b, a=v₂(m), r=2^p_a, and let l be the sum of all the selected digits below p_a. Our palindrome condition forces all digits from p_a through p_b to be consecutive, so u=2Q−r+l. The span to the last occupied site in half-lattice coordinates is (m/rank−1)r+l where rank=2^a, since the low a digits of the counter m−1 are all one. Together with g_a=r−l, the clipping threshold is 2[(m/rank+1)r−l], with (m/rank+1)r a multiple of 2r no greater than 2Q. Thus Q<P cannot contribute at k≥2T, as its threshold is at most 4Q≤2P.

For Q=P the possible thresholds at fixed (r,l) are 4P−2l−4rh for h=0,…,P/(2r)−1; each corresponds to exactly one m. Being seen by T requires r≥δ and 0≤l≤r−δ. If h≥1 the threshold is at most 4P−4r≤4P−4δ≤2T, so only h=0 survives. Summing (Z−2l)_+ over the allowed l gives the formula.

In the [continuum normalization](https://github.com/eliottcassidy2000/abstract-structures/blob/602f041c53ce8a4a63af4f539861027964a97ec3/abstract-concepts/rule90-rule150-dyadic-inventory-comparison.md), for 1≤y<2 and x≥2y, put a_s=min(s+y−2,(4−x)/2) for s=1/2,1/4,…. The exact deficit from the affine Rule 90 surface is

    Σ_(s : a_s>0) [(4−x)a_s−a_s²].

For fixed y<2 this is a finite sum. Each new scale enters exactly at y=2−s; there is no hidden contribution from deeper progression columns.

### Replay

Append to the direct census above:

~~~js

function fastDeficit(T,k){
 let P=1;while(2*P<=T)P*=2;
 const Z=4*P-k, D=2*P-T;let c=0;
 for(let r=1;r<=P/2;r*=2){
  const j=Math.min(r-D,Math.floor((Z-1)/2));
  if(j>=0)c+=(j+1)*(Z-j);
 }
 return c;
}
for(let T=1;T<=192;T++){
 const z=boundary(T);
 for(let k=2*T;k<=4*T+1;k++){
  let d=0;for(const c of z.profiles)if(!c.full)d+=Math.max(0,c.w+c.L+c.R+1-k);
  if(fastDeficit(T,k)!==d)throw Error([T,k]);
 }
}

~~~

## Logarithmic curvature at the end of a dyadic block

The [one-address comparison](https://github.com/eliottcassidy2000/math/blob/8d854c98804d4fd48375a21bc6722c0f757608f9/research/hardy-rule90-affine-boundary-one-address-scaling-surface.md) has a singular corner along the physical span boundary. Let y=2−δ with 0<δ≤1/2, and approach (x,y)=(4,2) inside the wide region on x=4−2αδ, for 0≤α≤1. Let s be the least dyadic number 2^(−j) at least δ, and set ρ=s/δ and v=min(α,ρ−1). The continuum Rule 90 deficit from its affine expression is exactly

    δ² [ α² (log₂(1/δ)−1−log₂ρ) + 2αv−v² ].

Indeed every scale larger than s makes a full contribution α²δ²: it is at least 2s, and hence its available interval has length at least δ≥αδ. There are −1−log₂s such larger scales through 1/2. The remaining, truncated interval at s contributes δ²(2αv−v²), yielding the formula.

For any fixed α>0 the leading deficit is α²δ² log₂(1/δ), with a bounded dyadic phase correction times δ². Thus the restriction to that approach ray has the same endpoint slope as its affine expression, but no finite second-order Taylor coefficient. Since x≥3 sufficiently near the endpoint, Rule 150 is already in its affine-width regime; the very same singularity is the error in the Rule 90/150 weighted cancellation there. At α=1 this sits precisely on the line x=2y.

The finite version is equally short. Put T=2P−Δ, k=4P−2A, where 1≤Δ≤P/2 and 0≤A≤Δ. Let r be the least power of two at least Δ, N=log₂(P/(2r)), and J=min(A−1,r−Δ). The exact deficit is N A(A+1)+(J+1)(2A−J). The next replay appends to the single-column check:

~~~js

for(let P=2;P<=256;P*=2)for(let delta=1;delta<=P/2;delta++)
for(const A of new Set([0,1,Math.floor(delta/2),delta])){
 let r=1;while(r<delta)r*=2;
 const N=Math.log2(P/(2*r)),J=Math.min(A-1,r-delta);
 const v=N*A*(A+1)+(J+1)*(2*A-J);
 if(v!==fastDeficit(2*P-delta,4*P-2*A))throw Error([P,delta,A]);
}
~~~
