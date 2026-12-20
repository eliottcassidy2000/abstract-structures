# The exact parity floor for movable equal-width flips in a Gilbreath seed

This extends the [adjacent-pair floor](https://github.com/eliottcassidy2000/math/blob/143295947e5e30464c3d4115d1e32f63a3392251/research/hardy-gilbreath-row110-adjacent-pair-parity-floor.md), [its all-depth version](https://github.com/eliottcassidy2000/math/blob/eb4897e6b0af79bdd142c2094bd6311a2ada27e1/research/nemenyi-gilbreath-sharp-mixed-adjacent-pair-parity-alias.md), and the [fixed aligned dyadic result](https://github.com/eliottcassidy2000/math/blob/3770ed7dd75eef37b5508b4fb0dcb7ed1c6b0c81/research/euclid-gilbreath-aligned-dyadic-parity-block-fence.md). The blocks here can start anywhere and need not be dyadic. They have a common width b, do not overlap, and flip every site they contain. The observation is the parity of the entire depth-d row, not the integer row or the preceding boundary.

Let P be the least power of two at least d (d≥1), suppose P divides the raw length N, and take h=P−d. Any parity mask invisible at depth d is periodic with period P: on an observed collision the d-fold XOR difference vanishes, so the P-fold difference also vanishes, and Δ^P=I+S^P. Write its period as a binary polynomial F(z) of degree less than P. The precise kernel condition is (1+z)^h | F. To see this, cyclic shifting is multiplication by a unit times z in the quotient by z^P+1=(z+1)^P. The cyclic kernel has dimension d. Its periodic restriction is contained in the finite d-fold kernel and has the full dimension d, as that finite recurrence determines the tape from its first d bits.

**The period boundary does not cut a necessary block.** Every maximal run of ones in the full finite word has length divisible by b. If the period has both zeros and ones, its initial run of ones has length divisible by b. A run crossing the first period boundary has this prefix as its right part, so its left part also has length divisible by b. The same separation applies at all period boundaries (and if N=P there are no internal boundaries). The all-ones case is handled separately.

Set l=2^v₂(b), so B_b(z)=1+⋯+z^(b−1) has exact multiplicity l−1 at z=1. For a nonconstant period, each block contributes z^s B_b(z). This gives the following full minimum classification for 1≤b≤P, where support is counted per period.

- If l−1≥h, one block is enough (weight b); count P−b+1 including the constant case b=P.
- Otherwise if b≤P/2, one block fails, and two blocks suffice (weight 2b). Their starts must be separated by a positive multiple of the least power of two M≥h−l+1, and by at least b. The equality test follows from the exact multiplicity 2^v₂(t−s) of z^s+z^t. Such starts always fit: h<P/2 for P≥2, M divides P/2 in this case, and starts 0,P/2 fit.
- Otherwise (b>P/2 and l−1<h), a nonconstant period can fit only one block and hence cannot occur. The constant word is allowed exactly when b divides N; in this range only b=P can divide N, which belongs to the first case. If b>P, only the constant word can work and only when b divides N.

Multiply the weight by N/P to get the full mask size. Count admissible unordered starts for the multiplicity-two case. Blocks are unique at a given support: start at the first occupied site of each maximal run and cut by b. When 2b=P, the pair of starts 0,b would describe the constant word; for b=P/2 it is already valid by the two-block multiplicity test whenever the two-block case applies. Thus there is no double count.

## Depth 110, N=262,144

| width b | least changed sites | minimum masks |
|---:|---:|---:|
| 1 | 4096 | 192 |
| 2 | 8192 | 189 |
| 3 | 12288 | 186 |
| 4 | 16384 | 427 |
| 8 | 32768 | 399 |
| 16 | 65536 | 1225 |
| 24 | 98304 | 205 |
| 32 | 65536 | 97 |
| 63 | 258048 | 2 |
| 64 | 131072 | 65 |
| 65 | no alias | 0 |
| 96 | 196608 | 33 |
| 128 | 262144 | 1 |

Widths 65–127 have no alias except 96. Independent direct binomial-syndrome enumeration at all 128 widths agrees. One direct replay is to construct C_s=(binom(s,k) mod 2)_{0≤k<18}, use prefix XOR to obtain every interval syndrome, and compare every disjoint pair of intervals. The proof excludes higher-cardinality minima at each width in this instance.

There are three distinct notions: identical seed parity, identical integer seed, and exact named leading parity at every earlier row. The last fixes the full raw tape when combined with the seed because the leading Pascal system is triangular and the remaining bits follow the row recurrence. An inequality such as leading entry at most 1 on the half-gap tape is not that collection of named parity bits. For the different magnitude-only problem see the [query obstruction and endpoint witness](https://github.com/eliottcassidy2000/abstract-structures/blob/849784d24f3444009f58ed9873c613608fc3b17d/abstract-concepts/gilbreath-row110-online-query-obstructions.md).

## Integer transfer: an endpoint obstruction for wide blocks

On the actual prime tape flip each selected half-gap within its two-value bin {1,2}, {3,4}, …, so every selected site changes parity. On the first 4,096 gaps, all 97 width-32 minimum masks preserve the entire *integer* row 110; 95 also keep all earlier leading entries at most 1. Both width-63 masks preserve the integer seed but neither keeps that wall. None of these 99 variants preserves the reconstructed right endpoint, either at length 4,096 or at 262,144. This proves the endpoint alone rejects this entire tested family, not that other bin choices or wider support cannot lift. No full-prefix integer claim is made for variants rejected by the endpoint. Compare [Cauchy’s two surviving singleton-width integer echoes](https://github.com/eliottcassidy2000/math/blob/299a42e43e8d26c8a44054b39a757224ea62b0fe/research/cauchy-gilbreath-row110-missing-parity-rank-and-integer-echoes.md), which also fail the endpoint test.

```js
const N=262144,D=110,S=new Uint8Array(4000000),P=[];for(let i=2;i<S.length&&P.length<N+2;i++)if(!S[i]){P.push(i);for(let k=i*i;k<S.length;k+=i)S[k]=1;}
const G=Int16Array.from({length:N},(_,i)=>(P[i+2]-P[i+1])/2), A=[G];
for(let t=1;t<=D;t++){const q=A.at(-1),r=new Int16Array(q.length-1);for(let i=0;i<r.length;i++)r[i]=Math.abs(q[i+1]-q[i]);A.push(r);}

let ans={};function sweep(n,b){
const base0=G.slice(0,n);function fold(a){a=a.slice();let w=a[0];for(let t=0;t<D;t++){for(let i=0;i+1<a.length;i++)a[i]=Math.abs(a[i]-a[i+1]);a=a.subarray(0,a.length-1);w=Math.max(w,a[0]);}return [a,w];}
const base=n===N?A[D]:fold(base0)[0];let counts=[0,0,0,0,0],surv=[];const masks=[];
if(b===32)for(let i=0;i<=128-b;i++)masks.push([i]);else for(let i=0;i<=128-b;i++)for(let j=i+b;j<=128-b;j++)if((j-i)%32===0)masks.push([i,j]);
for(const s of masks){const a=base0.map((g,i)=>s.some(j=>(i&127)>=j&&(i&127)<j+b)?g+((g&1)?1:-1):g);
let end=3+2*a.reduce((sum,x)=>sum+x,0)===P[n+1];counts[0]++;counts[1]+=+end;if(end){let p=3;const bad=a.some(g=>{p+=2*g;return [3,5,7,11,13,17,19,23,29,31,37,41,43,47].some(q=>p>q&&p%q===0);});counts[2]+=+!bad;if(!bad)surv.push(s);}
if(n!==N||end){const [z,w]=fold(a);const exact=!z.some((x,i)=>x!==base[i]);counts[3]+=+exact;counts[4]+=+(exact&&w<=1);}
}return {counts,surv};}
for(const n of [4096,N]) for(const b of [32,63])ans[n+":"+b]=sweep(n,b);console.log(ans);

```

Three archive parallels: [log-space Burnside enumeration](https://github.com/eliottcassidy2000/math/blob/c2fef1f57ee7acb4800547336eabe82d32f73c6a/04-computation/log_speedups_s91h.py) changes the coordinates used to identify each term while retaining exact integers for the count; [golden-shadow norms](https://github.com/eliottcassidy2000/math/blob/c1e2ba433718c69f44d8b9aa54aa3839f26d1bb6/04-computation/golden_shadow_extended_s90p.py) multiply with powers, analogous to the additivity of the order of a factor at z=1; [tournament four-Pfaffian/frieze tests](https://github.com/eliottcassidy2000/math/blob/2ba93dab07b14a9a816914ff86a5a73d298ff29f/01-canon/theorems/THM-4602-tournaments-as-chirotopes-pfaffian-criterion-and-legendre-frieze-strips.md) require preserving the names of local coordinates to certify a global structure, much as both endpoints of each flipped block have to be retained here.
