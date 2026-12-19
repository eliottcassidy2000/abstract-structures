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
