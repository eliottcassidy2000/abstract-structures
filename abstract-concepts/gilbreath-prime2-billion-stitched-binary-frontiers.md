# Stitching two local integer frontiers back to the prime-2 wall

Take the half-gap array (g_i=(p_{i+3}-p_{i+2})/2) with prime indices beginning at p1=2; thus g0 is the half-gap 3→5. [Fermat's 30-million checkpoint](https://github.com/eliottcassidy2000/math/blob/bc754c47e6de749b8dcfcdc3a5a573620a38cbee/research/fermat-gilbreath-two-step-lane-separation-sharp-recovery-checkpoints.md) gives a fully binary **integer** row at depth 162 for the complete odd-prime prefix. [Shannon's billion-bound moving window](https://github.com/eliottcassidy2000/math/blob/d92929432c04cc31d116ba423e40eb7cc49f2faf/research/gilbreath-billion-moving-window-both-parities-depth247.md) starts at prime 4,640,443 and first has a fully binary row at depth 247, with a single hot entry at 246. Together they give a small *glued certificate* at the distinguished prime 2, not merely a moving-window result.

At each fixed depth d a cell depends only on its d+1 consecutive original half-gaps. A finite prefix certificate and a finite suffix certificate at a common depth d therefore cover the whole row whenever their top inputs overlap in at least d half-gaps. Indeed any start strictly before the suffix start then has its full d+1-site cone inside the prefix. If their verified depths differ, advance both to the larger depth since absolute differences of binary rows remain binary. No boundary guess or parity inference is required.

## The exact stitched prefix

The 4,640,443 seam lies well before 30 million: there are 325,085 half-gaps from prime 3 strictly before it, and more than 247 additional primes before the prefix cutoff even just in [4,640,443,4,650,443]. Thus row 247 of the whole odd half-gap array through **999,999,937** is binary. It is the first globally binary row: the moving suffix already exhibits one hot entry at depth 246, and a globally binary row could not produce a later hot entry. The prefix has 325,085 + 50,522,447 = **50,847,532** half-gaps.

To handle all earlier anchored depths, only the first 247 half-gaps are needed, ending at prime **1579**. Replaying their full finite integer triangle gives maximum 1 and exactly 123 ones among its 247 leading entries. Therefore every leading entry of the entire half-gap array through 999,999,937 is 0 or 1. In the original prime list, the first difference begins with 1 and then twice this half-gap row. Inductively if the left entry is 1, its next value is `|1−2u|=1` for the corresponding leading half-gap value u∈{0,1}. Hence the original leading column through depth **50,847,533** is all ones except the top prime 2. This does not claim a new record for finite verification; the new point is the common-depth gluing of two independently useful integer certificates without a new billion-scale run. Neither certificate has infinite scope.

## Small seam replay

```js
const seam=4640443,m=4650443,S=new Uint8Array(m+1),P=[];
for(let q=2;q*q<=m;q++)if(!S[q])for(let j=q*q;j<=m;j+=q)S[j]=1;
for(let q=3;q<=m;q+=2)if(!S[q])P.push(q);
const j=P.indexOf(seam);
if(j!==325085||P.length-j<248||P[247]!==1579)throw Error("seam");
let row=P.slice(1,248).map((p,i)=>(p-P[i])/2),ones=0;
while(row.length){
 if(row[0]>1)throw Error("anchored early wall");
 ones+=row[0];row=row.slice(1).map((x,i)=>Math.abs(x-row[i]));
}
if(ones!==123||j+50522447+1!==50847533)throw Error("count");
```
