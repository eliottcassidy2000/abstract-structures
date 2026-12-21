# Prescribing extra primary depth at a tie

Use the independent-band determinant and primary laws from [Lagrange](https://github.com/eliottcassidy2000/abstract-structures/blob/60bf534eee575bd03c659bb80630e0fa47cc8e1d/concepts/marked-path-jet-comparison/gilbreath-crown-independently-weighted-color-bands.md) and the [determinantal-ideal derivation](https://github.com/eliottcassidy2000/abstract-structures/blob/ab6fba3691748f35b50f4f668c3d4a0c02f63d6b/concepts/marked-path-jet-comparison/gilbreath-crown-unequal-first-band-valuation-law.md).

Let p be odd, p∤K, and suppose −1 is a Kth power in F_p (in particular, any odd K works). Fix any depth ν≥1. Change two color weights by setting z_1=1−w_1=p^ν, z_2=1−w_2=p^ν u, the other weights zero. Keep u a p-adic unit. The two nominal exponents are both e=νK. For every h≥0, one can choose integer u so that the **only nonunit p-primary factor is p^(e+h)**. The nominal scales do not move. Indeed, one can prescribe the normalized signed determinant Δ/p^e to any residue congruent to zero mod p, modulo any requested power.

Proof: write H(u)=Δ/p^e as an integer polynomial using the determinant formula. Modulo p, the terms with both Z_1 and Z_2 vanish; the two remaining terms give
```
H(u) ≡ −(−1)^K(1+u^K) (mod p).
```
At any choice u_0 with u_0^K=−1, the derivative ≡−(−1)^K K u_0^(K−1) is a unit. Each further base-p digit of u then bijectively chooses the next digit of H(u), by Taylor expansion. Choose H(u) with valuation exactly h, using a nonroot mod p for h=0 (u=1 works). The local block has at most one nonunit with two bad colors, so determinant valuation alone proves the assertion. This tunes a finite tensor, not a prime-adjacency mechanism.

Example: p=5, K=3, m=3, ν=1. Fix w_1=−4 and w_3=0; the table gives exact exponent 3+h.
```
h | u | w_2
1 | 4 | -19
2 | 49 | -244
3 | 24 | -119
4 | 899 | -4494
```

Replay (for the first ten positive excess depths):
```js
const out=[];
const p=5n,K=3n;
function H(u){const w1=1n-p,w2=1n-p*u,Z1=p**K,Z2=(p*u)**K;
const D=9n;return (D*Z1*Z2+((K*w1+w1*w1)*Z1-w1*w1*(-w1)**K)*Z2+((K*w2+w2*w2)*Z2-w2*w2*(-w2)**K)*Z1)/p**K;}
let u=4n,P=5n;
for(let h=1;h<=10;h++){const a=[0n,1n,2n,3n,4n].map(d=>u+d*P),good=a.filter(t=>H(t)%(P*p)===0n);if(good.length!==1)throw Error("not simple");
const witness=a.find(t=>H(t)%(P*p)!==0n);if(H(witness)%P!==0n)throw Error("bad valuation");
out.push([h,String(witness),String(1n-p*witness),String(H(witness))]);u=good[0];P*=p;}
console.log(out);
```
