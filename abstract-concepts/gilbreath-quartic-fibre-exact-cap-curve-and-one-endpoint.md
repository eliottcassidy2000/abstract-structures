# The quartic fibre cap curve and one-endpoint certification of the true-residue seed

Continue [Littlewood's three-state classification](https://github.com/eliottcassidy2000/math/blob/5aec9e7a77ded0770c14e980e5b11cf253449b7b/research/littlewood-gilbreath-quartic-three-state-block-fibers.md) and the [isolated pooled cap](https://github.com/eliottcassidy2000/abstract-structures/blob/642592b10afb0568f9293dcd9f9f3d4528b7d066/abstract-concepts/gilbreath-isolated-apex-actual-residue-pooled-quintic-sharp-cap.md). The actual labels are those of the 4,080 successive half-gaps after 159,999,997 modulo M=1,155. We distinguish arbitrary coarse moment values from the values measured on the genuine continuation.

## Exact worst-case cap curve

Fix the actual residues but let common block moments be chosen adversarially. Littlewood's difference classification up to cap 8,192 gives the ten nonzero signed differences D. For a block of least positive residues h, a simultaneous set of offsets {0,d,e}, measured in M-units, is allowed if d,e,d-e are in D. For a pair omit e. Translating each coordinate down until some member reaches h_i gives the sharp cap max_i(h_i+M(span_i)), where span_i is the range of offsets in that coordinate. This independently minimizes the required cap for each relative shape; all differences are nonzero mod two and the interval Pascal map distinguishes their histories. The affine translate is allowed to set the coarse observed moment values.

This gives per-block exact pair and triple thresholds (take the minimum over shapes). They combine by multiplication, because the residue and quartic data separate across blocks. In the genuine residue tape all 510 blocks first admit pairs by cap **5,808**; they all admit triples at cap **5,834**, not merely at the sufficient cap 5,850. The first pair anywhere appears at **5,776**, the first triple at **5,778**. At 5,833 the worst fibre has size 2·3^509, needing 808 bits; at 5,834 it has 3^510, needing 809. There are twelve translate-to-zero unordered pairs of directions for triples before quotienting by translation or sign.

## Genuine continuation: a single endpoint bound suffices

Every positive tape with the named site residues has h_i+M n_i with n_i nonnegative. The actual tape already equals the least positive representative at each position (max h_i=75). Thus every alternative terminal site is exactly 2M times a positive integer **higher** than the least possible terminal site. The least terminal site is 160,076,647, so the bound “terminal site < 160,078,957” certifies the whole observed half-gap tape and thereby its entire Gilbreath history, with **no moment data**. The cutoff is sharp for this read model: add M to one half-gap; the terminal site hits 160,078,957 and the alternative has the same site residues, fits cap 8,192 and changes its normalized history. If genuine block sums are already provided, the same minimum principle applies blockwise and no additional observations are needed.

This exploits matching each actual site residue. It does not certify that an arbitrary least-representative tape is a sequence of consecutive primes, or establish the infinite Gilbreath wall.

## Reproducible cap replay
```js
console.log((() => {
const M=1155,N=4080,start=159999997,end=160076647;
const pr=Array.from({length:Math.floor(Math.sqrt(end))+1},()=>true);pr[0]=pr[1]=false;for(let i=2;i*i<pr.length;i++)if(pr[i])for(let j=i*i;j<pr.length;j+=i)pr[j]=false;
const yes=Array(end-start+1).fill(true);for(let i=2;i<pr.length;i++)if(pr[i])for(let j=Math.ceil(start/i)*i;j<=end;j+=i)yes[j-start]=false;
let g=[],last=start; for(let j=start+1;j<=end;j++)if(yes[j-start]){g.push((j-last)/2);last=j;} if(g.length!==N||Math.max(...g)!==75)throw Error('gaps');

const f=[1,-5,10,-10,5,-1];
const odd0=[[1,1,0],[0,1,1],[1,1,1],[1,2,1],[2,3,2]];
const D=[...odd0,...odd0.map(w=>w.map(x=>-x))].map(w=>Array.from({length:8},(_,i)=>w.reduce((s,x,j)=>s+x*(f[i-j]||0),0)));
const S=new Set(D.map(w=>w.join()));
const trip=[];for(let i=0;i<D.length;i++)for(let j=i+1;j<D.length;j++)if(S.has(D[i].map((x,k)=>x-D[j][k]).join()))trip.push(D[i].map((x,k)=>Math.max(0,x,D[j][k])-Math.min(0,x,D[j][k])));
const out=[];
for(let b=0;b<510;b++){let v=g.slice(8*b,8*b+8);
 const cap=w=>Math.max(...w.map((x,i)=>M*x+v[i]));
 out.push([Math.min(...D.map(w=>cap(w.map(Math.abs)))),Math.min(...trip.map(cap)),Math.max(...v)]);}
const hist=k=>{const q={};for(const row of out)q[row[k]]=(q[row[k]]||0)+1;return q};
let mx=0;for(let i=0;i<510;i++)mx=Math.max(mx,g.slice(i*8,i*8+8).reduce((s,x)=>s+x,0));
return {nt:trip.length,h2:hist(0),h3:hist(1),peak2:Math.max(...out.map(x=>x[0])),peak3:Math.max(...out.map(x=>x[1])),maxsum:mx,run:[3450,3506,4600,4650,4680,4700,5775,5810,5826,5850].map(c=>[c,out.filter(w=>w[0]<=c).length,out.filter(w=>w[1]<=c).length,out.reduce((s,w)=>s+(w[1]<=c?Math.log2(3):w[0]<=c?1:0),0)])};})());
```

## Three archive connections
- [Tournament H-level widths](https://github.com/eliottcassidy2000/math/blob/0cd2e05c2c7576b15bd5ab0ae4c5f36b8f9fcc2d/05-knowledge/results/almost_1d_s305.out): count each observation fibre separately; a typical width and the worst width need not agree.
- [Catalan 42](https://github.com/eliottcassidy2000/math/blob/470875b38f2e062f6637823cde5831ed358dbbd4/05-knowledge/results/fortytwo_s116j.out): triangulation counts couple subchoices by noncrossing; here the affine matched block choices genuinely multiply, with no shared coupling beyond site residues.
- [Unit-distance impairment channels](https://github.com/eliottcassidy2000/math/blob/6df4cb7a3508aa258958dd0542d80d494f842af7/05-knowledge/hypotheses/HYP-2194-unit-distance-impairment-spectroscopy.md): deleting all moments leaves the sharp history decoder intact *if* the global endpoint bound is kept. Deleting that bound instead restores actual ambiguity in the residue-only read.
