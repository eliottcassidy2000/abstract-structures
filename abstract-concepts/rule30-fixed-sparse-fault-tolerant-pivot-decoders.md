# Sparse fault-tolerant phase reads at one Rule 30 tournament pivot

At left pivot −41 there are N=131072 phases of the single-pivot arc bit. The [consecutive-read census](rule30-right-pivot-pair-differences-consecutive-phase-decoder.md) needed 56 consecutive reads for an erasure or 62 for one unknown wrong answer. The [clean sparse bank](rule30-pivot-adaptive-information-limit-static-separation.md) gives 29 fixed offsets. That same 29-offset bank can be repaired to give:

| Fault | Fixed sparse upper bound | Fixed sparse lower bound |
|---|---:|---:|
| One flagged erasure | 36 | 19 |
| One wrong bit at an unknown offset | 43 | 22 |

The upper bounds use distinct offsets even modulo the half-period. The lower bounds follow by puncturing one bit (clean fixed optimum at least 18), and by counting disjoint radius-one balls (N(k+1)≤2^k), respectively. No claim of optimality within these brackets.

For distance at least d, partition the coordinates into d disjoint blocks. Any pair at distance less than d agrees on a block, so inspect only pairs in common buckets. The original bank has 740 pairs too close for d=2 and 8796 for d=3. An added offset can only increase pairwise distances, so a repair pass needs to keep only that initial list and update its distances. The successive bad-pair counts are 740, 390, 204, 102, 44, 16, 2, 0 and 8796, 4926, 2822, 1658, 980, 610, 382, 242, 152, 88, 48, 22, 8, 2, 0, respectively. The independent complete test below verifies the stated banks with no sampling of pairs.

```js
const N=131072,L=N/2,mask=N-1,w=new Uint8Array(N);let x=1n;for(let i=0;i<N;i++){w[i]=Number((x>>41n)&1n);x=(x^((x<<1n)|(x<<2n)))&((1n<<43n)-1n);}
const pc=(x)=>{x=x-((x>>>1)&0x55555555);x=(x&0x33333333)+((x>>>2)&0x33333333);return (((x+(x>>>4))&0x0f0f0f0f)*0x01010101)>>>24;};
function bad(S,d,lim=1e8){
 const lo=new Int32Array(N),hi=new Int32Array(N),code=new Float64Array(N);
 for(let i=0;i<N;i++){let a=0,b=0;for(let j=0;j<S.length;j++){if(j<23)a|=w[(i+S[j])&mask]<<j;else b|=w[(i+S[j])&mask]<<(j-23);}lo[i]=a;hi[i]=b;code[i]=a+2**23*b;}
 const seen=new Set(), out=[];
 for(let k=0;k<d;k++){let l=Math.floor(k*S.length/d),r=Math.floor((k+1)*S.length/d),mod=2**(r-l),shift=2**l;const head=new Int32Array(mod).fill(-1),next=new Int32Array(N);
 for(let i=0;i<N;i++){const c=Math.floor(code[i]/shift)%mod;
  for(let j=head[c];j>=0;j=next[j]){const ds=pc(lo[i]^lo[j])+pc(hi[i]^hi[j]);if(ds<d){const ky=i*N+j;if(!seen.has(ky)){seen.add(ky);out.push([i,j,ds]);if(out.length>=lim)return out;}}}
  next[i]=head[c];head[c]=i;
 }}
 return out;
}

const A=[0,41494,47275,31479,29144,65466,3401,51975,52754,6586,62016,48389,50613,47684,5394,35926,44871,15368,18078,62816,23773,23478,65473,29882,36978,41288,42519,13730,241,29963,22521,5747,33193,37655,37805,26809];
const B=[0,41494,47275,31479,29144,65466,3401,51975,52754,6586,62016,48389,50613,47684,5394,35926,44871,15368,18078,62816,23773,23478,65473,29882,36978,41288,42519,13730,241,3255,12089,38106,48685,35496,63031,24422,28742,14396,23400,4022,64718,14097,54427];
if (new Set(A).size!==36||new Set(B).size!==43 ||
    A.some(s=>s<0||s>=L)||B.some(s=>s<0||s>=L)) throw Error("invalid offsets");
if (bad(A,2,1).length || bad(B,3,1).length) throw Error("distance test failed");
```

## Exact Rule 90 contrast, at any distance

At the [comparable Rule 90 pivot](rule30-pivot-adaptive-information-limit-static-separation.md) the circular word has one constant half followed by its complementary half, hence two transitions per period. For any k fixed shifts, sum Hamming distances between the signatures of cyclic adjacent phases. Each coordinate contributes exactly two, so min distance d forces 2k≥dN. Equality is possible: take offsets 0,…,L−1, which distinguish all phases, and repeat that block d times shifted by jL, using distinct physical offsets. Each new block is the first block or its complement and has the same distances. Thus the exact fixed budget is dL. If offsets must instead be distinct **modulo the full period**, even all N shifts give adjacent phases distance only 2, so correcting one wrong read is impossible under that extra restriction. The sparse Rule 30 banks do not need repetition under either convention.

This compares two finite right-edge readout geometries. It does not establish irregularity of the Rule 30 moving center or a Gilbreath prime-wall statement.
