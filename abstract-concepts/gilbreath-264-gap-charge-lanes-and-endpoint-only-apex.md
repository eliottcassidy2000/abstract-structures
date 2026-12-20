# A 264-gap Gilbreath append certificate from coarse data

Freeze the actual odd-prime half-gap word from 3 through 80,420,113. Append any k≤264 positive half-gaps bounded by 8,192. Every entry surviving at depth 4,679,419 is binary. For all k≤264 the full apex is therefore its Pascal parity on the original extended word.

This extends the [nine-gap charge certificate](https://github.com/eliottcassidy2000/math/blob/e3bc8bba96de0442c9245df652fa89053ed027a2/research/lagrange-gilbreath-nine-terminal-gaps-binary-charge-certificate.md). The inputs to this replay are the cap, old right-edge parities, and the verified persistent binary old edge from that note. No integer triangles for any synthetic append and no enumeration of the 2^k parity patterns are needed.

## Uniform clearing, independent of append bits

At time t call the appended state at offset j from the old edge x_j(t), starting at j=0. It obeys x_j(t+1)=|x_j(t)−x_(j−1)(t)|, with the old edge as x_(−1). The entire word stays bounded by the cap B=8192 (the old maximum is 110). When the predecessor of a hot site is permanently binary, each predecessor one lowers that site by one until it is binary, and zeros leave it unchanged. Thus B−1 ones suffice.

Modulo two, the all-even baseline comes from the old right edge and the difference from any other append is a Pascal convolution. At the predecessor j−1 it has offsets 0,…,j−1, so depends only on t mod R, where R is the least power of two at least j. In the interval currently paying charges, let a_r and b_r be baseline zero and one counts in lane r. The unknown bits may complement a lane, but either way that lane supplies at least min(a_r,b_r) ones. There need not be a choice of actual append bits attaining all lane minima simultaneously: this is a conservative relaxation, not a sharp lower bound. Pay B−1 guaranteed charges, then advance to the next site. Start at depth 16, since the predecessor note verifies the old edge is binary from depth 16 (the old array is all binary by row 174). The old edge parity at time t is the XOR zeta transform of the reversed original half-gap bits on the submasks of t by Lucas's theorem. The whole old array is still present long enough to make the last payment, at depth 4,679,419; its apex is at depth 4,692,518. Once the last payment is made the array is binary. The same certificate applies to any prefix of the append by light-cone causality.

Selected payment times: nine at 149,079, 64 at 1,088,797, 128 at 2,213,275, 256 at 4,529,496 and 264 at 4,679,419. Trying a 265th within the same old-edge tape fails this schedule, not necessarily the underlying property.

## The sentinel reads

For k=217 the frozen seed contributes one and all appended positions are selected by the apex Pascal mask. The sum of the half-gaps is (P_end−80,420,113)/2, where P_end is the appended odd endpoint. The normalized apex is 1 iff P_end≡1 (mod 4), regardless of internal gaps under the cap. Thus the parity register is a single endpoint residue. The actual consecutive-prime extension to k=217 ends at 80,424,193, with maximum half-gap ≤76; it gives one. This is not a prime-adjacency inference without examining the actual extension.

At k=256 there are exactly eight selected positions: 218,220,222,224,250,252,254,256. The frozen seed contributes one. At k=264 there are twenty selected positions: 2,4,6,8; 218,220,222,224,226,228,230,232; 250,252,254,256,258,260,262,264. Again the frozen contribution is one. Each selected half-gap needs only parity. These are normalized half-gap apex results, not a proof about the prime-2 boundary or an infinite extrapolation.

## Prior mechanisms worth carrying forward

- [Petersen frieze sign charts](https://github.com/eliottcassidy2000/math/blob/20ed23a0d7bb7ea6c1542d827168c5f0fe08d5c1/05-knowledge/results/petersen_frieze_345_20261206/replay.js): conjugate traces can have different directed path counts, motivating an explicit choice-independent charge rather than trusting one baseline.
- [Lehmer-five aliquot drivers](https://github.com/eliottcassidy2000/math/blob/7e25f081c16e77f2022b2ae02614332cacf25669/05-knowledge/results/collatz_aliquot_lehmer_five_20260927.md): persistent support versus a dynamically consumed valuation suggests keeping a separate ledger of spent unit charges and permanent binary sites.
- [Farey violation ladder](https://github.com/eliottcassidy2000/math/blob/a3540cc1666092182e26ea3c68434fdcc7836332/01-canon/theorems/THM-841-violation-ladder-order-statistic-profiles.md): an exact per-gap family is more informative than total dangerous occupancy. Here the analogous refinement is by dyadic time lane before taking a worst-case complement.

## Exact replay (JavaScript)

```js
const run=function(K=256,B=8192){
const X=80420113,N=4692519,z=new Uint8Array((X>>1)+1);z[0]=1;
for(let p=3;p*p<=X;p+=2)if(!z[p>>1])for(let q=p*p;q<=X;q+=2*p)z[q>>1]=1;
const E=new Uint8Array(N);let at=N,last=3,max=0;
for(let p=5;p<=X;p+=2)if(!z[p>>1]){const h=(p-last)/2;max=Math.max(max,h);E[--at]=h&1;last=p}
if(at||last!==X||max!==110)throw Error("anchor");
const aps=[];
for(let k=1;k<=K;k++){const d=N+k-1;let b=0,wt=0,first=-1,last=-1;
for(let s=d;;s=(s-1)&d){if(s<N)b^=E[N-1-s];else {wt++;if(last<0)last=s-N+1;first=s-N+1}if(!s)break;}
aps.push([k,d,b,wt,first,last]);}
for(let h=1;h<N;h*=2)for(let i=0;i<N;i+=2*h)for(let j=i+h;j<Math.min(i+2*h,N);j++)E[j]^=E[j-h];
const keep=(1n<<BigInt(K))-1n;let W=0n,t=0;const steps=[];
const adv=()=>{W=(W^(W<<1n)^BigInt(E[t]))&keep;t++;};
while(t<16)adv();
for(let j=0;j<K;j++){
const R=1<<Math.ceil(Math.log2(Math.max(1,j)));const a=new Int32Array(R),b=new Int32Array(R),mask=j>0?1n<<BigInt(j-1):0n;let usable=0,o=t;
while(usable<B-1&&t<N){
const r=t&(R-1);
if(!j)usable+=E[t];else if(W&mask){if(a[r]<b[r])usable++;a[r]++;}else {if(b[r]<a[r])usable++;b[r]++;}
adv();}
if(usable<B-1)break;
steps.push([j+1,t,t-o]);
}
return {checked:steps.length,last:steps.at(-1),examples:steps.filter(([k])=>[9,16,32,64,128,192,224,240,248,250,251,252,253,254,255,256].includes(k)),ap:aps.filter(([k])=>[9,64,128,192,224,240,248,250,251,252,253,254,255,256].includes(k)),active264:Array.from({length:K},(_,j)=>j+1).filter(j=>j<=264&&((N+j-1)&(N+263))===N+j-1),ap217:aps[216],lastApex:aps[263],active256:Array.from({length:K},(_,j)=>j+1).filter(j=>j<=256&&((N+j-1)&(N+255))===N+j-1),allSlots:aps.filter(([k,,,wt])=>k===wt).map(x=>x[0])};
};
const r=run(300);
if(r.checked!==264||r.last[1]!==4679419||r.ap217.join(",")!=="217,4692735,1,217,1,217"||r.lastApex.join(",")!=="264,4692782,1,20,2,264"||r.active256.join(",")!=="218,220,222,224,250,252,254,256")throw Error(JSON.stringify(r));
function prime(p){if(p===2)return true;if(p<3||p%2===0)return false;for(let q=3;q*q<=p;q+=2)if(p%q===0)return false;return true;}
let p=80420113,max=0;for(let j=1;j<=264;j++){let q=p+2;while(!prime(q))q+=2;max=Math.max(max,(q-p)/2);p=q;if(j===217&&p!==80424193)throw Error("217 endpoint");}
if(p!==80425187||max!==76)throw Error("actual extension");
```
