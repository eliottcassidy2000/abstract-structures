# A 942-state near-wall reverse-candidate filter

Use the [exact short inverse sieve](https://github.com/eliottcassidy2000/math/blob/b1a5b462b3e101831f4e6f45ea4c896444c6f104/research/collatz-twenty-odd-full-marked-pell-reflection-and-near-wall-fresh-sieve.md), with the height hypothesis held **external**. The Boolean output on a named landing is whether a different incoming edge can reach a smaller source in at most twelve inverse steps under that height hypothesis. For a forward even edge the read is w≡2 mod3. For a forward odd edge it is the union of the 6-, 9-, and 11-step residue classes in the cited sieve. If fed the ongoing forward parity word, this arithmetic component can be run as an exact deterministic register of **942 states**, or ten bits. A transparent 960-state presentation uses w mod729 and the current Boolean result. Neither register encodes whether a landing lies in the height band, the exact length of the reverse witness, or whether a longer join exists.

## Why the smaller state works

All forward moves divide by 2, a unit in this odd modulus. On input 0 apply w→w/2; the new Boolean output only needs its mod-3 residue. On input 1 apply w→(3w+1)/2; the new output may need mod2187, but the multiplication by 3 means the old residue mod729 already determines it. Thus none of the old upper trit needs storage after the old Boolean output is emitted. There are 960 attainable pairs (w mod729, current output) among the 2,916 detailed states: all residues mod2187 for incoming even, and only 2 mod3 for incoming odd.

A further exact identification merges each set of three low residues r,r+243,r+486 for r≡0 mod27. All have Boolean output zero. Even transitions leave them divisible by 27 and preserve their congruence mod243. At the first odd transition the outputs are zero, since the new residue is 41 mod81, which no accepting odd class contains. Their new underlying residues mod729 now agree exactly. There are nine such triples, removing 18 states.

## Minimality and synchronization

Partition refinement in the detailed 2,916-state presentation starts with the current Boolean output and splits on the two successor classes. The partition at depth j identifies states giving identical output for every word of at most j bits. It has 940 classes at depth 153 and 942 at depth 154, and does not split thereafter. Thus all 942 classes are necessary for arbitrary online parity suffixes under this definition. Each detailed state is realized by a positive integer with the specified incoming edge: even predecessor 2w, or odd predecessor (2w−1)/3 when w≡2 mod3. Any finite continuation word can be imposed on that state by CRT, since it fixes a dyadic class, independently of the odd residue. That realization concerns the arithmetic gate; the height interval is not claimed for every word.

Given a common suffix containing seven odds, the arithmetic output forgets the initial ternary phase because the affine slope has numerator divisible by 3^7 and denominator a power of 2. Six odds do not suffice in general: the shared word `111011000001` has six odds and ends odd. Its three attainable final residues are 281,1010,1739 mod2187; only 1739 accepts. This extends the synchronized-word method without treating a ternary filter fraction as independent of the forward word.

```js
const M=2187,h=(M+1)/2, gate=w=>w%81===20||[410,524,695].includes(w%729)||[167,248,581,1145,1739,1760,1820,1910,1991].includes(w);
const S=[...Array.from({length:M},(_,r)=>[r,0]),...Array.from({length:M/3},(_,r)=>[3*r+2,1])],id=(r,b)=>b?M+(r-2)/3:r;
const N=S.map(([r,b])=>[id(r*h%M,0),id((3*r+1)*h%M,1)]);
const out=S.map(([r,b])=>+(b?gate(r):r%3===2));let C=out.slice(),count=[new Set(C).size];
while(1){const m=new Map(),D=N.map(([a,b],i)=>{let s=[C[i],C[a],C[b]].join();if(!m.has(s))m.set(s,m.size);return m.get(s);});if(m.size===count.at(-1))break;count.push(m.size);C=D;}

if(count.length!==155||count.at(-2)!==940||count.at(-1)!==942)throw Error("refinement");
const pairs=new Set(S.map(([r,b],i)=>[r%729,out[i]].join()));
if(pairs.size!==960)throw Error("presentation");
let vals=[0,1,2];
for(const b of "111011000001")vals=vals.map(r=>(b==="1"?3*r+1:r)*h%M);
if(vals.sort((a,b)=>a-b).join()!=="281,1010,1739"||vals.filter(gate).join()!=="1739")throw Error("six-odd control");
```
