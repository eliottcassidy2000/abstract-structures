# Direct four-phase stacked-rank certificate with two arbitrary shared rows erased

The [fifteen completed-view replay](https://github.com/eliottcassidy2000/math/blob/5e5461e07cc1a2acf2eb0e3e83d552e138c58399/research/heraclitus_gilbreath_all_fifteen_four_phase_prime_views_20261215.md) certifies stacked rank over a 1,037-shared-row box ending at half-gap 4,251,647. The [abstract line-kernel tariff](https://github.com/eliottcassidy2000/abstract-structures/blob/bb5dc60523cdaa7e5ec069d9ac44a67e0339c844/abstract-concepts/gilbreath-line-kernel-exact-all-loss-budget.md) prices certifying from separate completed-view ranks. It need not be the cost of measuring or certifying the stack directly.

**New exact prime replay:** width 1,024, all 4,096 starting alignments, any two shared row indices deleted, by half-gap **3,288,047**. This uses three separately full-rank stacks supported in pairwise disjoint shared-index slabs. At every start, a deleted shared index belongs to only one slab. Two erasures leave one full-rank slab. No separate completed-view rank receipt is used. The same argument with the first two slabs gives one arbitrary shared erasure by 2,177,666.

For a start s, shared index i and raw phase a=0,…,3, row j-coordinate is b[4Pi+s+aP+j], exactly as in the linked source. In slab c=0,1,2 we take shared indices 272c through 272(c+1)−1. Enumerate its 1,088 raw rows in increasing (i,a) order; this gives raw index offset P(1088c+u). At each start and slab retain the shortest full-rank raw prefix, which can end partway through a group of four phases. The maxima below are taken over all starts separately; the global cutoff is the largest bit ever needed by one of these witnesses. Prefixes are within their owning slab, so partial final groups do not affect disjointness.

Exact receipts (half-gap count, maximizing start, raw rows used there):

```json
{"P":1024,"R":1088,"N":3350528,"last":56216099,"report":[[1065156,3268,1037],[2177666,2690,1036],[3288047,3055,1032]]}
```

If the actual retained rows are delivered as XOR streams and up to two whole streams can disappear as well, seven masks suffice: 1,2,4,8,11,13,14. These give the systematic binary [7,4,3] code: the parity-check columns are all seven nonzero three-bit columns, and hence no nontrivial vector of weight ≤2 lies in its kernel. Recover each remaining group's four raw phase values from the available streams, then apply the independent row-erasure result. At a partially read final group one can omit the group entirely and round that slab's cutoff up to a complete group before claiming stream recovery (at most 3,072 further half-gaps), or just use a common fixed-sized slab. Seven is optimal for universal pointwise recovery of four phase bits under two erased streams: a binary linear code of dimension four with distance ≥3 obeys 16(1+n)≤2^n by disjoint radius-one balls. This is **not** an optimality claim for joint decoding on the actual prime tape.

Exact replay, adapting the pinned newest-pivot timestamps to consecutive raw rows:
```js
function run(P,R){
  const N=(3*R+8)*P,X=Math.ceil((N+2)*(Math.log(N+2)+Math.log(Math.log(N+2))+2));
  const M=new Uint32Array((X>>>6)+1),b=new Uint8Array(N);
  for(let j=3;j*j<=X;j+=2)if(!(M[j>>6]&(1<<((j>>1)&31))))for(let k=j*j;k<=X;k+=2*j)M[k>>6]|=1<<((k>>1)&31);
  let last=3,k=0;for(let p=5;p<=X&&k<N;p+=2)if(!(M[p>>6]&(1<<((p>>1)&31)))){b[k++]=((p-last)>>1)&1;last=p;}
  if(k!==N)throw Error("short prime tape");
  const W=Math.ceil(R/32), report=[];
  for(let c=0;c<3;c++){
    const A=new Int32Array(R*W),stamp=new Int32Array(R).fill(-1),u=new Int32Array(W);
    let win=[0];
    for(let j=0;j<5*P-1;j++){
      u.fill(0);
      for(let i=0;i<R;i++){const t=P*(c*R+i)+j;let v=b[t];if(v)u[i>>5]|=1<<(i&31);}
      let time=j,w=0;
      while(w<W){
        const bits=u[w];if(!bits){w++;continue;}
        const pivot=(w<<5)+31-Math.clz32(bits&-bits),line=pivot*W;
        if(stamp[pivot]<0){A.set(u,line);stamp[pivot]=time;break;}
        if(stamp[pivot]<time){
          for(let l=w;l<W;l++){const old=A[line+l];A[line+l]=u[l];u[l]^=old;}
          const old=stamp[pivot];stamp[pivot]=time;time=old;
        }else for(let l=w;l<W;l++)u[l]^=A[line+l];
      }
      if(j<P-1)continue;
      let rank=0,i=-1,phase=j-P+1;
      for(let k=0;k<R;k++)if(stamp[k]>=phase&&++rank===P){i=k;break;}
      if(i<0)throw [P,R,c,phase,rank];
      const d=P*(c*R+i)+j+1;
      if(d>win[0])win=[d,phase,i+1];
    }
    report.push(win);
  }
  return {P,R,N,last,report};
}


const r=run(1024,1088);
if(JSON.stringify(r)!=="{\"P\":1024,\"R\":1088,\"N\":3350528,\"last\":56216099,\"report\":[[1065156,3268,1037],[2177666,2690,1036],[3288047,3055,1032]]}") throw r;
console.log(r);
```

Three older lenses:
- [Golomb versus graceful labels](https://github.com/eliottcassidy2000/math/blob/c30d5b558fc43bcda6b4555702e3b6ac33c80ee3/01-canon/theorems/THM-2786-binary-golomb-universal-edge-difference-separation-and-graceful-compression-boundary.md): separating every pair can demand more than separating the actual edges; similarly, full rank of every completed XOR view is stronger than what a stacked audit needs.
- [Sylvester remainder identity](https://github.com/eliottcassidy2000/math/blob/f37752205e21c1c6a7af16f9719aca1b7b7adc09/05-knowledge/hypotheses/HYP-3724-phi6-is-the-sylvester-map-egyptian-fraction-tower.md): pay separately for the remaining fraction rather than counting it twice; in the rank replay each deleted shared index is charged to one slab only.
- [Block-adaptive mosaic coding](https://github.com/eliottcassidy2000/math/blob/f707378e44b8ac0fc951459abba8537752978188/04-computation/tic/mosaic_v4.py): preserve exact local decoding while changing block allocation; here row slabs certify rank and the stream code protects transport, distinct jobs.

This is a finite parity-rank result. The raw slabs need not correspond to consecutive rear Newton degrees, and the proof supplies no upper bound on odd-cell mass or the integer Gilbreath wall.
