# Three common half-gaps merge the giant depth-118 driver, and two cannot

Use the [identical-parity depth-118 pair](https://github.com/eliottcassidy2000/math/blob/540a7eab5786430f153c7e58ba58f3669d514ebb/research/gilbreath-depth118-step30-step210-identical-parity-integer-first-budget.md). Start with the same old rightmost half-gap G=332306998946228968225951765070086145, then the six-gap tails A=(153,15,15,15,15,15) and B=(105,105,105,105,105,105). These are the +306 step-30 and +210 step-210 placements in the pinned sieve template. After six appends, the two values on the marked old gap's row-6 trajectory are G−843 and G−105. We read that *same* old gap as extra appends push it to lower rows, not the deepest right-boundary row or the entire boundary array.

The sharp minimum absolute separation after one common small half-gap is **690**, and after two is **192**. Three can give **zero**, with all prefixes simultaneously admissible on both boards for the original wheel through 47. “Small” in the lower bounds can be as large as floor(G/8) for each half-gap. These are synthetic sieve-admissible gaps, not claimed consecutive primes.

## A bound for all one- and two-gap choices in that range

Let F_d(x) be the last value returned by starting at x and folding against the entries of a pivot vector d in order: replace v by |v−d_i| at each step. With all positive half-gaps ≤floor(G/8), the [old-gap folding law](https://github.com/eliottcassidy2000/abstract-structures/blob/5e16f4724a8d3ba727fb048b377c9ee3fbeddac2/abstract-concepts/gilbreath-short-append-old-gap-retained-driver-obstruction.md) says the moving marked driver is G minus the sum of successive left-boundary folds of the appended list. Every term is ≤floor(G/8) and there are at most eight terms for the lower bounds. Thus the original giant stays on its subtraction branch, and each added half-gap affects its driver by the corresponding final fold on the *tail alone*.

The right-edge pivot arrays of the six-gap tails are (15,0,0,0,0,138) and (105,0,0,0,0,0). For common first half-gap x, set

    tA=|x−15|,            tB=|x−105|,
    fA=|tA−138|,          fB=tB.

Then |tA−tB|≤90 and |fA−fB|≤48. For x≥15 the latter is the reverse triangle inequality on |x−153| and |x−105|. For 0≤x≤15 the difference is 18+2x. Hence the separation is at least 738−48=690 after one append.

For a common second half-gap y the seven pivot entries on the A-side are (x,tA,tA,tA,tA,tA,fA), and similarly on the B-side. The last values of the two folding chains differ by at most the sum of absolute differences of pivots, by iterating the reverse triangle inequality. That sum is at most 5·90+48=498. Thus the marked separation after two is at least 690−498=192. The sieve-admissible pair (702,3588) attains both bounds.

## Third append, exact witness

The common half-gaps (520,2592,2148) produce successive separations 690, 364, 0 at rows 7, 8, 9. The final shared driver is G−1321. The full right-boundary parity vectors agree throughout, but 123 integer coordinates **still differ** at the end. The original missing-residue wheel is checked on all nine new points jointly for each board, not just on the successive pairs. In particular this is a marked merger, not a certificate that the large driver is paid, full integer coalescence, or a proof of Gilbreath.

Three archive tests clarify the scope:

- [March Cayley-coordinate geometric proofs](https://github.com/eliottcassidy2000/math/blob/d7fddf9139fe3baf0010367c697cea84241148d0/04-computation/geometric_proofs_v2_s112.py): changing coordinate, such as taking a hyperbolic midpoint instead of an integer one, cannot replace checking the exact equality. Here the common value is on the integer folding rail, not merely on the XOR shadow.
- [July single-runner interval peel](https://github.com/eliottcassidy2000/math/blob/8ad034df1d57e0e985064f9f6518c8b0cd2ab8dc/05-knowledge/hypotheses/HYP-4019-thirteen-ratio-peel-shrinks-compressed-gap.md): replace a generous safe window by a sharp local inequality and keep the joint compatibility check separate. Here the 192 floor is metric and uniform before the residue tests, whereas a three-step witness must clear both residue rails.
- [October Paley Möbius order tests](https://github.com/eliottcassidy2000/math/blob/b9f059b3a705c02e8a6fbeabea915837f41d33c0/05-knowledge/results/paley_mobius_orders_20261017.out): local marked coefficients change under reordering. Here the gap data are chronological; the proof compares ordered pivot vectors and makes no assertion about arbitrary permutations of the common tail.

## Exact replay

```js
function vals(d,w,F){
 let H=(1n<<BigInt(d))+1n, D=0n,x=0n,L=[2n*H,x];
 for(let i=0;i<w.length;i++){let p=d-1-i,z=1n<<BigInt(p);H+=BigInt(w[i]==="1"?1:-1)*(z+D);if(H<=0n)throw 0;x-=2n*H;L.push(x);if(F.includes(p))D+=z;}return L;
}
const w="10000010000111101010010100110101011011010110110110101011010001001110011010110010000010011010101001101110110010000010",
 flips=[108,107,89,88,68,67,51,49,48,47,44,43,41,2];
const a=vals(118,"0"+w,flips).reverse();
const R=a.at(-1);
function add(d,x){const z=[x];for(const y of d){let t=z.at(-1)-y;z.push(t<0n?-t:t)}return z}
const base=a.slice(1).reduce((d,u,i)=>add(d,(u-a[i])/2n),[]);
const bank=[[2,[1]],[3,[2]],[5,[3]],[7,[2]],[11,[4]],[13,[12]],[17,[4]],[19,[10]],[23,[10]],[29,[22]],[31,[22]],[37,[1,9]],[41,[5,6,38]],[43,[2,7,13,27,38]],[47,[14,30,40,41]]];
function valid(D,n){return bank.every(([p,m])=>!m.every(r=>Array.from({length:6},(_,i)=>Number((R+BigInt(n+i*D))%BigInt(p))).includes(r)))}
function append(D,n){return [n/2,...Array(5).fill(D/2)].reduce((x,t)=>add(x,BigInt(t)),base)}


function admiss(D,start,q) {
  const marks=Array.from({length:6},(_,i)=>start+i*D);
  let pos=marks.at(-1);
  for (const x of q) { pos+=2*x; marks.push(pos); }
  return bank.every(([p,remaining])=>!remaining.every(v=>
    marks.some(z=>Number((R+BigInt(z))%BigInt(p))===v)));
}
function replay(q) {
  if (!admiss(30,306,q)||!admiss(210,210,q)) throw Error("wheel");
  let A=append(30,306),B=append(210,210),differences=[];
  for (const [k,x] of q.entries()) {
    A=add(A,BigInt(x)); B=add(B,BigInt(x));
    if (A.some((a,j)=>(a^B[j])&1n)) throw Error("parity changed");
    differences.push(B[7+k]-A[7+k]);
  }
  return [differences.join(),A.filter((a,j)=>a!==B[j]).length,A[9]];
}
if (replay([702,3588])[0]!=="690,192") throw Error("two-append optimum");
const [scores,unmerged,height]=replay([520,2592,2148]);
if(scores!=="690,364,0" || unmerged!==123 || height!==332306998946228968225951765070084824n) throw Error("three-append merge");

```
