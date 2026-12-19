# Seven-row Gilbreath sidecar: exact transmission costs, even for nonlinear reports

Fix the eight candidate color-bit addresses of the [seven-row sidecar](https://github.com/eliottcassidy2000/math/blob/5c35317cad777ffb21f88c52fb0472c53b11918e/research/gilbreath-seven-color-rows-residue-only-wheel-depth86.md), in this order:

`(15,8,4), (23,8,4), (20,9,4), (23,9,4), (17,10,4), (17,11,4), (29,13,2), (29,13,4)`.

Each triple specifies append, depth, and binary place. Compare the fixed eight-predicate wheel with the five-primality-site bank under any one missing primality check. With the seven baseline rows always exact, and using a fixed packet of reports of just these addresses, both models have the same optimal transmission costs:

| Required output distance | What the packet can tolerate | Minimum reports |
|---:|:---|---:|
| 1 | No report loss | 5 |
| 2 | One flagged erasure | 6 |
| 3 | Two flagged erasures, or one wrong report | 9 |
| 4 | Three flagged erasures, or one erasure and one wrong report | 10 |
| 5 | Four flagged erasures, or two wrong reports | 12 |
| 6 | Five flagged erasures, or two wrong reports and one erasure | 13 |

The lower bounds hold for arbitrary fixed Boolean reports of the eight bits, under the **uniform packet condition**: the reports must separate every possible translated pair (u,u+m) for each forbidden discrepancy (m). No claim is made against a nonlinear lookup designed only for a single known clean color word, or a packet reading other addresses. The linear upper bounds distinguish the translated pairs automatically.

## Why

The full-diagonal scan gives exactly **113** forbidden discrepancies for the wheel and **150** for the primality erasure bank. All of them occur on tapes rejoining the true integer diagonal at append 87; using the entire measured suffix cannot remove them. In either Cayley graph on the 256 bit words, a 32-clique has every pairwise XOR forbidden. Distance one requires 32 distinct output words, hence five reports. At distance three, the radius-one Hamming balls around these 32 output words must be disjoint. Length eight is impossible because (32(1+8)=288>256); padding shows shorter lengths are impossible too. Deleting one report turns any distance-two or distance-four construction into distance one or three respectively, giving the other lower bounds.

A five-report bank is verified in each case, with row masks `[5,10,17,96,130]` for the wheel and `[5,10,33,65,129]` for primality erasure. The latter is consistent with [Cauchy's rank-five result](https://github.com/eliottcassidy2000/math/blob/00b7754e1d73674c01983923057006a5248f39bf/research/cauchy-gilbreath-seven-rows-eight-bit-packet-exact-rank.md). Append one parity for distance two. For distance three, encode the five reports in the systematic binary length-nine code with parity-check columns `1,2,4,8,3,5,6,7,9`. Every column is nonzero and no two are equal, so a nonzero codeword has weight at least three. Append overall parity for distance four. As full-splice singleton masks certify, touching all eight raw addresses is necessary for the wheel, whereas seven are enough and necessary under the primality-erasure bank. Thus transmission and physical cost are distinct.

This is an exact finite packet result, not a claim about Gilbreath without supplied colors.

## Standalone replay

```js
console.log((()=>{

function primePanel() {
 const marked=[], composite=new Uint8Array(90000);
 for(let p=2;marked.length<8194;p++) if(!composite[p]) {
   marked.push(p); for(let q=p*p;q<composite.length;q+=p) composite[q]=1;
 }
 if(marked.at(-1)!==84053) throw Error("wrong panel");
 return marked.slice(2).map((p,i)=>(p-marked[i+1])/2);
}
const N=8192, D=86, P=[3,5,7], actual=primePanel();

const B=[[15,8,4],[23,8,4],[20,9,4],[23,9,4],[17,10,4],[17,11,4],[29,13,2],[29,13,4]];
const sites=[8,14,16,17,19],pp=[3,5,7,11,13,17,19,23,29,31,37];
const wheel={5:[3],7:[3],8:[5,7],10:[3],12:[3,5],13:[3]};
const at=Array.from({length:88},()=>[]);
B.forEach(([n,j,m],i)=>at[n].push([j,m,1<<i]));
function step(d,u){const f=[u];for(let j=0;j<Math.min(d.length,D);j++)f.push(Math.abs(f[j]-d[j]));return f;}
function masks(robust){
 const bank=robust?Object.fromEntries(sites.map(n=>[n,pp])):wheel, max=Number(robust);
 const last=Math.max(...Object.keys(bank).map(Number));let dat=[],L=[{d:[],p:3,b:false,m:0,e:0}],peak=1;
 for(let n=1;n<=87;n++){
  dat=step(dat,actual[n-1]);const nxt=new Map(), tests=bank[n]??[];
  for(const {d,p,b,m,e} of L)for(let u=dat[0]&7||8;u<=36;u+=8){
   const p2=p+2*u, E=e+Number(tests.some(q=>p2!==q&&p2%q===0));if(E>max)continue;
   const f=step(d,u);
   let legal=true;for(let j=1;j<f.length&&j<=7;j++)if(n!==j+1&&((f[j]^dat[j])&7)){legal=false;break;}
   if(!legal)continue;
   let M=m;for(const [j,bit,w] of at[n])if((f[j]^dat[j])&bit)M|=w;
   const bad=b||f.at(-1)>1, phase=n<last?p2:0, dx=String.fromCharCode(...f);
   const k=dx+String.fromCharCode(64+M,320+Number(bad))+"|"+phase;
   const lastV=nxt.get(k);if(!lastV||E<lastV.e)nxt.set(k,{d:f,dx,p:phase,b:bad,m:M,e:E});
  }
  L=[...nxt.values()];peak=Math.max(peak,L.length);
 }
 const k=String.fromCharCode(...dat), all=L.filter(v=>v.b);
 const aset=a=>[...new Set(a)].sort((a,b)=>a-b);
 return {peak,early:aset(all.map(v=>v.m)),splice:aset(all.filter(v=>v.dx===k).map(v=>v.m))};
}


const examples=[[0,252,248,240,244,232,236,196,192,188,184,180,176,172,168,132,128,124,120,116,112,108,104,68,64,60,56,52,48,44,40,4],[0,253,241,217,213,200,224,204,228,192,232,196,236,168,209,249,128,125,121,113,108,104,100,96,89,85,81,76,72,68,64,40]];
const reportRows=[[5,10,17,96,130],[5,10,33,65,129]];
const parity=x=>{x^=x>>4;x^=x>>2;x^=x>>1;return x&1;};
function enc(x){let p=0;[3,5,6,7,9].forEach((v,i)=>{if(x>>i&1)p^=v;});return (x<<4)|p;}
function weight(x){let w=0;for(;x;x&=x-1)w++;return w;}
for(let x=1;x<32;x++)if(weight(enc(x))<3)throw Error("outer code");
return [false,true].map((r,i)=>{
 const x=masks(r), L=new Set(x.splice), C=examples[i], rows=reportRows[i];
 if(x.early.join()!==x.splice.join()||x.early.length!==[113,150][i]||L.has(0))
   throw Error("mask census");
 if(C.length!==32||C.some((v,j)=>C.slice(0,j).some(u=>!L.has(u^v))))throw Error("clique");
 if(x.early.some(m=>!rows.some(z=>parity(m&z))))throw Error("unsafe report");
 const raw=[1,2,4,8,16,32,64,128].filter(v=>L.has(v));
 const touched=rows.reduce((u,v)=>u|v,0);
 if(raw.reduce((u,v)=>u|v,0)!==touched)throw Error("support not sharp");
 return {robust:r,patterns:L.size,peak:x.peak,reports:rows,physical:weight(touched)};
});
})());
```

## Nonlinear saving at distances five and six

The 32-clique also gives a radius-two packing obstruction at length 11: its 32 balls would need 32·(1+11+55)=2,144 words, more than 2,048. Thus distance five requires at least 12 bits; deleting one coordinate from a distance-six packet gives at least 13 for distance six.

For matching constructions, shorten the [Nordstrom–Robinson code](https://archive.dimacs.rutgers.edu/TechnicalReports/abstracts/1993/93-49.html) on three coordinates. We obtain 32 codewords of length 13 and distance six, and length 12 and distance five after deleting one further coordinate. Encode the original five-report value by its index in either codebook. This uses no new physical addresses. In the one-missing-primality model, both numbers are one below the [exact XOR-only costs](https://github.com/eliottcassidy2000/math/blob/189f1fbbafb4c2741f2617c95a9dc95c80ea2851/research/riemann-gilbreath-seven-row-eight-address-distance-ladder.md), so genuine nonlinearity helps at these two distances.

The following checks the constructed codebook directly using the [octacode description by Sloane](https://neilsloane.com/doc/Z4.html). Encode an integer (x) from 0 through 31 as `nr[x]` for distance six, or `nr[x]>>1` for distance five. All reports are fixed Boolean functions of the same physical bits.

```js
const weight=x=>{let w=0;for(;x;x&=x-1)w++;return w;};

const gray=[0,1,3,2], poly=[3,1,2,1], nr=[];
for(let m=0;m<256;m++){
 const z=Array(8).fill(0);for(let i=0;i<4;i++)for(let j=0;j<4;j++)z[i+j]=(z[i+j]+((m>>(2*i))&3)*poly[j])&3;
 z[7]=(-z.reduce((u,v)=>u+v,0))&3;
 const v=z.reduce((w,a,j)=>w|(gray[a]<<(2*j)),0);
 if(!(v&7))nr.push(v>>3);
}
function mindist(words){return Math.min(...words.flatMap((w,i)=>words.slice(0,i).map(v=>weight(w^v))));}
if(nr.length!==32||mindist(nr)!==6||mindist(nr.map(x=>x>>1))!==5)throw Error("octacode shortening");

```
