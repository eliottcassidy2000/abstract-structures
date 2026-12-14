# One hot gap anywhere in a cap-three cone cools by depth 18

The [one-sided result](https://github.com/eliottcassidy2000/math/commit/135ad5c595093bb78acb4aaa20d4ad79fa31fdbe) cools a normalized gap 4 at an edge by depth 16 modulo 105. Allow it at any position and the sharp cutoff in the same wheel is **18**. At depth 17 exactly two words survive, reversals of each other. One is `010432122322123221`. It is admissible modulo every prime, not just the wheel primes. That sharpness is for congruence-admissible offset words; it does not assert consecutive-prime realization.

## Grow only cones whose hot ancestor is still live

The modulo-15 cap-three lemma makes any length-five or longer all-cool subcone binary. Start with every wheel-admissible length-five word with exactly one hot entry and apex at least two. Every larger bad word contains a bad parent obtained by deleting one endpoint, because the absolute difference of two binary parents is binary. The bad parent contains the hot entry, since a parent omitting it is all-cool and already binary. So to enumerate all larger bad words, append one cool entry at either end, retain words whose offset set misses a class at each wheel prime, and compute the literal apex. This is an exact two-ended gluing procedure; it does not assert that an arbitrary interior apex equals either edge apex. Depth 18 has no retained words, hence no later depth can have one.

For H=4, the word counts at depths 4 through 18 are 50,56,84,78,118,88,124,82,88,82,82,28,12,2,0. The same algorithm gives first guaranteed binary depths 37 and 36 for H=5 and 6 modulo 105. Adding primes 11 and 13 changes those two to 23 and 23. With 17 also added, four last words survive for each and all eight are fully admissible; their widths bound the other primes one needs to check.

```js
function run(W,H,D=80){const mods=[3,5,7,11,13,17,19].filter(p=>W%p===0); 
const init=new Map();const apex=(w)=>{let a=Array.from(w,Number);for(let n=a.length;n>1;n--)for(let j=0;j<n-1;j++)a[j]=Math.abs(a[j]-a[j+1]);return a[0]};
function legal(w){for(const p of mods){let i=0,mask=1;for(const v of w){i=(i+2*(+v+1))%p;mask|=1<<i;}if(mask===(1<<p)-1)return false;}return true;}
function seed(w,k,hot){if(!k){if(hot&&apex(w)>=2&&legal(w))init.set(w,1);return;}for(let g=0;g<4;g++)seed(w+g,k-1,hot);if(!hot)seed(w+H,k-1,true);}
seed("",5,false);let a=init,out=[[4,a.size,Math.min(...Array.from(a.keys(),x=>Math.min(x.indexOf(H),x.length-1-x.indexOf(H))))]],last=[...a.keys()];
for(let d=5;d<=D&&a.size;d++){const next=new Map();for(const w of a.keys())for(let g=0;g<4;g++)for(const v of [g+w,w+g])if(!next.has(v)&&legal(v)&&apex(v)>=2)next.set(v,1);out.push([d,next.size]);a=next;if(a.size)last=[...a.keys()];}
return {W,H,out,last:last.slice(0,20)};}
const a=run(105,4),b=run(105,5),c=run(105,6),d=run(255255,5),e=run(255255,6);
if(a.out.map(x=>x[1]).join()!=="50,56,84,78,118,88,124,82,88,82,82,28,12,2,0")throw Error("height four");
if([b,c,d,e].map(x=>x.out.at(-1)[0]).join()!=="37,36,23,23")throw Error("height five/six");
for(const r of [a,d,e])for(const w of r.last){
 let o=[0];for(const g of w)o.push(o.at(-1)+2*(+g+1));
 for(const p of [2,3,5,7,11,13,17,19,23])if(new Set(o.map(x=>x%p)).size===p)throw Error("not fully admissible");
}
```
