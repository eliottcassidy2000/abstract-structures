# Full incoming last crossings still cannot regenerate a Gilbreath handoff

[Hardy's 21-receipt replay](https://github.com/eliottcassidy2000/math/blob/5a1dd82248641590d03cfe46eac4f2a4b3884c95/research/hardy-gilbreath-two-register-handoff-21-prime-receipts.md) compresses a guarded certificate check to the maximum and its last depth. [Lagrange's first-touching alternate lift](https://github.com/eliottcassidy2000/math/blob/566ff58dd3e6d1b019bb2748f0c2ed75edc82a3c/research/gilbreath-first-touching-receipt-exit-height-budget.md) maintains every old last crossing but is not a second prime window. [Riemann's actual-prime pair](https://github.com/eliottcassidy2000/math/blob/0bc58ff7fa31d05852815c3bbade2087f474af24/research/gilbreath-two-register-exit-not-autonomous-actual-primes.md) keeps the two-register summary. The following pair realizes the **full last-crossing** obstruction with actual consecutive primes, outside the 21 named receipts.

Use the unappended six half-gap words (18,3,27,3,3,4) and (18,3,3,27,3,4), starting at primes 118931 and 2461601. Append the actual next half-gap 5 to both. The old right edges are (4,1,1,23,1,14) and (4,1,23,23,1,14). For each integer threshold h≥0 they have identical last depths with height at least h: depth 5 for 0≤h≤14, depth 3 for 15≤h≤23, and absent thereafter. They agree on the ordered mod-8 half-gap word, the span (116 in prime units), the old apex 14, both two-gap collars, and their starting class 11 mod 30. Nevertheless after the common append the right edges are (5,1,0,1,22,21,7) and (5,1,0,23,0,1,13). Their new maxima **22 and 23** are at depths **4 and 3**. Retaining all last crossings and parity therefore cannot be a general autonomous transition. The width six is minimal with these exact collars and span: at width at most five, at most one raw gap remains unknown and the span determines it. This is not a minimality claim for a weaker collection of marks.

## The switch works at arbitrary input precision

Replace 27 by 3+q in the two words, with q≥24. The old edges are (4,1,1,q−1,1,14) and (4,1,q−1,q−1,1,14); they have identical last crossings. Appending 5 yields (5,1,0,1,q−2,q−3,|q−17|) and (5,1,0,q−1,0,1,13), with outgoing maxima q−2 and q−1 at depths 4 and 3. For any precision choose q a multiple of its modulus; the ordered raw gap words agree at that precision. As in [the generic predictive-state theorem](https://github.com/eliottcassidy2000/abstract-structures/blob/4e6d37d0352e6f3b5271907b8ba8c0cad80bdf1d/abstract-concepts/gilbreath-exit-apex-predictive-state-lower-bound.md), one common scale 210 makes every positive tape and the append wheel-admissible, with all equalities and inequalities preserved. The whole family is a wheel model, not a claim of infinitely many prime pairs.

## Exact consecutive-prime replay

```js
const pairs=[
 [118931,118967,118973,119027,119033,119039,119047,119057],
 [2461601,2461637,2461643,2461649,2461703,2461709,2461717,2461727]
];
function prime(p) {
 if(p<2)return false;
 for(let d=2;d*d<=p;d++)if(p%d===0)return false;
 return true;
}
function edge(a) {
 const b=[];
 while(a.length){b.push(a.at(-1));a=a.slice(1).map((x,i)=>Math.abs(x-a[i]));}
 return b;
}
for(const [k,p] of pairs.entries()){
 const primes=[];for(let j=p[0];j<=p.at(-1);j++)if(prime(j))primes.push(j);
 if(primes.join()!==p.join())throw Error("consecutiveness");
 const g=p.slice(1).map((x,i)=>(x-p[i])/2), e=edge(g.slice(0,-1)),f=edge(g);
 if(g.at(-1)!==5 || e.join()!==[[4,1,1,23,1,14],[4,1,23,23,1,14]][k].join() ||
    f.join()!==[[5,1,0,1,22,21,7],[5,1,0,23,0,1,13]][k].join())throw Error("edge");
}
```
