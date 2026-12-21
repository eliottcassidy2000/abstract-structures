# Dyadic rank and arbitrarily large minimal obstructions between two Gilbreath rows

On [the two-shore integer carrier](https://github.com/eliottcassidy2000/math/blob/db5fa3984890bd7da10eb123284102d7ffd04c8d/research/hardy-gilbreath-two-shores-exact-pascal-after-third-row.md), row d≥3 is literally c times the binary row D^d b, where D=1+shift. Fix a complete depth-(d+e) window on an early row of width L>e≥1, then prescribe values at arbitrary marked cells in that early row, possibly very far apart. Let P be any power of two with P≥e, and reduce the marked addresses modulo P to S ⊆ [0,P). The conditional rank of these marks is R(P,e,S) below. In the consistent case there are exactly 2^(e−R) early rows and 2^(d+e−R) raw two-shore tapes of length L+d.

## Signed rank recursion

Solve D^e z=given once, then subtract this particular solution from all the marks (all operations binary after dividing by c). The remaining sequence is exactly a linear combination of i ↦ binom(i,j) mod 2 for 0≤j<e: D lowers j by one, the binomial columns are triangular on the first e cells, and the order-e recurrence determines the rest. Thus identical residues must have identical corrected values.

Split S into lower and upper half-address sets A,B, stripping the top bit. Write h=P/2. If e≤h then the two copies are identical; require agreement on A∩B and recurse on A∪B. If e>h every overlap leaves one XOR of the two corrected values and puts that XOR on A∩B at degree e−h. An unpaired address leaves no constraint on the reduced higher coefficients. Indeed the first h Pascal columns give a free lower-half value at every address; after the higher coefficients are chosen, these low values absorb all remaining marks. The ranks are therefore
```
R(P,0,S)=0; R(P,P,S)=|S|.
e≤h: R(P,e,S)=R(h,e,A∪B).
e>h: R(P,e,S)=|A∪B|+R(h,e−h,A∩B).
```
At e=0 require all corrected values zero, and at e=P every assignment works. This is an exact compatibility test in terms of named dyadic addresses, not just an appeal to generic Gaussian elimination.

## Smallest incompatible collection

Assume new marks have distinct addresses mod P and e<P. Put s=P−e. The smallest dependent set has size P/2^floor(log2 s). When e>h, cancellation on the first h columns forces every active half-address to be used twice; the remaining dependence is exactly one on degree e−h and width h. This step doubles the size and preserves s. When 0<e≤h, two equal Pascal rows suffice and no singleton can vanish. When e=0, a singleton suffices. All shortest supports can be read from the same recursion: at the first folding case choose any two addresses equal modulo Q, where Q=2^ceil(log2 e); in that case there are Q*binom(P/Q,2) choices at the reduced width. Lift each choice by doubling at previous levels. At e=0 the reduced choices are the singletons.

In particular, for e=P−1 the only obstruction on the P distinct phases is the XOR of all P marks. For a zero later window take d=3, e=15, and early pins at 0,17,…,255 (all distinct mod 16). Demand just one c and fifteen zeros. The joint request is impossible, but *every proper subset* of the 16 early pins can coexist with the same entire depth-18 zero window. The construction works with every P=2^k and arbitrarily spaced distinct phases. Thus no bounded-order consistency test on early pins can certify arbitrary two-time specifications even with the later window known in full.

This is about consistency of literal magnitudes 0/c on the special carrier. It has no force on the leading wall of the actual primes; even the realizable bulk tapes need Dickson for arbitrary prime lifting.

## Exact replay

The following checks 1,050,666 mark sets against independent Lucas-matrix elimination and checks the shortest-support counts at 30 width/degree pairs.
```js
console.log((function(){
function rank(P,e,S){
 if(!e||!S.size)return 0;
 if(e===P)return S.size;
 const h=P/2,L=new Set(),R=new Set();for(const i of S)(i<h?L:R).add(i%h);
 const U=new Set([...L,...R]);if(e<=h)return rank(h,e,U);
 return U.size+rank(h,e-h,new Set([...L].filter(i=>R.has(i))));
}
function brute(e,S){
 const piv=new Map();for(const i of S){let v=0n;for(let j=0;j<e;j++)if((i&j)===j)v|=1n<<BigInt(j);
 while(v){const b=v&-v;if(!piv.has(b)){piv.set(b,v);break;}v^=piv.get(b);}}
 return piv.size;
}
function multiplicity(P,e){
 if(e===0)return P;
 if(e>P/2)return multiplicity(P/2,e-P/2);
 const Q=2**Math.ceil(Math.log2(e));
 return Q*(P/Q)*(P/Q-1)/2;
}
let tests=0, minTests=0;
for(const P of [2,4,8,16])for(let e=0;e<P;e++){
 let w=P+1,num=0;const M=2**Math.floor(Math.log2(P-e));
 for(let b=1;b<1<<P;b++){const S=new Set();for(let i=0;i<P;i++)if(b>>i&1)S.add(i);
  const r=rank(P,e,S);if(r!==brute(e,S))throw Error("rank");
  if(r<S.size){if(S.size<w){w=S.size;num=0;}if(S.size===w)num++;}
  tests++;
 }
 if(w!==P/M||num!==multiplicity(P,e))throw Error(JSON.stringify({P,e,w,num}));minTests++;
}
return [tests,minTests];})());
```
