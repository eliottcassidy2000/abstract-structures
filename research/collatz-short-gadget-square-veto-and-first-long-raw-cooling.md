# All three short no-111 gadgets lose the square mark; the next raw cooling square is at 14

## Square source: the same class, not merely the same local block

In the [three-gadget depth-64 bank](https://github.com/eliottcassidy2000/abstract-structures/blob/41fe53690dd9acef9e4567fa70ace949f9be4d43/research/collatz-no111-two-extra-whole-cylinder-join-gadgets.md), every certified occurrence of 100, 10000, or 1001100 has fresh rival **3 mod 4 throughout the dyadic cylinder**. In particular none of the 29,411 ordinary certified cylinders retains a square rival by any of those named occurrences. For 1001100 this is immediate from its local rival cylinder 11 mod 16. The first two can give squares as local equalities (both have rival 3² at z=37 or z=149), but those local equalities do not certify a pre-drop join in the bank. For the existing census, keep the affine marked prefix z=(3^a x+C)/2^j and rival v=(z−o)/d. If x=X+2^64s, v changes by 3^a·2^(64−j)/d per lift; the replay checks that this is divisible by 4 and that v(X)≡3. The height test is the original one against X, not against z.

A one-hop odd square rival cannot reach an odd terminal cooling landing at all: for an odd square v, (3v+1)/2≡2 mod4. The other named short gadget has no square rival even locally. Thus these gadgets do not solve the separate terminal-odd question with n+1 square. An extended inverse-word search is genuinely needed. The [length-10 new ternary example](https://github.com/eliottcassidy2000/math/blob/2161eb3628c1f35287fdb4dbe70795bc8f0cc5f1/research/collatz-no-111-first-new-later-ternary-phase-length-ten.md) with rival (512n−537)/729 is 7 mod 8 wherever defined, so that new phase is not a square certificate *via that word*.

## Raw square: a parity obstruction across all run lengths

After m≥4 initial odd shortcuts from n=2^m u−1, the second cooling landing, when defined, is y=(3^m u−1)/4. Put E=2^(m+2)+3^m. A raw square n+y=q² requires E u=4q²+5. When m is odd, E≡3 mod4 and E≡3·2^m mod5, so quadratic reciprocity gives the Jacobi symbol (−5/E)=−1: (E/5)=1, whereas (−1/E)=−1. All odd lengths are impossible, independently of a rival. For even m, 25|E exactly when m≡2 mod10 (the class of 3/2 modulo 25 has order ten, and its square is −4). That again forbids q, since −5 has no square root mod25. The remaining checks below 14 are 197|E at m=6, 37|E at m=8 and 73|E at m=10, with −5 nonsquare in each field. Thus the next possible raw-square length beyond m=4 is exactly 14, not 5 or 6.

For m=14, E=4,848,505=5·101·9601. The roots q modulo E are 21490, 741565, 4106940, 4827015. The least positive root gives u=381, n=6,242,303, y=455,577,797 and n+y=21490². This is the **first** raw-square mark for all positive roots: before time 13 the sums are 2 mod4, at time 13 the sum is 3 mod5, at time 14 it is 3 or 7 mod8, and after the first halving it is 2 mod5. For the mod-5 claims, q must be divisible by 5 and the equation divided by 5 gives u≡1 mod5. Every root progression supplies infinitely many seeds. The [mixed second-cooling inverse word](https://github.com/eliottcassidy2000/math/blob/92c53e8f33a6647cce10ebfebfa6343151666d2f/research/collatz-second-cooling-exact-fresh-inverse-length.md) produces the smaller fresh rival 3(n+1)/4−1 = 4,681,727 in the displayed example. In general it uses O, E, then m−2 odd inverses, with the first inverse differing from the original even edge. The rival is not square. “Raw-square chord,” “square rival,” and “first drop” remain separate tests; this is not general Collatz descent.

## Replay of the whole-class mod-4 veto
```js
const N=64,R=12,Q=[1n],P=[1n];
for(let i=1;i<=N;i++){Q.push(2n*Q.at(-1));P.push(3n*P.at(-1))}
const gadgets=[[3,4,4n,1n],[5,16,16n,5n],[7,76,8n,5n]].map(([l,w,d,o])=>{
 let k=0,C=0n;
 for(let j=0;j<l;j++)if(w>>(l-1-j)&1){k++;C=3n*C+Q[j]}
 return [l,w,d,o,k,C];
});

let A=[[0n,0n,0,0,0,0,[]]];
for(let n=1;n<=N;n++){
 const B=[];
 for(const [x,c,k,r,h,g,L] of A)for(let a=0;a<2;a++){
  if((a&&r===2)||P[k+a]<=Q[n])continue;
  const y=(P[k]*x+c)/Q[n-1],X=x+Q[n-1]*((y&1n)^BigInt(a));
  const C=a?3n*c+Q[n-1]:c,K=k+a,w=(h*2+a)&127;
  let G=g,V=L;
  for(let b=0;b<gadgets.length;b++){
   const [l,W,d,o,s,c0]=gadgets[b];if(n<l||(w&((1<<l)-1))!==W)continue;
   const j=n-l,m=K-s,u=(C-Q[j]*c0)/P[s],D=P[m]-d*Q[j];
   const z=(P[m]*X+u)/Q[j];
   if(D<=0n&&z>o&&D*X+u-o*Q[j]<0n){
    G|=1<<b;V=[...V,[b,j,m,u,d,o]];
   }
  }
  B.push([X,C,K,a?r+1:0,w,G,V]);
 }
 A=B;
}
const m=Array(8).fill(0);
for(const [X,,,,,G,L] of A){
 m[G]++;
 for(const [b,j,a,C,d,o] of L){
  const step=P[a]*Q[N-j]/d;
  const v=((P[a]*X+C)/Q[j]-o)/d;
  if(step%4n!==0n||v%4n!==3n)throw Error("square veto");
 }
}
if(m.join()!=="44719,28713,3,0,60,635,0,0")throw Error("coverage mask");
```

Archive pulls: the [marked repunit quartet](https://github.com/eliottcassidy2000/math/blob/5bb534e6cb16c0c35401414a1089bf18765aee76/05-knowledge/results/prime_quartet_27_41_marked_1009_repunit_20261208.md) separates a residue address from its admissible exponent class; the [quartic tournament code layers](https://github.com/eliottcassidy2000/math/commit/865bf61b3054fef470ebaa1e17116de9aef58170) separate distance classes that look alike under a coarser observation; the [negative-shadow odd budget](https://github.com/eliottcassidy2000/math/blob/f5d54e9568204aa2fac704031d16ca93f485d79a/research/collatz-first-spill-exact-odd-budget-negative-tree-optimization.md) shows why the same-address height inequality cannot be replaced by a local congruence. The atlas's same-address descent card already separates slope and carry; adding a square mark after the height test is the new obstruction here.
