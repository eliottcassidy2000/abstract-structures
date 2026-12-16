# Collatz descent: motif counts forget the seam, a moving wedge cell can certify it

The [size-indexed descent packets](https://github.com/eliottcassidy2000/math/blob/27fe7d0ace059d16d281f301fa45861647632ccc/05-knowledge/results/collatz_size_descent_packets_20261209/README.md) carry verified affine guards; their [38-vertex carrier](https://github.com/eliottcassidy2000/math/blob/27fe7d0ace059d16d281f301fa45861647632ccc/05-knowledge/results/collatz_size_descent_packets_20261209/CARRIER.md) stores a known packet. Here a different 38-vertex carrier shows exactly what an unmarked motif check can forget. A second construction is a literal product-table comparison that retains the missing order information.

## A matched pentagon deck with opposite descent verdicts

Use the shortcut T(n)=n/2 or (3n+1)/2. For a parity word take one three-vertex atom per bit, transitive for 0 and a directed triangle for 1. Join atoms forward in chronological order as an ordinal sum A, then close strongly with two marked-port vertices b,z and A→b→z→A. The graph is strong because every atom reaches b and is reached from z. The word is recoverable from the full unmarked graph: b is the unique outdegree-one vertex whose outneighbor has outdegree 36: any outdegree-one vertex in A points only to b, whereas b points to z, which beats all 36 vertices of A. Deleting b and z leaves the atoms as ordered strong components, grouping each three consecutive transitive singletons into a 0 block using the known three-vertex framing. Equivalently, record the position of each nontrivial three-vertex component; the other positions are forced by the total of 36 vertices.

The two 12-bit words
```
110110111110
101111101101
```
have identical counts of every subsequence of lengths ≤3. Their resulting tournaments on 38 vertices have the same complete induced subtournament deck through order 5, including **45 directed triangles and 7158 directed pentagons** each. The legal starts 2299 and 553 have opposite verdicts: 2299 stays above its start for all 12 steps (minimum positive-time value 2587); 553 falls to 415 at step 2. Both are odd, and end above their starts. The exact carries are 34159 and 35237, with common numerator multiplier 3^9 and denominator 2^12; their difference 1078 is zero modulo 77. CRT lets the starts agree on any selected starting residue mod 77, and the terminal residues then agree as well. These are comparisons of the starting and ending marks, not of all intermediate marks.

**Deck transfer.** When an induced subgraph uses at most two vertices of an atom, the atom's bit has no effect: a singleton or a directed pair has the same unmarked type. If it uses three vertices of an atom, a subgraph of order at most L touches at most L−2 atoms. For each allocation of vertices among the two ports and the ordered occupied atoms, the falling choice counts inside atoms of the same size are constant; the induced type only depends on that chosen subsequence of bits. Thus the full deck through L agrees if the words have identical subsequence counts through L−2. The same argument gives the trivial size-only contributions for allocations with no full atom.

**Any fixed motif order, any fixed odd modulus.** Start with blocks U=1^a 0^b and V=1 0^b 1^(a−1), where b≥1 is chosen with 2^b=1 modulo the odd wheel M and a is large enough that (3/2)^a≥2^(2b). For M=1 take b=1. Each initial block has the same length and letter counts and the same affine map mod M, because its zero run acts as identity there. Iteratively replace (U,V) by (UV,VU). The noncommutative series generating subsequences of a concatenation is the product of the two series. If S_U−S_V first occurs in degree k+1, their commutator has no term below k+2, since S_V has constant term 1. Thus each step raises the common deck order. A string of these original blocks beginning with U has no contracting prefix: U is noncontracting, both blocks have multiplier at least 2^b, and a full U pays for the worst initial debt 2^b on any subsequent block. A string beginning with V retreats at step two on every legal positive odd start n>1, because (3n+1)/4<n. The dyadic guard and any common starting residue mod M are jointly satisfiable on unbounded positive progressions. Affine maps agree modulo M at the endpoints. Any preassigned finite product-cell crop can also be made literally unwrapped at every stage by taking sufficiently large lifts in the two progressions. No such argument applies to an adaptive crop allowed to follow the first wrap.

## A positive construction: use the row-3 wrap front as the comparison

Use the plus-rail odd modulus m(n)=4n+1 and the coordinate-labeled wedge 1≤a≤b≤(m−1)/2 from the [signed-table atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/856e86eb0c6ddfd7bbe3dc5c7eefceb8f86a1377/abstract-concepts/collatz-signed-table-overlap-and-return-quotient-spectrum.md). A product is wrapped if its least nonnegative label differs from its ordinary product.

Given starting n≥3, fix **one** cell address (3,b), b=floor((m(n)−1)/3). For any later *named* state y, the cell is unwrapped and present iff y≥n. Indeed its product lies in [m(n)−3,m(n)−1], whereas successive plus-rail moduli differ by 4. If y≥n the address is present; if y<n either it is absent or its product wraps. Treating absence as evidence uses the verified wedge domain. This same test works at any tick without changing the queried address.

If both cells must physically exist, use a proposed later modulus m'≥9 and the address (3,ceil(m'/3)). When m'<m bracketing by at least four, the product is in [m',m'+2] and is wrapped on m' but not on m. Conversely such a shared cell proves m'<m. The base state n'=1 is already a verified target. Rows 1 and 2 cannot distinguish two boards by wrapping on shared cells: all their wedge products are at most m'-1 on the smaller board. Thus row 3 is the first common row with this exact certificate. The word/height registration must still prove that m' belongs to the **same starting orbit**; the cell does not force a crossing to occur.

The [physical comparison result](https://github.com/eliottcassidy2000/math/blob/25d426f99f22e3451ff5675dfc35d10dc71e8b82/research/physical-edge-one-lie-petersen-and-platonic-cut-budgets.md) makes the companion distinction. The degree-two Moore hosts C₃ and C₅ both have two-edge cuts and cannot tolerate one wrong once-only comparison. A cubic host such as Petersen adds actual fresh comparisons across the opened seam. It is those named comparisons, not the count of pentagons, that matter. The clean wrap test above does not claim one-error tolerance.

## Finite replay

```js
function first(N) {
for(let n=1;n<=N;n++){const us=new Map(),vs=new Map(),pow3=Array.from({length:n+1},(_,i)=>3**i),pow2=Array.from({length:n+1},(_,i)=>2**i);let ans=null;
 function f(s,i,c,drop,F){if(ans)return;if(i===n){const key=F.join(",");if(drop){if(us.has(key))ans=[us.get(key),s];else if(!vs.has(key))vs.set(key,s);}
 else{if(vs.has(key))ans=[s,vs.get(key)];else if(!us.has(key))us.set(key,s);}return;}
 for(let a=(i===0?1:0);a<=1;a++){const G=F.slice();for(let j=6;j>=0;j--)G[2*j+1+a]+=F[j];f(s+a,i+1,c+a,drop||pow3[c+a]<pow2[i+1],G);}}
 const F=Array(15).fill(0);F[0]=1;f("",0,0,false,F);if(ans)return [n,...ans];
}return null;}
const f=first(12);
if(f.join()!=="12,110110111110,101111101101")throw Error("minimal three-deck search");
for(const [i,w] of f.slice(1).entries()){
 const n=[2299,553][i];let x=n,min=Infinity,descent=0;
 for(let j=0;j<w.length;j++){if(x%2!==+w[j])throw Error("guard");x=x%2?(3*x+1)/2:x/2;
  min=Math.min(min,x);if(!descent&&x<n)descent=j+1;}
 if(min!==[2587,415][i]||descent!==[0,2][i])throw Error("descent replay");
}
```

The minimality replay concerns pairs of odd-start words with matching three-subsequence decks and opposite coefficient-prefix verdicts, not all possible strong tournament motif collisions. This is a finite obstruction and a same-orbit comparison primitive, not an infinite Collatz proof.
