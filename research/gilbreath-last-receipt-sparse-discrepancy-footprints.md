# Sparse last-receipt survivors have just four depth footprints

For anchor 1,965,289 and the [marked box and actual future gaps](https://github.com/eliottcassidy2000/abstract-structures/blob/0a9339b4da23a6ffd5e5ea8cfbc8fd62621cf49f/research/gilbreath-last-prime-receipt-six-strips-reset-by-59.md), refine the [sparse reset audit](https://github.com/eliottcassidy2000/math/blob/13ec264c611d55b938f02aefab29cb7bec6094c2/research/gilbreath-last-receipt-four-edit-exact-reset-51.md) at append 50. Depths are zero based. The only surviving single edit replaces depth 13 by 0, making depths 65,67,69,71 equal to 2 rather than 0. The 271 surviving two-edit variants have exactly four distinct discrepancy supports:
```
support       count
65,67,69,71   265
65,66,69,70     2
65,66,67,68     2
65,67           2
```
Depth 65 is therefore a sufficient single sensor for finding every surviving lift in the one-/two-edit model at that append. This is a sharper claim than the coalescence date alone, but it is not asserted for three or four edits, let alone the full box.

## Exact replay

Use the prime sieve and marked lift domain construction from the first linked note. Take n=160 rather than 512; rebuild the genuine first 80 heights as there and the old parity at all n depths. The parity transform can be evaluated on length 256 and then truncated. The domain beyond the nonbinary frontier is the known binary tail. The following exhaustive continuation check uses old, D and gap in that notation.
```js
function run(x){
 let u=x.slice(),v=new Uint8Array(160);
 for(let t=0;t<50;t++){
  v[0]=gap[t];
  for(let i=1;i<160;i++)v[i]=Math.abs(v[i-1]-u[i-1]);
  if(v[159]>1)throw Error('nonbinary frontier');
  [u,v]=[v,u];
 }
 return u;
}
const h=run(old),x=old.slice(),M=[];
for(let i=0;i<80;i++)for(const v of D[i])if(v!==old[i])M.push([i,v]);
const single=[], cnt={};
const diff=u=>Array.from(u.keys()).filter(i=>u[i]!==h[i]);
for(let p=0;p<M.length;p++){
 const [i,u]=M[p];x[i]=u;
 let d=diff(run(x));if(d.length)single.push([i,u,d]);
 for(let q=p+1;q<M.length;q++){
  const [j,v]=M[q];if(i===j)continue;x[j]=v;
  const d=diff(run(x));if(d.length)cnt[d]=(cnt[d]||0)+1;x[j]=old[j];
 }
 x[i]=old[i];
}
if(JSON.stringify(single)!=='[[13,0,[65,67,69,71]]]')throw Error('single');
if(Object.keys(cnt).length!==4||cnt['65,67,69,71']!==265||cnt['65,66,69,70']!==2
 ||cnt['65,66,67,68']!==2||cnt['65,67']!==2)throw Error('two-edit footprints');
```
The 160-depth frontier lies beyond 77+50, so with common old binary data no subsequent disagreement can begin there when its carry is binary and has the prescribed common parity. The result concerns lift-model perturbations at an actual-prime anchor, not alternative genuine prime windows or unrestricted reset.
