# Missing-cycle gcds normalize the whole aggregate inventory numerator

[The second Hilbert coefficient](https://github.com/eliottcassidy2000/math/blob/1d0072c9cdea0d5b3e58b911303b0e49a2765598/research/gilbreath-aggregate-crown-second-hilbert-coefficient-genus-boundary-gcd.md) measures the gcd left after removing each named cycle. That same datum controls an **all-degree** reduction of the [weighted Lawrence inventory algebra](https://github.com/eliottcassidy2000/abstract-structures/blob/49c1571809af2b7f3ef01c32fd449f7b7dfa8155/concepts/marked-path-jet-comparison/gilbreath-aggregate-lawrence-inventory-series.md).

For c>=2 cycle lengths l_i set
```
d = gcd_i l_i,
b_i = gcd(l_j : j!=i)/d,
h_i = l_i b_i.
```
If P_l(z) denotes the numerator with the unreduced denominator (1−z)^(2 sum l_i), then **P_l(z)=P_h(z) exactly**. The operation changes the denominator, so it does not preserve the number of inventories or the Smith gcd. At each prime it lifts a unique smallest valuation to the second-smallest one, and does nothing if that minimum is already tied. In particular it is idempotent: after the operation, omitting any one length leaves the same gcd as the full list.

### Proof

A Lawrence relation is given by a signed vector u with sum l_i u_i=0. Reducing modulo the gcd of every other length shows b_i divides u_i, since gcd(l_i, d b_i)=d. Therefore u_i=b_i v_i gives a bijection, preserving signs, between the old relation lattice and the ordinary relation lattice sum h_i v_i=0. In the old matching-product ring, let X_i=U_i^(b_i), Y_i=V_i^(b_i). The old ideal is exactly the extension of the new ideal on X,Y. Each X,Y variable has degree h_i. Each old variable's residual powers of exponents 0,...,b_i−1 give a graded free basis for this extension; their series is product_i (1−z^h_i)^2/(1−z^l_i)^2. Combine it with the old ordinary edge residual factor product_i (1−z^l_i)^2/(1−z)^(2 sum l_i). The result is the new matching-product quotient times product_i (1−z^h_i)^2/(1−z)^(2 sum l_i), which is precisely P_h over the old denominator.

### A closed entire numerator when the new weights coincide

When all h_i=h, the transformed relation lattice is sum v_i=0. A monomial is then determined by its per-cycle total exponents and by its total X exponent. For ordinary degree t in the X,Y variables, there are binomial(t+c−1,c−1) choices of per-cycle totals, and t+1 choices of total X exponent; all choices occur by distributing that total within the capacities. The quotient series is [1+(c−1)x]/(1−x)^(c+1) at x=z^h. Thus the full old numerator is
```
P_l(z) = (1+(c−1)z^h)(1−z^h)^(c−1).
```
For (6,10,15), the normalized weights are (30,30,30). The entire numerator is 1−3z^60+2z^90, while the denominator is (1−z)^62 and the old Smith factor is trivial. This is stronger than knowing its genus-15 boundary correction. For any two lengths the new weights always coincide at their least common multiple, recovering the first-collision numerator. These are finite aggregate facts, not prime adjacency.

### Direct replay

The following forms each numerator from bounded weighted sumsets, not from lattice substitution, and compares both descriptions through degree 130 for eleven examples.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
const middle=L=>{const d=L.reduce(gcd);return L.map((x,i)=>x*L.filter((_,j)=>j!==i).reduce(gcd)/d);};
function directNumerator(L,K){
 let S=Array(K+1).fill(0n);
 function visit(i,n,B){
  if(i===L.length){S[n]+=BigInt(B.size);return;}
  const q=L[i];let A=B;
  for(let k=0;n+k*q<=K;k++){
   visit(i+1,n+k*q,A);
   A=new Set([...A,...[...B].map(x=>x+(k+1)*q)]);
  }
 }
 visit(0,0,new Set([0]));
 for(let q of L)for(let t=0;t<2;t++)for(let k=K;k>=q;k--)S[k]-=S[k-q];
 return S;
}
function closed(c,h,K){
 let P=Array(K+1).fill(0n);P[0]=1n;
 for(let j=0;j<c-1;j++)for(let k=K;k>=h;k--)P[k]-=P[k-h];
 for(let k=K;k>=h;k--)P[k]+=BigInt(c-1)*P[k-h];
 return P;
}
const tests=[[2,3],[2,3,4],[2,3,5],[6,10,15],[4,6,10],[6,10,14],[6,15,21,35],[2,2,2],[2,3,5,7],[3,4,12],[7,11,13]];
for(let L of tests){
 const H=middle(L),A=directNumerator(L,130),B=directNumerator(H,130);
 if(A.join()!==B.join())throw Error(L);
 if(H.every(x=>x===H[0])&&A.join()!==closed(L.length,H[0],130).join())throw Error("closed "+L);
}
console.log(tests.length);
```
