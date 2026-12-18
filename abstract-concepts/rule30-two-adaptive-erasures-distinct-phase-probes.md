# Two flagged erasures cost exactly two extra Rule 30 arc reads

At the same pivot −41 as the [one-erasure result](https://github.com/eliottcassidy2000/abstract-structures/blob/43e5fe784414db046e1429311a55914b4d0c1276/abstract-concepts/rule30-adaptive-erasure-distinct-phase-probes.md), there are 131,072 phases. With up to **two** flagged erasures, exactly **19** adaptive reads suffice and are necessary, even with no two offsets on a transcript equivalent modulo 65,536. The [one unflagged lie result](https://github.com/eliottcassidy2000/abstract-structures/blob/1304aa6d6f062fdff8c179d86911d660289235f0/abstract-concepts/rule30-adaptive-one-lie-exact-phase-budget.md) is a different fault model.

Lower bound: erase the first two reads. Neither conveys any phase information, and identifying one of 2^17 phases still takes 17 binary answers in the worst case.

For the matching certificate, try anchor offsets 0, 1, 2 in that order until one succeeds. Let j be the successful anchor offset, and translate the unknown phase by j. The word is antiperiodic across the half-period L, so the XOR of an offset answer with the anchor answer depends only on the translated phase modulo L. The successful anchor will also distinguish the two phases once the residue modulo L is known.

The clean answer branch always halves the remaining residue set. Erasure instead leaves it intact, adds the offset to a ban list, and spends one erasure. Previous successful offsets are constant on the current state in the relative XOR register; hence a later balanced split cannot repeat one. Prior erased anchor offsets, after translating, start the ban list at L−1, or L−1 and L−2. No transcript can use more than 1+16 successful reads and two erasures. The exact replay below exhausts the three anchor cases and every subsequent erasure location and binary answer without sampling phases or fault positions.

```js
const replay = () => {
const L=65536,N=2*L,mask=N-1,w=new Uint8Array(N);let x=1n;
for(let i=0;i<N;i++){w[i]=Number((x>>41n)&1n);x=(x^((x<<1n)|(x<<2n)))&((1n<<43n)-1n);}
for(let i=0;i<L;i++)if(w[i]===w[i+L])throw Error("antiperiod");
let calls=[0,0,0],tests=0,state=374836;
function rng(){state^=state<<13;state^=state>>>17;state^=state<<5;return state>>>0;}
function find(A,b0,b1){
 const target=A.length>>>1,start=rng()&(L-1),step=(rng()&(L-1))|1;
 for(let j=0,s=start;j<L;j++,s=(s+step)&(L-1)){
  if(s===b0||s===b1)continue;
  let k=0;for(const a of A)k+=w[(a+s)&mask]^w[a];tests++;if(k!==target)continue;
  const B=new Uint32Array(target),C=new Uint32Array(target);let b=0,c=0;
  for(const a of A)if(w[(a+s)&mask]^w[a])B[b++]=a;else C[c++]=a;
  return [s,B,C];
 }
 throw Error("no balanced split: "+[A.length,b0,b1]);
}
function walk(A,e,b0=-1,b1=-1){
 if(A.length===1)return;
 calls[e]++;
 const [s,B,C]=find(A,b0,b1);
 if(e)walk(A,e-1,s,b0);
 walk(B,e,b0,b1);walk(C,e,b0,b1);
}
const all=Uint32Array.from({length:L},(_,i)=>i);
walk(all,2);walk(all,1,L-1);walk(all,0,L-1,L-2);
return {calls,tests};
};
const r = replay();
if (r.calls.join(",") !== "8978431,1048576,65535" || r.tests !== 28776790) {
  throw Error("unexpected replay");
}
```

The counts correspond to 10,092,542 verified nonleaf balanced choices. Rule 90 at the square-wave pivot is already impossible with one erasure under the same restriction: two adjacent phases have just one distinguishing offset class, so erasing that class can make their transcripts identical. The comparison is for fixed pivot phase identification, not the moving center or a statement about prime tapes.
