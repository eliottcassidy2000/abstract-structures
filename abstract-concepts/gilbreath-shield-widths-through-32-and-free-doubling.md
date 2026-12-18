# Shield widths through cap 32: doubling can be free

The [nondyadic strip game](https://github.com/eliottcassidy2000/abstract-structures/blob/cbc01b33cb7928e1d44d015d20d96ad302da4a3f/abstract-concepts/gilbreath-nondyadic-universal-shields-exact-small-widths.md) gives the following exact widths w(M) for an arbitrary binary extreme tail {0,M}:

```
M         2  4  6  8 10 12 14 16  18 20 22 24 26 28 30 32
w(M)      1  2  4  3  6  5  6  4   7  6  7  6  7  7  7  5
minima    1  1 11  1 224 22 133 1 820  4 428 37 39 293 30  1
```
At every one of these minimum widths, the last prefix entry is forced to M/2. This is a finite result, not a general midpoint claim.

**The cap-20 seam is different.** Doubling the cap from 10 to 20 costs no additional width if the wall may use both 0 and 1. The prefix (0,1,3,7,0,10) is one of the four minimum shields. In contrast, forcing the wall to be all ones costs exactly **seven** at cap 20.

For every even cap 2M the exact constant-one width is 1+w(M), where nonexistent widths count as infinite. For the forward direction, the inverse Pascal parity of an all-one wall is (1,0,0,…). The prefix must start with the actual entry 1 and all later entries are even; divide them by two. The identity for a=(1,2b) says constant-one safety of a is exactly binary-valued safety of b, whose tail is {0,M}. Conversely this identity lifts every cap-M shield by prepending 1 and doubling. This proves the sharp separation at cap 20 and gives w(2M)≤w(M)+1 in general.

## Faster exact replay

There is no need to enumerate all (M+1)^m states. Any reachable safe state is itself a safe finite prefix, and entry i is bounded by min(M,2^i) from the dyadic triangle inequality. Generate only safe prefixes by adding each candidate entry and computing the new right edge. For each state retain its two successors if also in the inventory, and then run the usual iterative deletion. A missing successor certifies eventual failure even without any additional tail choices.

```js
const scan=(M,m)=>{
 const B=Array.from({length:m},(_,i)=>Math.min(M,2**i)+1);
 const W=[1];for(let i=0;i<m;i++)W.push(W[i]*B[i]);
 let L=[[0,[]]];
 for(let i=0;i<m;i++){
  const U=[];
  for(const [key,r] of L)for(let y=0;y<B[i];y++){
   const R=[y];let a=y;
   for(const v of r){a=Math.abs(a-v);R.push(a);}
   if(a<2)U.push([key+y*W[i],R]);
  }
  L=U;
 }
 function unpack(key){return B.map((x,i)=>Math.floor(key/W[i])%x);}
 const map=new Map(L.map(([key],i)=>[key,i]));
 const P=new Int32Array(L.length),Q=new Int32Array(L.length),F=new Uint8Array(L.length).fill(1);
 for(let i=0;i<L.length;i++){
  const a=unpack(L[i][0]);let t=0,valid=true;
  for(let j=0;j<m-1;j++){const x=Math.abs(a[j]-a[j+1]);if(x>=B[j]){valid=false;break;}t+=x*W[j];}
  const u=a[m-1],v=M-u;
  P[i]=valid&&u<B[m-1]?(map.get(t+u*W[m-1])??-1):-1;
  Q[i]=valid&&v<B[m-1]?(map.get(t+v*W[m-1])??-1):-1;
 }
 let counts=[L.length];
 for(;;){let D=[];for(let i=0;i<L.length;i++)if(F[i]&&(!F[P[i]]||!F[Q[i]]))D.push(i);
 if(!D.length)break;for(const i of D)F[i]=0;counts.push(counts.at(-1)-D.length);}
 const last={};let first;for(let i=0;i<L.length;i++)if(F[i]){let a=unpack(L[i][0]);first??=a;last[a.at(-1)]=(last[a.at(-1)]||0)+1;}
 return {counts,last,first};
};
const sizes=[1,2,4,3,6,5,6,4,7,6,7,6,7,7,7,5];
const counts=[1,1,11,1,224,22,133,1,820,4,428,37,39,293,30,1];
for(let j=0;j<sizes.length;j++){
 const M=2*(j+1),m=sizes[j],r=scan(M,m);
 if(r.counts.at(-1)!==counts[j]||String(Object.keys(r.last))!==String(M/2))throw Error("minimum inventory");
 if(m>Math.ceil(Math.log2(M)) && scan(M,m-1).counts.at(-1)!==0)throw Error("shorter shield");
}
```
These are worst-case synthetic tail shields, not a bound on how primes enter a safe state.
