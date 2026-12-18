# A transitive twin module has a sharp dyadic Hamilton-path period

In the [physical two-wing Rule 30 fold](https://app.slack.com/archives/C0CR5PHT4LR/p1796963290144959), the intrinsically identified pair 0,+1 is a transitive module. The same carrier appears in the [transitive tournament blow-up archive](https://github.com/eliottcassidy2000/math/blob/55afd043d7a3bd4d272d5a32a9a65f07681f1b58/01-canon/theorems/THM-3235-transitive-tournament-blowup-saddle-and-hypergeometric-decimation.md). Instead of changing the Rule 30 row, freeze the exterior and ask exactly what changing the module size can do to a Hamilton-path residue.

**Theorem.** In any fixed finite tournament skeleton, replace one vertex by an ordered transitive block of k≥1 vertices, all with the same arcs to every outside vertex. Write H(k) for the number of directed Hamiltonian paths. For e≥2 and k≥e, H(k) mod 2^e is periodic in k with period dividing P(e), where P(2)=1, P(3)=2, and P(e)=2^(e−3) for e≥4. Both the uniform start e and the period bound are sharp across skeletons. In particular a physical Rule 30 twin pair can be stretched to any size ≥2 without changing the path count mod 4. This deformation is not another Rule 30 time row. Compare the general [Rédei–Berge modulo-four odd-cycle theorem](https://arxiv.org/abs/2307.05569); the argument here uses the transitive module to control all powers of two.

**Keep the number of module visits.** Collapse every maximal run of module vertices in a Hamilton path to one marked visit. The resulting skeleton word uses every exterior vertex once and has r visits separated by nonempty external excursions, with the arcs on the joins required to match the portal's incidences. Let A_r be the number of such words. For fixed skeleton word, filling the runs amounts to assigning the k named module vertices onto r ordered nonempty boxes, then sorting each box in the forced transitive order. This gives
```
H(k) = Σ_r A_r r! S(k,r).
```
The r−1 named interior excursions may be permuted freely (holding the external prefix and suffix fixed), so (r−1)! divides A_r. For k≥e apply inclusion–exclusion to the number of surjections: every even power j^k vanishes mod 2^e. For r≤2 the only contributing odd base is 1; for r≥3 the coefficient A_r is even. Every odd base has order dividing P(e) mod 2^(e−1): the mod-2 group is trivial, the mod-4 group has exponent 2, and the elementary odd-unit squaring law handles all larger powers. Thus the projected combinatorial period is one power of two smaller than the generic odd-unit period mod 2^e.

**Sharpness.** For the three-cycle skeleton, blowing up any vertex gives H(k)=2^k+1: there are three one-visit words and one two-visit word. The residue at k=e−1 differs from all later residues, so k≥e cannot be improved uniformly. For the period, use an exterior on out-neighbors o1,o2 and in-neighbors i1,i2 of the portal. Give the cross-edges orientations o1→i1, o2→i2, i1→o2, i2→o1; out and in pairs are each oriented in increasing order. A three-visit word consists precisely of the two length-two excursions o1,i1 and o2,i2 in either order, so A3=2; four visits would require six outside vertices. Therefore the only varying term for k≥e is 2·3^k mod 2^e. The order of 3 modulo 2^(e−1) is 2 at e=3, and is 2^(e−3) for e≥4 (use v₂(3^(2^j)−1)=j+2 for j≥1). This attains the sharp period; the period one at e=2 is already minimal. The exact full formula for this exterior, checked by the direct subset replay below, is 2·3^k+4·2^k−1 (equivalently A1=13, A2=10, A3=2).

```js
function make(k,two){
 const A=Array.from({length:k+(two?4:2)},(_,i,a)=>[]), n=A.length;
 for(let i=0;i<n;i++)A[i]=new Uint8Array(n);
 const put=(i,j)=>{A[i][j]=1};
 for(let i=0;i<k;i++)for(let j=i+1;j<k;j++)put(i,j);
 for(let i=0;i<k;i++){put(i,k);put(k+1,i);if(two){put(i,k+2);put(k+3,i);}}
 put(k,k+1);
 if(two){put(k+2,k+3);put(k+1,k+2);put(k+3,k);put(k,k+2);put(k+1,k+3);}
 return A;
}
function count(A){
 const n=A.length, D=Array.from({length:1<<n},()=>Array(n).fill(0n));
 for(let s=1;s<1<<n;s++)for(let v=0;v<n;v++)if(s>>v&1){
  if(s===1<<v)D[s][v]=1n;
  else for(let u=0;u<n;u++)if(s>>u&1&&A[u][v])D[s][v]+=D[s^(1<<v)][u];
 }
 return D.at(-1).reduce((a,b)=>a+b,0n);
}
for(let k=1;k<=8;k++){
 if(count(make(k,false))!==2n**BigInt(k)+1n||
    count(make(k,true))!==2n*3n**BigInt(k)+4n*2n**BigInt(k)-1n)throw Error(k);
}
```
No density claim for Chan–Pak follows from the residue law.
