# Recovering all exceptional-edge reports from coarse raw gaps
[Antes: million-edge quartet audit](https://github.com/eliottcassidy2000/abstract-structures/blob/8ffde6fc83a10b3e18138e1be29041a2b3b0d483/concepts/marked-path-jet-comparison/gilbreath-million-coarse-right-edge-one-repair.md) and [Neményi's 49-gap depth-139 certificate](https://github.com/eliottcassidy2000/math/blob/9a1305f64ecaa62431f696cbf320aa7076ac5969/research/nemenyi-gilbreath-exceptional-driver-49-coarse-raw-gaps.md).

There are two independent improvements for the old edge ending at 11,116,307, immediately before the one quartet exception at 11,116,333.

- **All 151 reports plus the repair:** Beginning at 11,113,723, keep 90 raw half-gaps exact and give only quartet band and parity for 61. All 2^61 completions give the same 151 right-edge reports (0 and 1 exact, otherwise quartet band and parity). The last, at depth 150, equals 1 exactly; hence this also delivers the repair, not just the coarse reports. The profiles are identical from row 128 onward. The largest intermediate Cartesian contraction has 7,168 tuples.
- **Single driver:** Beginning at 11,113,919, keep 75 raw half-gaps exact and coarsen 65. All 2^65 completions have the *whole* row 40 fixed; hence the depth-139 driver equals 4. This improves the 49-site independent coarse certificate but uses a different read set from the all-reports certificate.

## Why the contraction is exact
In each row write the exact attainable set as a product of local tuple sets on disjoint intervals, with all coordinates outside those intervals fixed. Start with singleton factors for the marked gaps. The next-row cones of two interval factors overlap only if their intervals touch. Merge each connected group of touching intervals, enumerate only its own Cartesian product, apply absolute differences, and deduplicate output tuples. Distinct groups have disjoint output supports: if the first ends at q and the next starts at r>=q+2, their output intervals end at q and begin no earlier than r-1. Each group is therefore still independent. Deleting coordinates that agree with the observed row in all tuples is exact. To split one interval at a cut, compute both projections; their cardinalities multiply to the original cardinality iff the relation equals the full Cartesian product of those projections. Distinct intervals need not stay disjoint for the whole computation: merge when they meet, then split only when the actual exact relation permits it.

An overflowing product is simply an unproved candidate, not a counterexample. Before this replay I checked the exact factor method against literal expansion on 1,000 short generated fixtures. Neither read count is asserted optimal. The first certificate recovers **all required reports on the exceptional edge**, not those of the other million edges, and no infinite prime-adjacency estimate is used.

## Archive links
- [Pair-of-pants / joint Kummer chart](https://github.com/eliottcassidy2000/math/commit/85e6a75bae20cc66c92c557aa67f253d0acc2dcb): once projections share a constraint, retain the joint relation; guessing independence from the marginals loses directions.
- [Darby two-cone obstruction](https://github.com/eliottcassidy2000/math/commit/cab6bef115d3be713f236de2e5d591246b8f83bf): a common input seam can invalidate separately valid local records. Here this gives the exact rule for merging at adjacency.
- [Chan–Pak module reset](https://github.com/eliottcassidy2000/abstract-structures/blob/4b60439b9250f23481285ae7f2579216edef828e/concepts/rooted-size-change/chan-pak-module-reset-factor-budget.md): a collapsed factor can be discarded only after its image is certified. A singleton difference row is the exact reset in this model.

## Replay (Node)
```js
function factor(a,I,cap=25000,stop=a.length-1, preserve=false){
 const same=(u,v)=>v<4?u===v:(u===v||u===(v^2));
 const base=a.at(-1);if(preserve&&I.includes(a.length-1)&&!same(base^2,base))return {ok:false,depth:0};
 let r=a.slice(), F=I.slice().sort((x,y)=>x-y).map(i=>({l:i,R:i,S:[[a[i]],[a[i]^2]]}));
 let peak=1, merges=0, seen=0, depth=0;
 while(F.length&&depth<stop){
  const s=r.slice(1).map((v,i)=>Math.abs(v-r[i])), G=[];
  for(let i=0;i<F.length;){
   let j=i+1, l=F[i].l,R=F[i].R;
   while(j<F.length&&F[j].l<=R+1){R=F[j].R;j++;}
   const p=Math.max(0,l-1),q=Math.min(s.length-1,R),t=r.slice(p,Math.min(r.length,q+2));
   let product=1;for(let k=i;k<j;k++)product*=F[k].S.length;
   if(product>cap)return {ok:false,overflow:true,depth,peak,product,seen};
   peak=Math.max(peak,product);seen+=product;merges+=j-i-1;
   const S=new Map();let L=q+1,H=p-1;
   function visit(k){
    if(k===j){
      const u=t.slice(1).map((v,i)=>Math.abs(v-t[i]));
      for(let m=0;m<u.length;m++)if(u[m]!==s[p+m]){L=Math.min(L,p+m);H=Math.max(H,p+m);}
      S.set(u.join(","),u);return;
    }
    const v=F[k];for(const slice of v.S){for(let m=0;m<slice.length;m++)t[v.l-p+m]=slice[m];visit(k+1);}
   }
   visit(i);i=j;
   if(L<=H){let Z=[...S.values()].map(u=>u.slice(L-p,H-p+1));split(L,Z);}
   function split(l,Z){
    const n=Z[0].length;let a=0,b=n-1;
    while(a<=b&&Z.every(u=>u[a]===s[l+a]))a++;
    while(b>=a&&Z.every(u=>u[b]===s[l+b]))b--;
    if(a>b)return;
    if(a||b<n-1){Z=Z.map(u=>u.slice(a,b+1));l+=a;}
    if(Z.length>=4&&Z.length%2===0&&Z.length<=2000)for(let k=1;k<Z[0].length;k++){
     const A=new Map(),B=new Map();
     for(const z of Z){const x=z.slice(0,k),y=z.slice(k);A.set(x.join(","),x);B.set(y.join(","),y);}
     if(A.size*B.size===Z.length&&A.size>1&&B.size>1){
       split(l,[...A.values()]);split(l+k,[...B.values()]);return;
     }
    }
    G.push({l,R:l+Z[0].length-1,S:Z});
   }
  }
  const f=G.at(-1);
   if(preserve&&f?.R===s.length-1&&f.S.some(v=>!same(v.at(-1),s.at(-1))))return {ok:false,depth:depth+1,mark:true};
   F=G;r=s;depth++;
 }
 return {ok:!F.length||(preserve&&depth===stop),depth,peak,merges,seen,states:F.flatMap(f=>f.S)};
}
const first=11113723,last=11116307,flags=new Uint8Array(last-first+1);
for(let p=2;p*p<=last;p++){
 let prime=true;for(let q=2;q*q<=p;q++)if(p%q===0){prime=false;break;}
 if(prime)for(let n=Math.max(p*p,Math.ceil(first/p)*p);n<=last;n+=p)flags[n-first]=1;
}
const ps=[];for(let n=first;n<=last;n++)if(!flags[n-first])ps.push(n);
const a=ps.slice(1).map((p,i)=>(p-ps[i])/2);
const A=[0,1,2,5,6,7,8,15,30,31,33,34,35,37,39,42,44,45,46,47,48,53,57,58,59,61,62,64,75,76,77,78,79,80,82,83,84,88,97,98,100,101,102,104,105,114,115,116,117,118,119,121,124,125,126,129,133,137,138,141,144];
const B=[0,4,19,20,22,23,24,26,28,31,33,34,35,36,37,42,46,47,48,50,51,53,64,65,66,67,68,69,71,72,73,77,86,87,89,90,91,93,94,103,104,105,106,107,108,110,113,114,115,118,122,125,126,127,128,129,130,131,132,133,134,135,137,138,139];
function edge(u){let r=[];while(u.length){r.push(u.at(-1));u=u.slice(1).map((v,i)=>Math.abs(v-u[i]));}return r;}
if(a.length!==151||ps[11]!==11113919||edge(a)[150]!==1||edge(a.slice(11))[139]!==4||
   A.length!==61||B.length!==65||new Set(A).size!==61||new Set(B).size!==65||
   A.some(i=>a[i]<4)||B.some(i=>a.slice(11)[i]<4))throw Error("fixture");
const all=factor(a,A,65000,150,true),one=factor(a.slice(11),B,65000,139,false);
console.log({all,one});
if(!all.ok||all.depth!==128||all.peak!==7168||!one.ok||one.depth!==40||one.peak!==47644)
 throw Error("certificate");
```
