# The sharp binary unit-clock test and the number of first lifts

Use the [odd spectral decomposition](https://github.com/eliottcassidy2000/math/blob/054680365a35ddaaadf1acea3c041bad1b452d02/research/hardy_rule90_all_exact_binary_frobenius_clock_stencils_20261214.md) and the [arbitrary-prime finite-recognition theorem](https://github.com/eliottcassidy2000/math/blob/019c0729e008e19d393e2a4ff4b413f093edd5d6/research/rule90_general_prime_clock_frobenius_finite_recognition_20261214.md). Work on one odd spectral factor O[C_(2^h)], where O is unramified with residue field size q, σ applies its Frobenius to coefficients and doubles the clock exponent. A **unit seed** here means its augmentation mod 2 is nonzero.

For h≥1 the least sufficient exponent R such that solvability of σ(U)=U² mod 2^R recognizes exact unit seeds is
```
R=h       for q=2;
R=h+1     for q>2.
```
These sharper exponents do not apply to zero-augmentation components. For example, finite binary width-eight zero-augmentation seeds persist beyond mod 8.

## One wild bit per digit, with a sharp impostor

Write U=E(J²)+J F(J²). All odd coefficients of σ(U) vanish. The odd coefficients of U² are exactly 2EF, so EF=0 mod 2^(R−1). If R≥2 and U has nonzero augmentation, at least one of E,F has nonzero augmentation and hence is a unit in the smaller group ring (its reduction is local). Thus the other vanishes mod 2^(R−1). Shift by J⁻¹ if necessary, which preserves the equation. After dropping the vanishing rail, the surviving E obeys the same equation in the smaller subclock modulo 2^(R−1). Each peeling step loses only one digit. The trivial clock stops at R=1; for q=2 the order-two unit case already stops at R=1 because its two binary coefficients cannot both be nonzero with nonzero sum. This proves sufficiency.

For sharpness, a seed supported in the subgroup of order 2^j always extends through precision 2^(h−j+1): after each digit, extend the allowed subgroup to twice its size. The current residual lies inside the old subgroup, and σ is onto that subgroup from the doubled one over the residue field. Adding 2^r times its preimage modifies σ(U) by the required digit and does not modify U² mod 2^(r+1). For q>2 take two distinct nonzero coefficients on the order-two subgroup. Their sum is nonzero, the seed lives through 2^h, and it is not one rail. For q=2 and h≥2 put three ones on the order-four subgroup. Their sum is nonzero, this seed survives 2^(h−1), and again it is not one rail. These are actual approximate solutions, not just compatible eigenvalues.

## Closed mod-4 count across all sectors

At precision 4 the same odd coefficient test becomes EF=0 in F_q[K]/((K−1)^m), where m=2^(h−1). This is sufficient as well: the remaining even-address residual is in the image of σ on binary clock coefficients, which is exactly the even rails. If E has (K−1)-order a<m, there are (q−1)q^(m−a−1) choices for E and q^a choices for F in its annihilator. If E=0 all q^m choices of F work. The exact number of surviving seeds in this factor is consequently
```
q^m + m(q−1)q^(m−1).
```
Multiply over the odd spectral factors. In width 36 (m=2, q=2,4,64) this gives **3,891,200** seeds surviving mod 4, against **16,445** exact lifts. Number of lifts of an individual surviving seed is a separate question; branches can still disappear at the next digit.

## Replays and historical sources

The first step of the replay constructs unit impostors through their last allowed precision up to h=7, using the unramified quadratic O=Z_2[t]/(t²+t+1) when q=4. The second directly counts all binary seeds at even widths up to 18 in eight clock fixtures. No assertion is made about a global Frobenius descent, the arithmetic cover behind Selfridge, or a prime-wall estimate.

- [The exact Mahler bit defect](https://github.com/eliottcassidy2000/math/blob/4f344dc9bf7204ed6e3c8702e31452298c6b93a1/01-canon/theorems/THM-4082-mahler-renormalized-linear-chart-and-exact-bit-defect.md): the first discarded digit matters, so the lower sharpness examples here are genuine advances through the prior digit, not rank estimates.
- [Fano code spectral sectors](https://github.com/eliottcassidy2000/math/blob/b2254f93b5c956d3fe85078fea2a3d8c0802b90a/05-knowledge/results/session34_gauge_representations_20261023/FINITE_CODE_SPECTRAL_BRIDGE.md): a quotient decomposes the calculation into different blocks; the residue field size here changes the exact stopping depth by one.
- [The sevenfold twin seam](https://github.com/eliottcassidy2000/math/blob/a2af0558dd38d2f20b62305e5406a3c0fba0f339/05-knowledge/results/chanpak_changed_contacts_20261117/TWIN_SEAM.md): congruent phase restrictions can be necessary without selecting a physical prime witness. Here a finite phase can survive exactly as an approximate clock without being an exact one.

```js
const md=(x,M)=>(x%M+M)%M;
function defect(U,M){
 const d=U.length,Z=Array.from({length:d},()=>[0,0]);
 for(let i=0;i<d;i++){
  const [a,b]=U[i],K=Z[2*i%d];K[0]+=a-b;K[1]-=b;
  for(let j=0;j<d;j++){
   const [v,w]=U[j],P=Z[(i+j)%d];P[0]-=a*v-b*w;P[1]-=a*w+b*v-b*w;
  }
 }
 return Z.map(z=>z.map(x=>md(x,M)));
}
for(let h=1;h<=7;h++)for(const ext of [false,true]){
 if(!ext&&h===1)continue;
 const d=1<<h,j=ext?1:2,R=h-j+1,U=Array.from({length:d},()=>[0,0]);
 U[0]=[1,0];U[d>>j]=ext?[0,1]:[1,0];if(!ext)U[d/2]=[1,0];
 for(let r=1;r<R;r++){
  const q=1<<r,B=defect(U,q*2);
  for(let v=0;v<d;v++)if(B[v].some(Boolean)){
   if(v%2||B[v].some(x=>x!==0&&x!==q))throw Error("residual rail");
   U[v/2][0]+=q*((B[v][0]/q)^(B[v][1]/q));
   U[v/2][1]+=B[v][1];
  }
 }
 if(defect(U,1<<R).flat().some(Boolean))throw Error("finite impostor");
}
function count(n){
 let hit=0;for(let m=0;m<1<<n;m++){
  let odd=0;for(let i=0;i<n;i+=2)if(m>>i&1)for(let j=1;j<n;j+=2)if(m>>j&1)odd^=1<<((i+j)%n);
  hit+=odd===0;
 }return hit;
}
const cases=[[2,[2]],[4,[2]],[6,[2,4]],[8,[2]],[10,[2,16]],[12,[2,4]],[16,[2]],[18,[2,4,64]]];
for(const [n,Q] of cases){let d=n;while(d%2===0)d/=2;const m=n/d/2,P=Q.reduce((s,q)=>s*(q**m+m*(q-1)*q**(m-1)),1);
 if(count(n)!==P)throw Error(n);
}
console.log({tested:cases.map(x=>x[0]),width36:8*40*12160});
```
