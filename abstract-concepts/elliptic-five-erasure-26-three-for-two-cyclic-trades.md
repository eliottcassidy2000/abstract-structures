# No named three-for-two trade reaches a 26-lane bank

The [27-lane transitive census](https://github.com/eliottcassidy2000/math/blob/857b1ab72aa145ddc8904932042fdaf51f3dbecb/research/hardy-elliptic-four-five-erasure-transitive-twenty-seven.md) gives exactly twelve cyclic five-erasure witnesses. I checked all 35,100 three-lane deletions from those twelve witnesses, followed by the addition of any two distinct fresh nonzero masks. None produces a 26-lane witness **with the nine names fixed**. This extends [Heraclitus's named two-for-one exclusion](https://github.com/eliottcassidy2000/math/blob/5adb26a4fe83693e22c07ca4a6201dbd5d5d7ead/research/heraclitus-elliptic-five-erasure-no-25-lane-gram-rank.md) by one edit. It does not extend [Riemann's rebasable result](https://github.com/eliottcassidy2000/math/blob/5a378215c5cb526ea95742491b731098d934776d/research/riemann-elliptic-five-erasure-all-twelve-cyclic-rebasing.md) to three-for-two.

A named cut test (i,v), with v a nonzero binary vector avoiding i, is hit by a lane a iff a avoids i and has odd dot product with v. There are 2,295 tests, each needing six hits. After a three-deletion, any test short by two requires both fresh masks in its allowed set. Any test short by one then requires either fresh mask in its allowed set. Intersect all two-short sets first. Exactly 666 deletion triples have no shortage above two and retain a nonempty intersection of allowed masks (also covering the vacuous case). For every allowable first new mask, intersect all remaining missed tests' allowed sets for the second mask. No distinct second mask survives. A replacement that reuses a just-deleted mask reduces to a smaller trade, already excluded in the same replay.

```js
console.log((()=>{
const pc=new Uint8Array(512);for(let i=1;i<512;i++)pc[i]=pc[i>>1]^(i&1);
const rot=a=>((a<<1)&511)|(a>>8),orbs=[],see=new Set();
for(let a=1;a<512;a++)if(!see.has(a)){let o=[];for(let x=a;!see.has(x);x=rot(x)){see.add(x);o.push(x);}orbs.push(o);}
const O=orbs.filter(a=>a.length===9), K=O.map(L=>Uint8Array.from({length:255},(_,i)=>L.reduce((p,a)=>p+(!(a&1)&&pc[a&(2*(i+1))]),0)));
const wins=[];for(let a=0;a<O.length;a++)for(let b=a+1;b<O.length;b++)for(let c=b+1;c<O.length;c++)if(K[a].every((w,i)=>w+K[b][i]+K[c][i]>=6))wins.push([...O[a],...O[b],...O[c]]);
const tests=[], masks=[];for(let i=0;i<9;i++)for(let v=1;v<512;v++)if(!(v>>i&1)){
 const q=new Int32Array(16), h=new Uint8Array(512);
 for(let a=1;a<512;a++)if(!(a>>i&1)&&pc[a&v]){q[a>>5]|=1<<a;h[a]=1;}
 tests.push(q);masks.push(h);
}
let counts={};function inc(x){counts[x]=(counts[x]||0)+1;}
for(const L of wins){
 const S=new Uint8Array(512);for(const a of L)S[a]=1;
 const bank=new Int32Array(16).fill(-1);bank[0]^=1;
 for(const a of L)bank[a>>5]&=~(1<<a);
 let z=masks.map(q=>L.reduce((s,a)=>s+q[a],0));
 const C=masks.map(q=>L.reduce((s,a,i)=>s|(q[a]<<i),0));
 for(let k=1;k<=3;k++){
 function go(start,rem,rm,w){
  if(rem===0){inc('rm'+k);
   let ds=[],ones=bank.slice();
   for(let j=0;j<z.length;j++){
    let x=C[j]&rm,n=z[j];while(x){x&=x-1;n--;}
    const d=6-n;if(d>k-1)return;if(d<1)continue;
    if(d===k-1){const t=tests[j];for(let l=0;l<16;l++)ones[l]&=t[l];if(!ones.some(Boolean))return;}
    ds.push([j,d]);
   }
   inc('repair'+k);
   if(k===1)throw JSON.stringify({L,w,add:[]});
   for(let l=0;l<16;l++){for(let x=ones[l];x;x&=x-1){const a=32*l+31-Math.clz32(x&-x);
    if(k===2)throw JSON.stringify({L,w,add:[a]});
    const t=ones.slice();t[l]&=~(1<<a);let ok=true;
    for(const [i,d] of ds)if(d===2||!masks[i][a]){
      const u=tests[i];for(let j=0;j<16;j++)t[j]&=u[j];if(!t.some(Boolean)){ok=false;break;}
    }
    if(ok){const j=t.findIndex(Boolean);throw JSON.stringify({L,w,add:[a,32*j+31-Math.clz32(t[j]&-t[j])]});}
   }}
   return;
  }
  for(let i=start;i+rem<=27;i++)go(i+1,rem-1,rm|(1<<i),[...w,L[i]]);
 }
 go(0,k,0,[]);
 }
}
 return {wins:wins.length,counts};})());
```

Expected count:
`{wins:12, counts:{rm1:324,rm2:4212,rm3:35100,repair3:666}}`.
