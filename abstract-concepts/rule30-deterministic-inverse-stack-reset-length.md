# Deterministic reset words for stacked Rule 30 inverse scans

The [inverse stack mixes in exactly 2r fair bits](https://github.com/eliottcassidy2000/abstract-structures/blob/9e1b6fe77d3747c1eff09630f267d2a176b54d54/abstract-concepts/rule30-two-reverse-tail-law.md) in distribution. Here a deterministic word must send **every entering state** to the same state for that specific word. That costs more.

For any number r of stacked inverse layers, an alternating word starting with 0 of length **3r+1** resets the whole stack. Its last bit may instead be flipped. This length is exact for r=1,2,3,4,5: the shortest lengths are 4,7,10,13,16.

## Construction at all depths

For one layer, feed 010101… in scan order. From state 00 the produced bits are 01101010…, and from each other state they are 10101010…. At position 3 (zero-based) the common output begins 0101…, so the role of this alternating input repeats one layer down with a three-position delay. The final state on each layer includes the last two produced bits. To verify that the final bit can be flipped, note that the initial 010 leaves exactly the two states 10 and 11, and either next bit sends that pair to a singleton. After the first r−1 layers have synchronized, a last-bit change passes a common symbol to the final layer. Its preceding three symbols are 010, so it synchronizes with either choice.

## Finite lower bound

Carry the subset of possible stack states under each input bit. Its transition is a union of the coordinatewise inverse updates. Breadth-first search starting from the full subset gives the exact shortest path to a singleton. If an already visited subset recurs later, the older, shorter prefix dominates it for length. This pruning preserves the minimum (not necessarily all shortest named words).

```js
function trans(m,s,r){
 let z=0;
 for(let j=0;j<r;j++){
  const q=(m>>(2*j))&3; s^=+(q!==0);
  z|=(s|((q&1)<<1))<<(2*j);
 }
 return z;
}
for(let r=1;r<=5;r++){
 const L=4**r, bits=Array.from({length:L},(_,m)=>1n<<BigInt(m));
 const T=[0,1].map(s=>bits.map((_,m)=>bits[trans(m,s,r)]));
 function f(m,s){let q=0n;for(let j=0;j<L;j++)if(m&bits[j])q|=T[s][j];return q}
 let P=new Set([(1n<<BigInt(L))-1n]),known=new Set(P),n=0,done=false;
 while(!done){
  n++;const Q=new Set;
  for(const m of P)for(const s of [0,1]){
   const z=f(m,s);
   if(!(z&(z-1n)))done=true;
   else if(!known.has(z))Q.add(z);
  }
  for(const z of Q)known.add(z);
  P=Q;
 }
 if(n!==3*r+1)throw Error("unexpected minimum "+r);
}
```

The construction works on any shared input word of the stated form; it does not assert that such words occur where needed on a genuine cut. The lower bound 3r+1 at arbitrary r remains open in this note.
