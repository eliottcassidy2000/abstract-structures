# Exactly nine square-sum chords at the 53-step spill; cross-rail clocks and a real 88-step join

This extends [Ramanujan's endpoint chord and triple clock at k=189](https://github.com/eliottcassidy2000/math/blob/a2b5544e8608b1a88a051a81a05edaf5aec9953a/research/ramanujan-collatz-optimal-spill-square-sum-three-clock-obstruction.md). Here chords may connect *any* two aligned shifted heights on either rail; the first triple-clock opportunity moves to **k=17**. A genuine smaller-source first-spill rival there takes exactly **88** shortcuts under those marks with a ternary unit parameter. The unconstrained minimum there is 85.

## All chords and the sharp cap at k=10

Write X_i=8^(k−i)9^i m and use two vertices A_i=X_i and B_i=2X_i per block row, i=0,…,k. Join two if their integer sum is a square. These are shifted heights, not the raw sources and not a claim about a square-sum Hamiltonian path. For i<j and d=j−i, put U=8^d,V=9^d. The four sums, after factoring out 8^(k−j)9^i m, are
```
A_i+A_j: U+V       B_i+B_j: 2(U+V)
A_i+B_j: U+2V     B_i+A_j: 2U+V.
```
At a same-row pair the coefficient is 3. Strip the power of two: the three odd coefficients are U+V, U/2+V, 2U+V. A sum is square iff its dyadic valuation is even and the squarefree part of m is that of the odd coefficient. This rule is exact.

In the 53-step progression m≡37,885,225 mod 8·3^14, we have m≡1 mod 3 and 8. Thus same-rail chords need even d and cross-rail chords need odd d (strip the power of two *before* reducing mod 3). The A_i+B_j type at d=1 has odd coefficient 13≡5 mod 8, impossible. Same-row pairs are impossible by valuation at 3. All surviving squarefree parts at k=10, by ordinary trial division, are:
```
double-to-main  1  1
same  2  145
main-to-double  3  985
double-to-main  3  1753
same  4  10657
main-to-double  5  75433
double-to-main  5  124585
same  6  793585
main-to-double  7  5831545
double-to-main  7  8977273
same  8  59823937
main-to-double  9  454529353
double-to-main  9  655855945
same  10  182421049
```
They are all distinct. Hence one m activates only one row/type, with the exception that “same” activates both same-rail directions on opposite parities of j. For d=2 it gives five A–A chords on even indices, and four B–B chords on odd indices. They form paths on six and five vertices respectively; all remaining vertices are isolated in this chord graph. Every other type gives at most seven chords (same rail d≥4) or at most five (cross rail). Thus the maximum is **9**, achieved exactly at squarefree part 145. It is compatible with both the 53-step progression and 19 seam: choose m=145 r², solve the unit square-root equation mod 3^14, and take r odd and divisible by 19. None of the listed coefficients is divisible by 19, so *any* of these 53-step chord marks, if also on the seam, forces 19²|m and forbids a deeper initial page zero.

## Three zero clocks first become possible at k=17

Require the initial page 4·8^k m−19 to vanish modulo 11, 41 and 19². Necessarily v_19(m)=1. A chord's odd coefficient must be divisible by 19. Since U^(-1)V≡13^d mod 19 has order 18, the first eligible lengths are respectively d=9 (same rail), d=16 (A_i+B_j), d=2 (B_i+A_j). Same-row coefficient 3 is excluded.

- For d=2, 2U+V=209=11·19, so m would be divisible by 11 and the page could not vanish mod 11.
- For d=9, C=8^9+9^9 satisfies C/19≡4 mod 19, with v_19(C)=1. The zero mod 11 means (19·C·8^k | 11)=+1 and requires odd k. The zero mod 19² means ((C/19)·8^k | 19)=+1; the exact checks are listed below for 9≤k≤16.
- For d=16 with k=16 the sole pair has k−j=0, but U+2V has valuation one at 2, so the sum cannot be square.

For the d=9 row, the exact existence of roots for m=C t² modulo (11,19²) is respectively (yes,no) at k=9,11,13,15 and (no,yes) at k=10,12,14,16. This is also sufficient as a *necessary-test parameterization* even if C has a square factor: all relevant prime squares in C are units at 11 and 19, and thus do not change those character checks.

At k=17 take i=0,j=16 and the cross chord A_0+B_16. Its odd coefficient is C=1993757677207169. Choose m=C t², t odd with t≡3 mod 11 and 41, t≡9 mod 19. Then the three page zeros hold, and A_0+B_16=16 C m=(4Ct)². Because C≡2 mod 3, if we additionally ask for a 3-adic unit parameter it must be 2 mod 3. The exact 88 assertion here is for that **unit** subfamily. The clocks and chord alone do not force a rival.

## Real first-spill join in the marked unit subfamily

The reverse tree of the earlier compiler, now restricted from inception to m≡17 mod 24 (i.e. m≡1 mod 8, 2 mod 3), finds no rival through 87 (577,533 nodes), and the following ribbon succeeds at 88:
```
m ≡ 60794349137 (mod 753145430616)
inverse bits from the spill, 1=odd predecessor:
1000100010110100011100110010001010111100110101101001001010111111111111111111111111111111
```
The progression is legal at the first representative and the strict height inequality persists thereafter. The modulus is 8·3^23. Solve C t²≡60794349137 mod 3^23 by a unit Hensel lift (two roots), and append the prime clock and oddness congruences by CRT. Here is a direct witness:
```
t = 183073294664329
m = 66822445801363851181944914711350672015307729
original seed = 150470771005503702576956364218045781137617902596800267681787
fresh smaller seed = 109835601223560275448898361220928776788918073994938675101695
```
Both routes meet at the first spill of the original, and the rival uses its odd incoming edge. This is an exact first-spill receipt, not just a table contact, and the exclusion through 87 applies to the whole unit class.

### Integer replay of the 87/88 check

```js
const search=(k,L,stop=true)=>{const D=Array.from({length:L+1},(_,i)=>3n**BigInt(i)),E=Array.from({length:L+1},(_,i)=>2n**BigInt(i)),p=8n**BigInt(k),q=3n**BigInt(2*k-1);
let nodes=0,R=[];
function f(t,u,v,a,b,w){nodes++;const x=p*a-5n,X=p*b,delta=u-x,drift=v-X;
if(delta<0n||drift<0n){const lb=delta<0n?0n:delta/(-drift)+1n;R.push([t,a,b,lb,w].map(String));return stop}
if(t===L)return false;const r=L-t;if((u+1n)*E[r]>=(x+1n)*D[r]&&v*E[r]>=X*D[r])return false;
if(v%3n===0n){if((2n*u-1n)%3n===0n&&f(t+1,(2n*u-1n)/3n,2n*v/3n,a,b,w+"1"))return true}
else{let j=0n;while((2n*(u+v*j)-1n)%3n!==0n)j++;if(f(t+1,(2n*(u+v*j)-1n)/3n,2n*v,a+b*j,3n*b,w+"1"))return true;}
return f(t+1,2n*u,2n*v,a,b,w+"0");
}f(1,17n*q-2n,24n*q,17n,24n,"1");return [nodes,R]};
if(search(17,87)[0]!==577533 || search(17,87)[1].length) throw Error("cap");
if(search(17,88)[1][0][0]!=="88") throw Error("witness");
```

Three archive transfers: [square-sum trade cycle covers](https://github.com/eliottcassidy2000/math/blob/e13903a0ae5f096b3e3bd129bbc10af11be88b8f/05-knowledge/results/chanpak_switching_divided_powers_20261122/LATIN-CYCLE-TYPE.md) distinguish a path from a disconnected cover; the two paths above are both part of the extremizer. [Fermat polygon chord square classes](https://github.com/eliottcassidy2000/math/blob/5ec1816de0ff82c54fa9b5dd8b75f3d0f7e08b3e/05-knowledge/results/fermat_polygon_chord_energies_and_period_splits_20261127/README.md) retain a quadratic class rather than just a length; here it decides which rail is legal. [Translated elliptic chord obstructions](https://github.com/eliottcassidy2000/math/blob/cb12a34ef9b19e49e7c698b721ca33cb3edaa253/05-knowledge/results/square_sum_elliptic_translation_obstruction_20261019.md) illustrate why an odd valuation can veto a gluing before the geometric construction is attempted.
