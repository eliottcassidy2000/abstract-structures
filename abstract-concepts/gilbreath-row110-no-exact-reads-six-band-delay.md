# The row-110 seed requires no exact half-gap reads with six-band lookahead

Keep **all** 262,144 same-parity two-value bands from [the sharp zero-delay audit](https://github.com/eliottcassidy2000/abstract-structures/blob/27102f9bbaa7d0b4295fa09aeae044b1b87d5695/abstract-concepts/gilbreath-row110-three-exact-half-gap-reads.md), including ranks 1, 2 and 104070. Prescribe 3 as the starting position and allow odd prime powers (including primes) at every step. Do not supply a terminal position. With **six** bands of lookahead, or the remaining bands if fewer than six remain, the row-110 seed and row-128 binary cap follow for every queried prefix. Six is sharp for zero exact reads. Thus full offline access needs no exact magnitudes at all.

For a position q reached at rank t, define H(t,q) as the maximum rank reached by any continuation inside the tape. Compute it in reverse rank order: it is the maximum H over permitted next positions, or t if there are none. This memoization uses positions only; gap-band membership and the prime-power restriction have no dependence on earlier diagonals. Then enumerate the actual diagonals forward and retain H for each cap violation. A bad cell first noticed at t remains possible for precisely H−t additional bands. Distinct equal position/diagonal states are merged only after checking the newly generated cell. The bad transitions are:

- Rank 1, position 9, leading cap 3; survives through rank 6.
- Rank 2, position 11, leading cap 2; two distinct diagonals, both survive through rank 6.
- Rank 104070, position 1,357,337, row-110 cap 3 on the odd lane; survives through rank 104070 only.

The first transition survives five extra bands, so five cannot suffice. All fail before the full tape closes. End position 3,681,151 is forced rather than supplied. This is a finite certificate under the specified arithmetic language, not an infinite renewal argument.

```js
const N=262144, D=128, B=9000000, exact=new Set([]);
const composite=new Uint8Array((B>>1)+1);
composite[0]=1;
for(let p=3;p*p<=B;p+=2) if(!composite[p>>1])
  for(let z=p*p;z<=B;z+=2*p) composite[z>>1]=1;
const pp=new Set();
for(let p=3;p*p<=B;p+=2) if(!composite[p>>1])
  for(let z=p*p;z<=B;z*=p) pp.add(z);
const permitted=p=>!composite[p>>1] || pp.has(p);

// Fixture generator, not part of the certificate's input.
const packet=[]; let last=3;
for(let p=5;p<=B&&packet.length<N;p+=2) if(!composite[p>>1]){
  const g=(p-last)/2, k=(g&1)?1:2, l=k+4*Math.floor((g-k)/4);
  packet.push(exact.has(packet.length+1)?[g,g]:[l,l+2]); last=p;
}
if(packet.length!==N) throw Error("short fixture");

// Verifier consumes only packet, the stated power predicate, and starting 3.
function check(packet){
  if(3+2*packet.reduce((z,b)=>z+b[1],0)>B) throw Error("sieve domain");
  let reach=[[3]];
for(let j=0;j<packet.length;j++){
 const [l,h]=packet[j],a=new Set();
 for(const p of reach.at(-1))for(let g=l;g<=h;g+=2){const q=p+2*g;if(permitted(q))a.add(q);}
 if(!a.size)throw Error(['dead',j]); reach.push([...a]);
}
let end=reach.at(-1).slice(), death=reach.map(a=>a.map(()=>-1));death.at(-1).fill(packet.length);
for(let j=packet.length-1;j>=0;j--){
 const [l,h]=packet[j];
 for(let i=0;i<reach[j].length;i++){const p=reach[j][i];death[j][i]=j;
 for(let g=l;g<=h;g+=2){const v=reach[j+1].indexOf(p+2*g);if(v>=0)death[j][i]=Math.max(death[j][i],death[j+1][v]);}}
}
let X=[{p:3,a:[]}],seen=0,peak=0,powers=0,merges=0,worst=0,fixture=[],failures=0,allBad=[];
  for(let j=0;j<packet.length;j++){
    const Y=new Map(),cap=Math.min(j,D),[l,h]=packet[j];
    for(let {p,a} of X) for(let g=l;g<=h;g+=2){
      const q=p+2*g;
      if(!reach[j+1].includes(q)) continue;
      const b=[g];
      for(let d=1;d<=cap;d++) b.push(Math.abs(a[d-1]-b[d-1]));
      const bad=[];
      if(j<=D&&b[j]>1) bad.push(["wall",b[j]]);
      if(j>=110&&b[110]>((j-110)%2?1:2))bad.push(["lane",b[110]]);
      if(j>=128&&b[128]>1)bad.push(["row128",b[128]]);
      if(bad.length){
       const f=death[j+1][reach[j+1].indexOf(q)], lag=f-j;
       if(f===packet.length)throw Error(["bad full completion",j+1,q,bad]);
       ++failures; allBad.push([j+1,q,f,bad]);
       if(lag>worst){worst=lag;fixture=[[j+1,q,f,bad]];}else if(lag===worst)fixture.push([j+1,q,f,bad]);
      }
      ++seen; if(composite[q>>1]) ++powers;
      const key=q+":"+b.join(",");
      if(Y.has(key)) ++merges; else Y.set(key,{p:q,a:b});
    }
    X=[...Y.values()]; if(!X.length) throw Error("empty");
    peak=Math.max(peak,X.length);
  }
  return {end:[...new Set(X.map(x=>x.p))],seen,peak,powers,merges,worst,fixture,failures,allBad};
}
const r=check(packet);
if(r.worst!==6 || r.failures!==4 || r.end.join()!=="3681151" 
   || JSON.stringify(r.allBad.map(x=>x.slice(0,3)))!=="[[1,9,6],[2,11,6],[2,11,6],[104070,1357337,104070]]")
  throw Error(JSON.stringify(r));
console.log(r);
```
