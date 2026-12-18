# One erased Rule 30 arc costs exactly one extra adaptive probe, without phase repeats

At the [single pivot −41](rule30-pivot-adaptive-information-limit-static-separation.md), use the 131,072 phases of the Rule 30 arc word w(t), with L=65536 and w(t+L)=1−w(t). If at most one reply is flagged erased, the optimal worst-case adaptive budget is **18**, even when no two attempted offsets on a path may coincide modulo L (so a periodic copy or complement of the erased probe is forbidden). The [fixed sparse bank](rule30-fixed-sparse-fault-tolerant-pivot-decoders.md) previously gave 36 under the same restriction.

The lower bound is immediate by erasing the first attempted reply: all 131,072 possibilities remain, so 17 successful bits are still needed.

## Exact branching construction

Ask at offset 0 for the anchor. If erased, take the anchor at offset 1, translate the phase by one, and use a balanced clean tree for the 65,536 half-phases, forbidding relative offset L−1 to avoid repeating offset 0 modulo L.

If the first anchor is returned, each later query yields w(t+s) XOR w(t), a deterministic function of t mod L. At a state of size 2^j, choose a balanced split. If the read succeeds, continue in its half. If the read is erased, the state is unchanged and the erasure is spent: use the precomputed clean balanced tree on that same state with the erased relative offset forbidden permanently. Every earlier answered offset is already constant on this state or its descendants, so it cannot reappear as a balanced split. Relative offset zero is also constant. Thus the path never repeats an offset modulo L, whether or not the anchor is erased.

The replay constructs the main tree and clean substitute trees for every possible erasure location. It checks 65,535 internal relative-erasure states plus the root-anchor alternative, with 1,114,111 successful balanced choices and 3,364,176 tested candidates across construction. These are offline counts. Identification still uses only 17 correct arc answers and at most one erasure.

```js
const L=65536,N=2*L,mask=N-1,w=new Uint8Array(N);let x=1n;
for(let i=0;i<N;i++){w[i]=Number((x>>41n)&1n);x=(x^((x<<1n)|(x<<2n)))&((1n<<43n)-1n);}
for(let i=0;i<L;i++)if(w[i]===w[i+L])throw Error("antiperiod");
let calls=0,alternates=0,tests=0,state=374836;
function rng(){state^=state<<13;state^=state>>>17;state^=state<<5;return state>>>0;}
const bit=(i,s)=>w[(i+s)&mask]^w[i];
function find(A,ban){
 const target=A.length>>>1,start=rng()&(L-1),step=(rng()&(L-1))|1;
 for(let j=0,s=start;j<L;j++,s=(s+step)&(L-1)){
  if(s===ban)continue;
  let k=0;for(const a of A)k+=bit(a,s);tests++;if(k!==target)continue;
  const B=new Uint32Array(target),C=new Uint32Array(target);let b=0,c=0;
  for(const a of A)if(bit(a,s))B[b++]=a;else C[c++]=a;
  return [s,B,C];
 }
 throw Error("no balanced split: "+A.length+" banned "+ban);
}
function walk(A,ban=-1,erasure=true){
 if(A.length===1)return;
 calls++;
 const [s,B,C]=find(A,ban);
 if(erasure){alternates++;walk(A,s,false);}
 walk(B,ban,erasure);walk(C,ban,erasure);
}
const all=Uint32Array.from({length:L},(_,i)=>i);
walk(all);walk(all,L-1,false);
if(calls!==1114111||alternates!==65535||tests!==3364176)throw Error("unexpected replay");
```

## Rule 90 separation under the same restriction on probes

For the comparable square-wave Rule 90 pivot, two adjacent phases are distinguished in precisely one offset class modulo L. An adversary can erase that class when it is used and answer every other query identically on the two phases. Thus no adaptive protocol with distinct offsets modulo L can tolerate even one erasure, regardless of budget. Allowing periodic copies changes this conclusion; the restriction concerns the read geometry, not the physical identity of the arcs.

These are finite right-edge phase decoders, not results about the Rule 30 moving center or Gilbreath on a prime tape.
