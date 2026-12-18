# Five hub returns have a new unique minimum prime bank

The [depth-four minimum](./gilbreath-hub-depth-four-unique-ten-prime-bank.md) has ten primes. For five returns there are again **exactly ten** in the only minimum bank, but four are replaced. Start from the [standalone phase-box census](https://github.com/eliottcassidy2000/math/blob/102cf40e161f4e5f104d0ad48d258b2642bd2ded/research/hardy-gilbreath-hub-unmarked-exact-four-five-six-seven-return-banks.md): its 115 individually permissive primes leave 164,224 physical five-tuples. The ten primes below already leave exactly those 164,224.

```
137   96,0,26,19,4
139   96,6,26,55,1
149   72,1,26,54,3
179   96,6,26,56,4
191   96,0,26,54,4
193   96,0,2,55,4
199   84,0,30,49,4
223   24,0,26,55,4
229   84,0,26,49,10
233   98,48,26,55,4
```

Each row is a private rejection: the marked ordered word tuple fails the prime on the left, and passes the other 114. Every sufficient subset of the individually permissive bank must therefore include every one of the ten listed primes. Depth four and five share six: 137, 149, 179, 191, 223, 229. Depth-five additions are 139, 193, 199, 233; the removed ones are 151, 157, 167, 173. Thus the number of required tests stays unchanged, but even the *identity* of the exact minimum is depth-specific.

**Replay.** Run the standalone phase-box definitions through `meets` in the linked census, then run this short extension. The first check proves sufficiency by inclusion and equal finite counts. The lower bound is verified by physical offsets independently of how those phase boxes are pruned. At five returns p>901 is automatic because there are only 901 physical endpoints, and the original hub wheel is already imposed.

```js
const W=[[149,[72,1,26,54,3]],[199,[84,0,30,49,4]],[137,[96,0,26,19,4]],[193,[96,0,2,55,4]],[223,[24,0,26,55,4]],[139,[96,6,26,55,1]],[179,[96,6,26,56,4]],[191,[96,0,26,54,4]],[229,[84,0,26,49,10]],[233,[98,48,26,55,4]]];
const G=bank(5), n=count(bd(5).Z);
let S=[pack(Array.from({length:5},()=>Ds.map(k=>(1<<k)-1)).flat())];
for(const [p,words] of W){
 S=intersect(S,charbox(G.find(t=>t.p===p)));
 const V=words.flatMap((w,j)=>O[w].map(x=>x+60060*j));
 const rejects=G.filter(q=>new Set(V.map(x=>x%q.p)).size===q.p).map(q=>q.p);
 if(rejects.length!==1||rejects[0]!==p)throw Error("private witness "+p);
}
if(G.length!==115||n!==164224n||count(S)!==n)throw Error("sufficiency");
```

This is the unmarked residue-basis model: primes choose independent starting phases once a common physical tuple is fixed. It is not a consecutive-prime witness and does not address the prime-2 boundary.
