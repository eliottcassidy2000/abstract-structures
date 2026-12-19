# Delayed right-edge shields after one omitted prime

This tests the [moving complete-interval certificate](https://github.com/eliottcassidy2000/math/blob/d5519c289d5fcb6976f58e8c3e368b0574e7ff94/research/erdos-gilbreath-anchored-right-edge-complete-interval-and-shortest-hole.md), not only the actual leading apex. It extends the [immediate one-jump shield check](https://github.com/eliottcassidy2000/math/blob/bce9130229d7d8fb78661bf3f929e32016dfa599/research/weil-gilbreath-anchored-prime-jump-two-omission-hole.md) forward after each edit. A positive hole means some positive half-gap skips a member of the finite safe interval; the next actual prime need not hit any such hole. A zero-only hole is not counted.

- For each anchor prime p≤20,000 starting with the complete consecutive prefix from 3, omit exactly the next prime and append its successor. There are 2,261 trials, of which 2,257 are cold on that jump. Retain each of these and follow 350 more consecutive appends: **zero positive holes at all 792,207 checkpoints**, counting the jumped-to endpoint, and no actual hot apex. The four immediately hot one-omission cases were already known. The result strengthens the observable (whole shield rather than next apex); it does not cover arbitrary subsequent lengths.
- In a secondary test for p≤1,000, after 1–350 genuine intervening appends, omit exactly one more prime. Among the 57,050 cases that are also cold on the second jump, **none** has a positive hole immediately after it, and none has a hot apex in the next 31 genuine appends. This excludes adjacent omissions and also excludes the known 53→61→71 case, because there is no intervening genuine append between those two jumps. It is not an exhaustive two-omission test.

For related work, the [two-omission mixed-cone census](https://github.com/eliottcassidy2000/math/blob/f56d1d002a68835281f3993f3eb04115344b51db/research/littlewood-gilbreath-two-omission-overlap-cones-through-19997.md) covers a much larger family for the actual leading-apex observable, not the alternative-gap holes. This note's companion [one-below-maximum obstruction](https://github.com/eliottcassidy2000/abstract-structures/blob/25a9b8c583dbf3435792306b7bb8ae1e5b09709c/abstract-concepts/gilbreath-right-edge-one-below-maximum-geometric-holes.md) links three separate archive mechanisms and shows why a cold run does not logically imply a complete shield. The program stops a branch on its first invalid wall, tracks each right edge separately from the genuine one, and takes the largest hole from the backwards budget. Prime sieve and all used heights are safely within the integer range at these parameters. Run with Node.js.

```js

function replay(B=20000,T=350){
 const A=B+10000,s=new Uint8Array(A+1).fill(1);s[0]=s[1]=0;for(let j=2;j*j<=A;j++)if(s[j])for(let x=j*j;x<=A;x+=j)s[x]=0;
 const p=[];for(let j=3;j<=A;j+=2)if(s[j])p.push(j);
 const real=new Uint16Array(p.length),a=real.slice(),b=real.slice(),z={trials:0,cold:0,hits:[],holes:[],pairs:0,near:[],a2:[],early:[]};
 function append(a,n,h){for(let k=0;k<n;k++){const y=a[k];a[k]=h;h=Math.abs(h-y);}a[n]=h;return h;}
 function shield(a,n){let k=1,M=1;for(let j=0;j<n;j++)M+=a[j];for(let j=n-1;j>=0;j--){if(a[j]>k)return M-2*k-1;k+=a[j];}return -1;}
 for(let i=0;p[i]<=B;i++){
   a.set(real.subarray(0,i));
   const H=append(a,i,(p[i+2]-p[i])/2);
   z.trials++;
   if(H<=1){z.cold++;
   for(let j=i+2;j<=i+2+T;j++){
    let K=shield(a,j-1);
    if(K>0&&z.holes.length<25)z.holes.push([p[i],p[i+2],p[j],j-i-2,K]);
    if(j>i+2&&p[i]<=1000){
      b.set(a.subarray(0,j-1));let t=append(b,j-1,(p[j+2]-p[j])/2);
      if(t<=1){z.pairs++;let hall=shield(b,j);
       if(hall>0&&z.near.length<30)z.near.push([p[i],p[i+2],p[j],p[j+2],hall,j-i-2]);
       for(let w=j+2;w<=j+2+30;w++)if(append(b,w-2,(p[w+1]-p[w])/2)>1){if(z.a2.length<50)z.a2.push([p[i],p[i+2],p[j],p[j+2],p[w],p[w+1],j-i-2,w-j-2]);break;}
      }
    }
    if(j<i+2+T&&append(a,j-1,(p[j+1]-p[j])/2)>1){z.hits.push([p[i],p[i+2],p[j],p[j+1],j-i-2]);break;}
   }}
   if(append(real,i,(p[i+1]-p[i])/2)>1)throw Error('actual');
 }
 return z;
}
const R=replay();
if(R.trials!==2261 || R.cold!==2257 || R.pairs!==57050 || R.hits.length || R.holes.length || R.near.length || R.a2.length) throw Error("census");
console.log(R);
```
