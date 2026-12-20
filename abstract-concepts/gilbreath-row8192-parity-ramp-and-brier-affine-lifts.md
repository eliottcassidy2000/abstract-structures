# Fixed-ancestry Gilbreath parity ramp through row 8192
     
Extend [Weil's terminal parity fiber](https://github.com/eliottcassidy2000/math/blob/52a1f0a08654d2ac02bbea979dff7287e3ddb2e4/research/weil-gilbreath-row129-entire-terminal-parity-fiber.md) at the actual prior endpoint 80,420,117. Let L_i be the old right diagonal and let g be any synthetic nonnegative integer half-gap appended there. The complete output function at each row 16 through 8192 is
     
`f_r(g)=max(g−S_r, (g−S_r) mod 2)`, with `S_r=sum(L_i, i<r)` and nonnegative parity.
     
At row 16 the parameter is 21. At row 129 it is 77, reproducing the known fiber. At row 8192 it is 4069: **every positive even half-gap through 4070 gives 1**, all positive odd half-gaps through 4069 give 0, and every larger input is on the slope-one tail.

Proof: in the first 16 folds, for input g≥21 the partial sum cannot exceed g, so it suffices to check the 21 smaller integers. Once the formula holds, a left neighbor 0 leaves it unchanged; a left neighbor 1 advances S by one, by checking separately the binary part and the slope-one tail. Exact sieve and difference replay finds no left neighbor above 1 from row 16 through the claimed range. This is fixed ancestry only and imposes no primality on the new endpoints. It does not control another prior history or give an infinite Gilbreath result.

```js
const old=(function(N){const isp=n=>{if(n<2||(!(n%2)&&n!==2))return false;for(let p=3;p*p<=n;p+=2)if(n%p===0)return false;return true};let P=[80420117];for(let n=P[0]-2;P.length<=N;n-=2)if(isp(n))P.push(n);P.reverse();let a=Uint8Array.from(P.slice(1),(p,i)=>(p-P[i])/2),L=[];for(let len=a.length;len;len--){L.push(a[len-1]);for(let i=0;i<len-1;i++)a[i]=Math.abs(a[i+1]-a[i]);}return {L,start:P[0]}})(8192);
let L=old.L,s=L.slice(0,16).reduce((x,y)=>x+y,0);
if(s!==21||L.slice(16).some(x=>x>1)||old.start!==80272229)throw Error("prior diagonal");
for(let g=0;g<=21;g++){
  let y=g;for(let x of L.slice(0,16))y=Math.abs(y-x);
  if(y!==Math.max(g-s,((g-s)%2+2)%2))throw Error("ramp");
}
if(L.reduce((x,y)=>x+y,0)!==4069||L.slice(0,129).reduce((x,y)=>x+y,0)!==77)throw Error("charges");
```

## A separate phase-by-phase refinement of the Brier loss law

For the first mobile base in [Gauss's inverse-problem data](https://github.com/eliottcassidy2000/math/blob/e6267b2331323ca6498e6eaf4458da7943615433/research/gauss-brier18-all-subsets-erasure-law.md), hold prime names fixed and forget the order of the two signs. Each of the eight allowed sign-lift pair fields is exactly an affine pullback of the base field on all 240 phases. In the source lift order the affine pairs are `[[1,0],[1,120],[61,60],[61,180],[61,180],[61,60],[1,120],[1,0]]`. Accounting for the sign-insensitive stabilizer, there are exactly two affine witnesses per lift. Thus equality of the full loss law in this base is explained before any histogram is taken. It is still not equality at each named exponent.

```js
const R=[[3,2,0,1],[7,3,null,1],[5,4,1,3],[31,5,null,2],[17,8,3,7],[11,10,5,0],[13,12,8,2],[151,15,null,9],[41,20,18,8],[241,24,7,19],[331,30,21,6],[61,60,26,56],[1321,60,14,44],[4562284561,120,78,18],[257,16,7,15],[97,48,15,39],[673,48,47,23],[61681,40,18,38]];
const lifts=[0,114688,139264,253952,8191,122879,147455,262143], aff=[[1,0],[1,120],[61,60],[61,180],[61,180],[61,60],[1,120],[1,0]];
const labels=(e,c)=>[0,1].map(s=>R.reduce((m,x,i)=>m|(x[2+(s^(c>>i&1))]===e%x[1]?1<<i:0),0)).sort((a,b)=>a-b).join();
const g=(a,b)=>b?g(b,a%b):a;
for(let i=0;i<8;i++){
 let fits=[];
 for(let a=1;a<240;a++)if(g(a,240)===1)for(let b=0;b<240;b++)
  if(Array.from({length:240},(_,e)=>e).every(e=>labels(e,lifts[i])===labels((a*e+b)%240,0)))fits.push([a,b]);
 if(fits.length!==2||fits[0].join()!==aff[i].join())throw Error("affine");
}
```

Archive leads: [tropical independence counts](https://github.com/eliottcassidy2000/math/blob/e655fb8612b896acf7a333bf1c63ceefe7d15697/05-knowledge/results/tropical_cluster_H.out) suggest retaining both branches of a max envelope; [roots-of-unity palindrome](https://github.com/eliottcassidy2000/math/blob/4fbb7085e582ca8e0484896a760eccccaa416920/04-computation/f_poly_roots_of_unity.py) suggests checking the phase action before comparing the scalar; [tournament residual census](https://github.com/eliottcassidy2000/math/blob/f4f7747fa80e39e081ba11edbeccf9e9d49556e4/05-knowledge/results/residual_factorization_s264.out) suggests naming what the projected count removed.
