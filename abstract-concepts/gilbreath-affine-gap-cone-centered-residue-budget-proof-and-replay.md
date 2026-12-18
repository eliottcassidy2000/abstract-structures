# Gilbreath: an affine gap cone gives a centered-residue reset budget

The [Shiu parity pulse](https://github.com/eliottcassidy2000/abstract-structures/blob/7303973068683c6d14e808c3f83037a337348a93/abstract-concepts/gilbreath-shiu-prefix-mass-forces-named-right-reset.md) pays one unit per odd driver. A single marked half-gap against an affine background can pay more, including when its parity contribution after row zero is zero.

In the old reversed half-gap row write (g,a_1,...,a_R), set a=a_1, and define q_j=gcd(|a_1-a|,...,|a_j-a|), with zero meaning exact equality. Put rho_j=dist(g-a,q_j Z), including rho_j=|g-a| for q_j=0. If b_j is the jth absolute-difference value on the right boundary (b_0=g), then

    b_j ≡ ±(g-a) mod q_j, so b_j ≥ rho_j       (1 ≤ j ≤ R).

Indeed, work at fixed j modulo q_j. In the first differenced row, only the extreme cell can be nonzero, and its class is ±(g-a). In each subsequent row the extreme cell again sees one zero neighbor; the rest of the cone stays zero. No choice of signs needs to be tracked. This applies separately to the decreasing sequence of moduli, so the useful lower bound is g+sum(rho_j), not merely g+R*rho_R. For a fixed modulus the centered-residue lower bound is sharp as a statement about the residue data: choose all a_i equal and the initial gap difference to be a nearest representative. A constant translation of all the half-gaps can make them strictly positive without altering the later drivers.

An incoming half-gap x strictly below this sum must hit a strict reflection by row R, since without a reflection the final height would be negative. Modulus 2 with even a gives the original single-pulse estimate at the flip; the affine version also works with odd a and odd moduli. For an arithmetic limitation, if an odd prime ell divides q_j and j≥ell−1, the j+1 old prime labels before the marked gap would traverse all classes modulo ell unless ell divides a (provided all labels exceed ell). This rules out long nonzero-background branches on small factors of q_j. It is not a next-gap theorem.

Through 3,000,000, for x≥g (so row zero does not already reflect), scanning at most 64 rows finds 59,675 actual appends with a certified reflection. In 52,338, the exact top driver plus the parity of every subsequent driver through the same row would not suffice. Example 313→317: g=1, prior half-gaps are 7 and 2, and x=2. The first three true drivers are 1,1,4, while the cone lower bound is 1+1+1, using an exact first difference then the centered representative mod 5. Parity after row zero only pays 1+0. The longest true first reflection in the certified set is at row 12 for 4297→4327. The replay's stronger input is local gap congruence, not merely parity, so this is not a replacement for a one-bit reset protocol. No leading prime-2 apex conclusion follows.

## Archive cross-tests

- [Continued-fraction covering minima](https://github.com/eliottcassidy2000/math/blob/663eb4b8a3546949272e0067e1dfaaf0aabce2ec/04-computation/covering_min_continued_fraction_macmini_20260704.py): the circular distance to the closest lattice point is the actual witness, not the unsigned choice of a residue representative; use the same centered read here.
- [Guarded aliquot cycles](https://github.com/eliottcassidy2000/math/blob/663eb4b8a3546949272e0067e1dfaaf0aabce2ec/04-computation/experiments/aliquot_guarded_cycles_20261014e.py): the archive separates exact closure of a template from verification of its prime labels. Here the cone bound is exact on its residue model, even when the residue constraints leave no prime realization.
- [Chan–Pak Apollonian control design](https://github.com/eliottcassidy2000/math/blob/663eb4b8a3546949272e0067e1dfaaf0aabce2ec/05-knowledge/results/chanpak_waves_20261113/scripts/wave23_prereg.md): its matched residue strata suggest a falsifiable control here: hold the first-driver size and parity word fixed, then compare the affine certificate at different odd moduli. The same-prefix exact-parity comparison below already measures the loss without fitting a model. The archival file is a preregistration, not proof of a predicted effect.

## Replay (JavaScript)

```js
const N=3_000_000,S=new Uint8Array(N+1),P=[];for(let p=2;p<=N;p++)if(!S[p]){if(p>2)P.push(p);if(p*p<=N)for(let j=p*p;j<=N;j+=p)S[j]=1;}
const H=P.slice(1).map((p,i)=>(p-P[i])/2);
function gcd(a,b){while(b)[a,b]=[b,a%b];return a;}
let count=0,newCount=0,max=0,example=null,maxExample=null,only=0,rail=null, improved=0, ex2=null;
for(let i=1;i+1<H.length;i++){
 const a=H[i-1],g=H[i],x=H[i+1];if(g>x)continue;
 let q=0,sum=g,r=0,first=null;
 for(let k=1;k<=i&&k<=64;k++){
  q=gcd(q,Math.abs(H[i-k]-a));let d=Math.abs(g-a);if(q){d%=q;d=Math.min(d,q-d);}
  if(!d)break;sum+=d;if(sum>x){r=k;first=[P[i+1],P[i+2],g,x,k,q,d];break;}
 }
 if(!r)continue;count++;
 let last=i;while(last>=0&&!(H[last]&1))last--;let pp=last-1;while(pp>=0&&!(H[pp]&1))pp--;const L=last-pp-1,t=i-last;
 let old=false;
 if(last>=0&&L>=4&&t<=L&&L+t<=i){let b=0;for(let j=0;j<=L+t;j++)if((j&t)===t&&++b>x){old=true;break;}}
 const U=Array.from({length:r+1},(_,k)=>H[i-k]);let V=U.slice(), mass=g;for(let j=1;j<=r;j++){for(let k=0;k<=r-j;k++)V[k]=Math.abs(V[k+1]-V[k]);mass+=V[0]&1;}if(mass<=x){improved++;if(!ex2&&r>=2&&first[5]>2)ex2=first;}let z=x,h=-1;
 for(let j=0;j<=r;j++){if(U[0]>z){h=j;break;}z-=U[0];for(let k=0;k<r-j;k++)U[k]=Math.abs(U[k+1]-U[k]);}
 if(h<0)throw Error(JSON.stringify(first));
 if(!old){newCount++;if(!example&&r>=2)example=[...first,h];}
 if(r>=2&&h>=2){only++;if(!rail)rail=[...first,h];}
 if(h>max){max=h;maxExample=[...first,h];}
}
console.log({count,newCount,max,example,maxExample,only,rail,improved,ex2});
```
