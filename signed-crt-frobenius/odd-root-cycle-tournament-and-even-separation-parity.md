# Odd root cycles: a Paley tournament at the first digit and an exact separation-parity test

Start from the [signed CRT/Petersen atlas](../abstract-concepts/wheel-width45-all-characteristics-and-petersen-card-lifts.md), the [all-three-vertices example at 19](https://github.com/eliottcassidy2000/math/blob/74713c8a60d6ec6449e42555379e5b7c812ebb27/research/weil-fermat-rail-all-branches-ternary-lift-at19.md), the [Petersen pentagon at 11](https://github.com/eliottcassidy2000/math/blob/c03408078e5c3950edc6fe42d5f9770b6d86589a/research/fermat-mixed-rail-irreducible-pentagon-mod11.md), and the [generic root-trie test](https://github.com/eliottcassidy2000/math/blob/b0c811d4b557db3c2e8bf26b20ba459a990f6cfd/research/fermat-mixed-rail-root-trie-exact-local-density.md). Specializing the trie to one odd cycle gives a closed density formula, and an actual marked rail with an even separation.

## The first-digit tournament

Take p≡3 mod 4 and an odd simple cycle of k distinct residues v_i, with a quadratic at each edge having those two simple roots and negative-square leading coefficient. Away from the vertices the product of all quadratics is a nonsquare, so there are no admissible elements. At vertex i, remove its two incident edges. The remaining square tests say precisely that χ(v_i−v_j) alternates as j follows the residual path (v_(i+1),...,v_(i−1)): on any surviving edge the two signs must differ because the leading coefficient is a nonsquare.

Thus this is a named induced Paley tournament test, not just an odd-cycle count. At every passing i there is a sign s_i with χ(v_i−v_(i+d))=s_i(−1)^(d−1) for 1≤d≤k−1. Antisymmetry implies all passing rows have the same s_i. Indeed the reverse offset is k−d, and k is odd. If one passes, the passing vertices are exactly those untouched by the disagreement edges between the actual tournament and the corresponding cyclic parity orientation. If k−1 pass, all k pass (the last row is determined); if all pass, the induced tournament is one of the two cyclic parity orientations. For k=3 the cited triangle result ensures at least one passes, giving one or three. No existence conclusion is needed for k≥5.

## Exact local measure from the separating digit

At any passing vertex, signs toward its two neighbors in the root cycle are opposite. The unit characters of the two incident derivatives are therefore opposite, say α and −α. Other quadratics stay nonzero squares on this residue ball. Let u,v be the incident p-adic roots reducing to the vertex. Apply the ordinary [odd-prime Hensel square criterion](https://kconrad.math.uconn.edu/blurbs/gradnumthy/hensel.pdf#page=4).

* If u=v, that root alone survives and has mass zero. Away from it the valuations agree but the unit signs oppose.
* If d=v_p(v−u) is odd, no point survives. Outside their common depth-d ball the unit signs still oppose, and inside at least one distance has odd valuation d.
* If d is even and finite, the branch **always has positive mass**. Let e=(v−u)/p^d mod p and σ=αχ(e). Its total Z_p Haar measure is exactly

      p^(−d) [(p−1−2σ)/(4p) + 1_(σ=1)/(p(p+1))].

For the last statement, write x=u+p^d y. At normalized residues y≠0,e the conditions are χ(y)=α and χ(y−e)=−α. Expanding the two sign filters gives (p−1−2σ)/4 such residues; the character sum sum_y χ(y(y−e))=−1 follows by counting solutions of z²=y(y−e) after completing the square and factoring the difference of two squares. At each of y=0,e, the other factor passes precisely when σ=1. The first factor's admissible even-valuation half shells sum to 1/[2p(p+1)] in either endpoint cell. Add the cells and scale by p^(−d). A first differing digit can therefore create a positive sector rather than automatically killing it.

## Actual prescribed rail at 19

At M=4 use signs `--+-+----+`, compare phases 0,4,9, and take p=19. The starting integrality class is h_0≡100596 mod 262144; this is compatible with every 19-adic residue by CRT. Use 4h_(i+1)=3h_i+(s_i−s_(i+1))/2 and the tests 1+2M h_i−h_i². All three vertices 3,10,17 pass modulo 19. Their two incident roots lifted modulo 19³ are:

    3  : 2302, 1580 (separation valuation 2)
    10 :  941, 5045 (separation valuation 1)
    17 : 5926, 5261 (separation valuation 1)

At 3, α=χ(2)=−1 for phase zero and e=−2 has χ(e)=+1. Then σ=−1, giving *exactly five entire surviving classes* modulo 6859 and mass **5/6859**. The other two branches die by the odd-separation rule. The replay checks all residues at depth three and the actual rail cylinder. This establishes a local result for the three prescribed tests, not a simultaneous solution of every rail test at every prime or a Fermat offset factor.

```js
const p=19,m=p**3,I=[0,4,9],s=[..."--+-+----+"].map(x=>x==="+"?1:-1);
const mod=(x,m)=>(x%m+m)%m;
function F(x,m){let h=x,r=[];const inv=m===19?5:1715;
 for(let i=0;i<s.length;i++){if(I.includes(i))r.push(mod(1+8*h-h*h,m));
 if(i+1<s.length)h=mod(inv*(3*h+(s[i]-s[i+1])/2),m);}return r;
}
const full=m=>Array.from({length:m},(_,x)=>x);
const roots=I.map((_,i)=>full(m).filter(x=>!F(x,m)[i]));
if(JSON.stringify(roots)!==JSON.stringify([[941,5926],[2302,5261],[1580,5045]]))throw Error("roots");
function pass(m){const S=new Set(full(m).map(x=>x*x%m));return full(m).filter(x=>F(x,m).every(y=>S.has(y)));}
if(pass(p).join()!=="3,10,17"||pass(m).join()!=="497,858,1941,3024,3385")throw Error("pass");
let h=100596;
for(let i=0;i+1<s.length;i++){h=(3*h+(s[i]-s[i+1])/2)/4;if(!Number.isInteger(h))throw Error("cylinder");}
```
