# The 182-halving square-mark word survives every modulus, with two ideal targets

The [146-halving exclusion](https://github.com/eliottcassidy2000/math/blob/bf97969931c7abd0dc69551aebf06e3e9e23827e/research/riemann-collatz-146-four-wrong-norm-signs.md) leaves exponent 182 as the next candidate on the existing sieve. Using the [exact pinned norm reconstruction](https://github.com/eliottcassidy2000/math/blob/041002b7592c75a82eed51fac0e345edf0238c43/research/littlewood-collatz-146-four-ideal-targets-shared-ternary-clock.md), for the word (2,1,2,3,182) write C=2^182, D=(C+3)/7, N=(47C+253)/63. Its two cycle-root marks give the positive norm test
```
X²−D Y²=N,    2^94 | X,    9 | Y,    Y²≡1 (mod 7).
```
The dyadic exponent is c/2+3 as before. This note does not find an integral solution or exclude one.

## Exact local feasibility and smaller ideal bank

N=5003·P with P=914083809025020243001403098154625086917128944761769 prime. Explicit roots of D mod these two primes are 4299 and 320991526179035734420178009780655385908717670005027 respectively. The certificates below establish primality and directly check the roots. Since gcd(N,D)=1, there are just **two** possible norm-N ideal targets up to conjugation, represented by (N,√D−r), where
```
3557021092442532801252879632929426868580457441738048206
3716985759021911343778125175106486258790955007071357781
```
Indeed one chooses a prime above each simple split divisor of N; conjugation negates both signs. This part does not require fully factoring D or assuming the integer-basis order is maximal: over primes dividing N, both are unramified and the sqrt(D) suborder is maximal locally since its discriminant is 4D.

The norm and all pins are simultaneously soluble modulo every finite modulus:

* At 2, set X=0. Since D=5 and N=3 mod 8, −N/D is a 2-adic square (a unit congruent to 1 mod 8). This retains the full 2^94 pin.
* At 3, set Y=0; N≡1 mod 3, so a nonzero square root lifts. At 7, set Y=1; N+D≡1 mod 7 and a nonzero square root again lifts.
* At an odd prime dividing N, take X=r and Y=1 mod that prime. The exact root r is nonzero and Hensel lifts X with fixed Y.
* At any other odd prime dividing D, N is a nonzero square mod p, since 63N=329D+112 and p is not 3 or 7. Use the square residue (4/3)² and Y=0. For primes dividing neither DN nor 2, a split form is equivalent to the product of two coordinates, and a nonsplit form to the surjective finite-field norm; either gives a smooth point modulo p. These local choices combine by CRT at each finite precision.

There is already a global sign restriction: 163 divides D exactly once and 163≡3 mod 4. Thus 163 ramifies in Q(√D), and the norm of a unit reduces to a square in its residue field. No norm-minus-one unit exists. As at exponent 146, changing the generator of a principal target cannot change its norm sign. Unlike 146, the signs of the two principal targets (or their nonprincipality) have **not** been determined. This pinpoints the next test beyond local congruences.

## Standalone exact checks

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function mp(a,b,m){let c=1n;for(a%=m;b;b>>=1n,a=a*a%m)if(b&1n)c=c*a%m;return c}

const table={
  "18257": [
    "5",
    [
      "2",
      "2",
      "2",
      "2",
      "7",
      "163"
    ]
  ],
  "29287": [
    "5",
    [
      "2",
      "3",
      "3",
      "1627"
    ]
  ],
  "175723": [
    "2",
    [
      "2",
      "3",
      "29287"
    ]
  ],
  "702893": [
    "2",
    [
      "2",
      "2",
      "175723"
    ]
  ],
  "1401629": [
    "2",
    [
      "2",
      "2",
      "29",
      "43",
      "281"
    ]
  ],
  "1405787": [
    "2",
    [
      "2",
      "702893"
    ]
  ],
  "2803259": [
    "2",
    [
      "2",
      "1401629"
    ]
  ],
  "60821927": [
    "5",
    [
      "2",
      "11",
      "19",
      "227",
      "641"
    ]
  ],
  "551562553": [
    "5",
    [
      "2",
      "2",
      "2",
      "3",
      "3",
      "17",
      "19",
      "37",
      "641"
    ]
  ],
  "2206250213": [
    "2",
    [
      "2",
      "2",
      "551562553"
    ]
  ],
  "914083809025020243001403098154625086917128944761769": [
    "3",
    [
      "2",
      "2",
      "2",
      "7",
      "43",
      "137",
      "2770824165873548763857103748316515165134251233"
    ]
  ],
  "2770824165873548763857103748316515165134251233": [
    "5",
    [
      "2",
      "2",
      "2",
      "2",
      "2",
      "3",
      "7",
      "59",
      "383",
      "2206250213",
      "82705452740882090501817518371"
    ]
  ],
  "82705452740882090501817518371": [
    "7",
    [
      "2",
      "3",
      "3",
      "3",
      "5",
      "7",
      "18257",
      "2803259",
      "855026742915491"
    ]
  ],
  "855026742915491": [
    "2",
    [
      "2",
      "5",
      "1405787",
      "60821927"
    ]
  ]
};
const seen=new Set();
function prime(n){
 if(seen.has(n))return;
 if(n<10000n){if(n<2n)throw Error("small");for(let d=2n;d*d<=n;d++)if(n%d===0n)throw Error("trial");seen.add(n);return;}
 const [a,list]=table[String(n)], A=BigInt(a), fs=list.map(BigInt);
 if(fs.reduce((m,p)=>m*p,1n)!==n-1n||mp(A,n-1n,n)!==1n)throw Error("factor");
 for(const p of new Set(fs)){prime(p);if(gcd(n+mp(A,(n-1n)/p,n)-1n,n)!==1n)throw Error("Lucas")}
 seen.add(n);
}
const C=1n<<182n,D=(C+3n)/7n,N=(47n*C+253n)/63n,
 P=914083809025020243001403098154625086917128944761769n;
prime(P);prime(5003n);prime(163n);
if(N!==5003n*P||gcd(N,D)!==1n||D%163n||!(D%(163n**2n)))throw Error("norm checks");
const a=4299n,b=320991526179035734420178009780655385908717670005027n;
if((a*a-D)%5003n||(b*b-D)%P)throw Error("root");
for(const [r,x] of [[3557021092442532801252879632929426868580457441738048206n,a],
 [3716985759021911343778125175106486258790955007071357781n,5003n-a]])
 if(r%P!==b||r%5003n!==x)throw Error("CRT");
if((D%8n)!==5n||(N%8n)!==3n||(N%3n)!==1n||(N+D)%7n!==1n)throw Error("pins");
```
