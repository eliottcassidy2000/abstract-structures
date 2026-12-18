# The shortest jointly admissible width-seven cubic-moment collision with ties has span 65

The [unfiltered tied minimum](https://github.com/eliottcassidy2000/math/blob/78f22f3875ac0b13fc267f57108dfebcfbb97962/research/hardy-gilbreath-width-seven-sharp-span-and-mod-four.md) is 63, and the [strict individually admissible minimum](https://github.com/eliottcassidy2000/math/blob/7a7882e7581d93cd3d2346a8269cd3af95e70183/research/gilbreath-width-seven-sharp-wheel-admissible-span-150.md) is 150. Adding the actual prime-wheel test to the tied search gives the sharp minimum **65**, even requiring the **union of the two offset sets** to be admissible at a common origin. There are exactly two unordered attaining pairs, related by reflection. In half-offset coordinates one representative is
```
0,2,15,18,29,32,54,65  -> 7
0,2,14,20,27,33,54,65  -> 1
```
The free moments are 94, 2414, 66364. Matching full comparison tapes include zeros. The doubled offsets jointly leave exactly three compatible *odd origins* modulo 2310 (43, 1513, 2143). They have the same separate histograms mod 3 and 5; mod 7 separates these shapes despite their union still passing that wheel. The same search confirms that the two strict minimum-150 pairs also have admissible unions.

The reflection of the second tape really occurs: the eight consecutive primes starting at 38,952,037 are
```
38952037,38952059,38952101,38952113,38952127,38952139,38952163,38952167
```
Trial division of the 131 integers in that interval verifies consecutiveness. The other side is **not** known to occur: a sieve below 10^8 gave exactly this one occurrence among the four shortest tied shapes above, including both reflections. This is consistent with the [full cubic-moment prime search](https://github.com/eliottcassidy2000/math/blob/e72bb13d769e85f38dbca46ef75299b9a4b615d2/research/hardy-gilbreath-width-seven-actual-prime-cubic-moment-scan.md), which found no full-tape collision in its range. A one-sided realization is not a pair, and neither result proves Gilbreath's conjecture.

## Reproducible finite certificate

Follow the [tetrahedral width-seven census](https://github.com/eliottcassidy2000/math/blob/c7118e8c263bdbc4f2529b433fe2e1cd8f7d6767/research/gilbreath-width-seven-strict-span-113.md). The centered quartets are (-a-b-c,-a+b+c,a-b+c,a+b-c); a>b>|c| and the three variables have the same parity. Their quadratic and cubic moments and common residue mod 4 identify a fiber. Translate each unordered pair of distinct centered points through every allowed position between the pins. A common sign tape restricted to the internal comparisons is necessary, so it is a safe prefilter. At each stage, a set already covering all residues at a wheel prime cannot be repaired by adding sites. The union has at most twelve sites (four shared pins), so 3,5,7,11 are the only odd primes to test. Doubling the offsets preserves occupancy sizes at odd primes, and handles 2 automatically.

```js
function census(H,strict,mode){
  const f=new Map, primes=[3,5,7,11];
  function tape(o){let x=o.slice(1).map((v,i)=>v-o[i]),s=0;while(x.length>1){let z=[];for(let i=1;i<x.length;i++){let d=x[i]-x[i-1];s=3*s+1+Math.sign(d);z.push(Math.abs(d));}x=z;}return [s,x[0]]}
  function nozero(s,n){for(let i=0;i<n;i++,s=Math.floor(s/3))if(s%3===1)return false;return true}
  function ok(A,B){
    for(const p of primes){let m=0,n=0;for(let i=0;i<A.length;i++){m|=1<<(A[i]%p);n|=1<<(B[i]%p);}const full=(1<<p)-1;if(mode===1?m===full||n===full:(m|n)===full)return false;}return true;
  }
  let best=H+1,out=[],chips=0,leaves=0;
  for(let a=2;a<2*H;a++)for(let b=2-a%2;b<a&&a+b<=2*(H-4);b+=2)for(let c=2-b;c<b;c+=2){
    const u=[-a-b-c,-a+b+c,a-b+c,a+b-c],sig=tape(u)[0];if(strict&&!nozero(sig,3))continue;
    const key=[a*a+b*b+c*c,a*b*c,(u[0]+4*H)%4,sig].join(",");
    if(!f.has(key))f.set(key,[]);const bucket=f.get(key);
    for(const v of bucket){
      ++chips; const L=Math.min(u[0],v[0]),R=Math.max(u[3],v[3]),d=(R-L)/4;
      for(let j=2;j+d+2<=Math.min(H,best);j++){
        const U=u.map(x=>j+(x-L)/4),V=v.map(x=>j+(x-L)/4);
        if(mode&&!ok(U,V))continue;
        for(let x=1;x<j;x++)for(let y=j+d+1;y<Math.min(best,H+1);y++){
          const A=[0,x,...U,y],B=[0,x,...V,y];if(mode&&!ok(A,B))continue;
          for(let S=y+1;S<=Math.min(H,best);S++){
            A[7]=B[7]=S;if(mode&&!ok(A,B))continue;
            leaves++; const [sa,aa]=tape(A),[sb,ab]=tape(B);
            if(sa!==sb||aa===ab||(strict&&!nozero(sa,21)))continue;
            if(S<best){best=S;out=[];}out.push([A.slice(),B.slice(),aa,ab]);
          }
        }
      }
    }
    bucket.push(u);
  }
  return {best,out,chips,leaves};
}
for(const [H,strict,mode,S,N] of [[65,false,1,65,2],[65,false,2,65,2],[150,true,2,150,2]]){
  const r=census(H,strict,mode);
  if(r.best!==S||r.out.length!==N)throw Error(JSON.stringify(r));
}
```
