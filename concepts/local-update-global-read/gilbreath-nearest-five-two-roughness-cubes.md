# Two exact roughness cubes in the nearest mixed five Gilbreath blocks

**Finite exact.** Keep all 235 marks of the [nearest five blocks](https://github.com/eliottcassidy2000/math/blob/6b34055098380185ee8c85f7d70d6bedb7241d22/research/erdos-gilbreath-nearest-mixed-five-hole-fence.md). By 79, only 19 internal holes escape the forced residues. Across all mark-safe phases at 79, the exact covered set among these 19 is either `{(1,142),(2,94)}` or `{(4,234),(5,200)}` (block number, local offset). Thus no more than 17 of the 19 can stay free of prime divisors through 79. Both 17-hole complements extend to all primes: adjoining either to the 235 marks gives an admissible 252-tuple. Check through prime 251; larger primes are automatic by cardinality.

**Conditional consequence.** Fix either complement and any finite bound B ≥ 79. There is a single start class modulo the primorial through B keeping all 252 positions free of primes ≤B and giving every other internal hole a divisor ≤79. Choose one allowed residue of the 252-tuple at each prime. By 79, the 17 extra sites avoid all chosen residues, so the exact two-mask computation forces the complementary pair to be covered in addition to the old forced holes.

In that **same** start class, every one of the 2^17 choices of which extra sites are actually prime occurs infinitely often, **assuming the [Dickson–Hardy–Littlewood conjecture for admissible linear forms](https://par.nsf.gov/servlets/purl/10527571)**. For each extra site that should be composite, choose a distinct fresh prime exceeding B and the full footprint. Assign it the unique start residue that kills this site and no other offset. CRT gives a progression. The prime-designated forms on it have no obstruction at primes dividing the step by construction, or at any other prime by admissibility of the 252 offsets. They have a common positive leading coefficient and distinct constants. With starts sufficiently large, every divisor is proper. Taking no extra primes gives the original consecutive-prime blocks, with those 17 holes having least factor above B. Taking every extra prime gives different blocks with the same bounded observer class. Gaps between the five tested intervals are not constrained. This is not a prime occurrence, uniform bound, or proof of Gilbreath.

Archive translations:
- [Disjoint-cycle subset convolution](https://github.com/eliottcassidy2000/math/blob/b45a6d04640eddcc648f4cd84d3ceef5e47986e0/04-computation/alpha3_ssc.py): replace disjoint convolution by idempotent union; collapsing duplicate masks is valid for feasibility but not phase counts.
- [Associahedral bracketings](https://github.com/eliottcassidy2000/math/blob/b45a6d04640eddcc648f4cd84d3ceef5e47986e0/05-knowledge/results/operad_species_23.out): changing the binary tree of mask merges preserves attainable unions, though intermediate state spaces may differ.
- [First-carry Hensel orbit law](https://github.com/eliottcassidy2000/math/blob/b45a6d04640eddcc648f4cd84d3ceef5e47986e0/01-canon/theorems/THM-3442-smooth-hensel-fibre-vector-field-orbit-law.md): refining a fixed prime-power sheet cannot restore a lost prime residue; a fresh CRT prime adds a genuinely new coordinate.

## Replay

```js
const X=[[0,10,12,16,18,28,30,36,40,42,46,52,60,66,72,78,88,96,100,106,112,120,130,138,148,156,166,168,178,186,196,198,208,210,220,228,238,240,250,252,256,262,270,276,280,282,292],[0,10,12,16,18,28,30,36,40,42,46,52,60,66,72,82,88,96,100,106,112,120,130,138,148,156,166,168,178,186,196,198,208,210,220,228,238,240,250,252,256,262,270,276,280,282,292],[0,8,18,24,30,38,44,50,60,68,72,78,84,92,102,108,110,114,122,128,134,138,140,144,152,162,170,180,182,192,194,198,204,212,222,224,234,242,248,254,260,270,278,282,284,290,294],[0,10,12,16,22,30,36,40,42,52,54,64,72,82,84,94,96,106,114,124,126,136,144,154,162,172,180,186,192,196,204,214,220,226,232,240,246,250,252,256,262,264,274,276,280,282,292],[0,10,12,16,22,30,36,40,42,52,54,64,72,82,84,94,96,106,114,124,126,136,144,154,162,172,180,186,192,196,204,210,220,226,232,240,246,250,252,256,262,264,274,276,280,282,292],[0,4,10,12,16,24,34,40,46,52,60,70,72,82,90,96,100,102,112,114,124,132,142,150,154,156,160,166,172,180,184,186,192,202,210,216,222,226,234,244,250,256,264,270,276,286,294]];
const h=[0,248064704256,3912766840108,4668144730746,4960857143368];
const Z=[1,5,2,3,2].map(i=>X[i]), A=Z.flatMap((b,i)=>b.map(x=>x+h[i]));
const H=Z.flatMap((b,i)=>Array.from({length:b.at(-1)-1},(_,k)=>k+1)
   .filter(x=>!b.includes(x)).map(x=>[i,h[i]+x]));
const P=Array.from({length:192},(_,i)=>i+2)
  .filter(p=>{for(let j=2;j*j<=p;j++)if(p%j===0)return false;return true;});
const R=P.map(p=>{const bad=new Set(A.map(x=>(p-x%p)%p));return Array.from({length:p},(_,i)=>i).filter(r=>!bad.has(r));});
const U=H.filter(([,x])=>P.every((p,i)=>R[i].length!==1||(x+R[i][0])%p));

const Q=Array.from({length:251},(_,k)=>k+2).filter(p=>{for(let j=2;j*j<=p;j++)if(p%j===0)return false;return true;});
let V=new Set([0]);
for(let i=0;P[i]<=79;i++){
 const masks=R[i].map(r=>U.reduce((m,[,y],j)=>m|((+(0===(y+r)%P[i]))<<j),0));
 V=new Set([...V].flatMap(m=>masks.map(t=>m|t)));
}
if(A.length!==235||U.length!==19||String([...V].sort((a,b)=>a-b))!=="66,294912")throw Error(String([...V]));
for(const mask of V){
 const W=A.concat(U.filter((_,i)=>!(mask>>i&1)).map(a=>a[1]));
 if(W.length!==252||Q.some(p=>new Set(W.map(w=>w%p)).size===p))throw Error("not admissible");
}

```
