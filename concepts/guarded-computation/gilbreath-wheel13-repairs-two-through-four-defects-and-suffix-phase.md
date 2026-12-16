# The first wheel-13 word: sharp repair budgets and local amplitude classes

The [wheel-13 exclusion and one-defect caps](https://github.com/eliottcassidy2000/math/blob/e523597a3cc064e3f06a0b0ee6c6b2a8b7d6ec5a/research/gilbreath-wheel-13-first-exclusion-and-exact-repair.md) and the [wheel-11 amplitude census](https://github.com/eliottcassidy2000/math/blob/2ae52cc2438247e009e95e95930c1c0a1195e692/research/gilbreath-wheel11-one-hinge-complete-amplitude-classes.md) leave two different questions: can a repair occur at any marked position if the cap is dropped, and how much does a larger repair budget lower the sharp cap? Both have exact finite answers for this 35-vertex word.

Let W = `11221212121212212212112211212121121`. Let r=1 or 2 be the common nonzero residue of the absolute consecutive half-gap differences. These are the least possible largest half-gaps, with the number of minimizing gap tapes in parentheses. Columns have exactly the stated number of defects, defined as comparisons exceeding r. In this table the cap values are unchanged if the budgets mean *at most* instead of exactly.

| Word, r | 1 defect (prior) | 2 defects | 3 defects | 4 defects |
|---|---:|---:|---:|---:|
| W, 1 | 14 | 14 (19) | 14 (68) | 11 (1) |
| W, 2 | 106 | 28 (1) | 22 (4) | 17 (3) |
| reverse W, 1 | 158 | 22 (1) | 14 (2) | 11 (1) |
| reverse W, 2 | 28 | 28 (66) | 25 (3) | 19 (2) |

The two singleton tapes at cap 11 are distinct; they are not reversals of one another. The bound preserves actual positive half-gaps, not just the size of a phase fiber. Positions, primes, and the orientation of the residue word are named.

## Losing the cap, keeping the defect address

Number the defect positions j=0,...,32. Replacing the signed difference by an extra 3s_j t (t>0) adds exactly `6 s_j t max(0,i-j-1)` to the prime offset at vertex i. This is a split into a fixed prefix and an affine suffix. At a wheel prime p, inspect all t and g modulo p. The allowed t residues are those where some g leaves a missing starting phase. For this calculation p>=19 is automatic by the [affine phase bound](https://github.com/eliottcassidy2000/abstract-structures/blob/aedd6699756f00a087bf87a7cd9bf4bd1f8fc1db/concepts/guarded-computation/gilbreath-wheel-redei-affine-phase-budget.md), *because g is still free modulo p*. The finite-cap calculation, where g is fixed as an integer for each candidate, must test every prime up to 35.

For W and r=1, at every address the allowed classes at 13 are exactly the twelve nonzero classes, while every class at 17 works. Prime 11 excludes a singleton at just five addresses: (j, forbidden t)=(8,6),(14,7),(19,6),(22,7),(26,3). The exact CRT amplitude period divides 5005=5·7·11·13. Among the 5005 classes each address retains between 132 and 3168, and some positive t<=35 works at every address. Scaling r=1 to r=2 scales the local t classes by 2; reflected addresses have the same local class counts. CRT also supplies compatible g and starting point phases and allows g to be increased to make all half-gaps positive, with no prescribed cap. This is why the uncapped address result does not predict the capped table.

## Exhaustive replay

In the capped search the mod-3 word fixes every comparison's sign and the starting gap mod 3. A move is either r or r+3t, with positive half-gaps at every step. For every odd prime p>3, a tape fails iff its offsets cover all residues; once covered, extensions cannot undo it. Oddness and the prescribed mod-3 word then glue to the missing phases by CRT. For each exact k, recheck at the displayed cap and one below; monotonicity in the cap proves minimality. This certifies admissible offsets only, not occurrence on consecutive primes or Gilbreath's conjecture.

```js
function repair(w,r,H,K,ps=[5,7,11,13,17,19,23,29,31]){
 const s=Array.from({length:w.length-2},(_,j)=>((+w[j]+ +w[j+1]+ +w[j+2])%3===2?1:-1)*(r===1?1:-1));
 const full=ps.map(p=>2**p-1), z=new Uint32Array(ps.length), save=s.map(()=>new Uint32Array(ps.length));
 const a=[],count=Array(K+1).fill(0),witness=[];
 function go(j,g,x,k){
  if(j===s.length){count[k]++;witness[k]??=a.slice(0,j+1);return;}
  save[j].set(z);
  for(let d=r;d<H;d+=3){const f=d!==r;if(k+f>K)break;const h=g+s[j]*d;if(h<1||h>H)continue;const y=x+2*h;let ok=true;
   for(let i=0;i<ps.length;i++)if((z[i]=save[j][i]|1<<(y%ps[i]))===full[i]){ok=false;break;}
   if(ok){a[j+1]=h;go(j+1,h,y,k+f);}
  }
  z.set(save[j]);
 }
 for(let g=1;g<=H;g++)if((2*g-(+w[1]- +w[0]))%3===0){
  z.set(ps.map(p=>1|1<<(2*g%p)));a[0]=g;go(0,g,2*g,0);
 }
 return {count,witness};
}
function hinge(w,r){const c=[0,0];const S=[];for(let i=0;i<w.length-2;i++){S.push(((+w[i]+ +w[i+1]+ +w[i+2])%3===2?1:-1)*(r===1?1:-1));c.push(2*c.at(-1)-c.at(-2)+2*r*S[i]);}
const ps=[5,7,11,13,17];const out=[];
for(let j=0;j<S.length;j++){const q=ps.map(p=>Array.from({length:p},(_,t)=>t).filter(t=>{
for(let g=0;g<p;g++){let b=0;for(let i=0;i<c.length;i++){const y=c[i]+2*i*g+6*S[j]*t*Math.max(0,i-j-1);b|=1<<((y%p+p)%p);}if(b!==2**p-1)return true;}return false;}));
let t=1;while(!q.every((a,i)=>a.includes(t%ps[i]))&&t<85086)t++;out.push([j,t,q.map(a=>a.length),q]);}
return out;}
const W='11221212121212212212112211212121121';
const R=[...W].reverse().join('');
for(const [w,r,targets] of [[W,1,[[14,19],[14,68],[11,1]]],
 [W,2,[[28,1],[22,4],[17,3]]],[R,1,[[22,1],[14,2],[11,1]]],
 [R,2,[[28,66],[25,3],[19,2]]]]) {
 for(const [j,[h,n]] of targets.entries()){
  const k=j+2;
  if(repair(w,r,h-1,k).count[k] || repair(w,r,h,k).count[k]!==n)
    throw Error([w,r,h,k]);
 }
}
const b=hinge(W,1);
const tally=b.map(v=>v[2].slice(0,4).reduce((a,b)=>a*b,1));
if(Math.min(...tally)!==132 || Math.max(...tally)!==3168 ||
 Math.max(...b.map(v=>v[1]))!==35 ||
 !b.every(v=>v[3][3].length===12 && !v[3][3].includes(0) && v[3][4].length===17))
 throw Error('hinge census');
```

## Three archive bridges

- [Lonely-runner K-ladder floor](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/01-canon/theorems/THM-1295-K-ladder-floor-seals-unified-residual.md): its literal zero-residue obstruction suggests keeping the exact missing phase or largest gap between forbidden residues, rather than a coarse occupancy score. Here one extra residue can destroy the last allowable start even with every signed comparison still locally legal.
- [Moore and elliptic dyadic half rails](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/05-knowledge/results/absolute_dyadic_completion_moore_half_rails_20261209.md): an endpoint observer loses a marked conductor bit. Analogously the reversal orbit count loses the orientation needed to lift the positive-gap profile. The capped table explicitly falsifies an orientation-free cap on the orbit.
- [Interval versus Paley tournament spectra](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/04-computation/anti_ramanujan_proof.py): the exploratory script distinguishes spectral magnitude from phase or the sign of a Hamilton-path deviation. For the wheel a similarly safe comparison keeps the entire per-gap starting-phase distribution, rather than treating the number of surviving gaps as a proxy for the number of joint starts. This is an observer analogy, not an imported Hamilton-path theorem.
