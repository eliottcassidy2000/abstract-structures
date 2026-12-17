# Six Gilbreath sensors can send four mixed-fault-safe linear reports

Use the eleven-site residue-zero admissible menu of ten words with three or four exceptional 12-gaps, and only physical cells at depth five or later. [Raw reads](https://github.com/eliottcassidy2000/math/blob/58bf752a739e77961ec09ee693aa460157a9bc5a/research/fermat-gilbreath-eleven-site-gap-budget-deep-read.md) need six fixed cells for one error. The [three direct reports](https://github.com/eliottcassidy2000/math/blob/3d78fe663b2fbe9238f92aebb5f097c613373bb2/research/gilbreath-eleven-site-budget-disjoint-xor-pools.md) use seven. What if reports can be arbitrary overlapping XORs?

For a fixed device write y=Lx. Either one input cell is wrong **or** one returned bit is wrong, at unknown location and with no distinction supplied to the decoder. No simultaneous errors are allowed. A physical cell is sampled once and can feed several XORs. Let E contain zero, all columns of L, and the unit vectors in report space. Then the exact target-distance test is

    L(x−x') ∉ E+E for every cross-class clean pair x,x' (over F₂).

This is not merely a report Hamming-distance test. It permits decoding by testing which class can explain the received word, accounting for the two kinds of faults.

## Sharp sensor/report tradeoff

- **Six sensors, four linear reports.** Use cells (5,1),(5,3),(5,4),(6,1),(6,2),(8,0) in that order (zero-based columns). Indexing their bits as a,b,c,d,e,f, report `(a⊕b, a⊕d, a⊕e, c⊕f)`. Its error set is {0,1,2,4,7,8} in least-significant-report-bit order, and the projected cross-class difference set is {11,13,14}; none is a sum of two allowed errors. There are 16 optimal raw six-sensor banks; **nine** admit four linear reports, with **35** unordered designs in total.
- **Six sensors, three linear reports: impossible.** A report-only error already requires every clean cross-class difference to be 111. Thus each of the three reports by itself reads the target up to a sign. Any physical sensor contributing to two reports creates a doubleton error, whose complement is a possible singleton report error. A sensor in all three creates error 111 directly. Therefore the pools must be disjoint, and the earlier disjoint packing bound forces seven sensors. Three reports on seven sensors are possible by the direct construction. Fewer than six sensors cannot distinguish the two target classes under one physical error even before any report compression.
- **Nonlinear preprocessing changes it again.** Decode the one-cell-tolerant six-sensor bank locally to the target, then repeat the target onto three returned bits. This gives six cells and three bits but is not a bank of XORs. It works even with one cell fault followed by one independent report fault when the local decoder itself is trusted.

The cutoff at depth five is unchanged: at depth six even the entire integer future can coincide across target classes, including an actual-prime collision. This is a measurement result for this finite menu, not a bound on prime run lengths or a proof of Gilbreath.

Archive transfers: [Lucas timing in the binary ledger](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/04-computation/amm12592_binary_clock_parity_thm2976.py) keeps the actual polynomial support before reading a parity statistic; [Smith scan recovery](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/05-knowledge/results/affine_smith_gaussian_rank_scan_hermite_decoder_20261210.md) separates the number of readouts from the latent data; [endpoint lift guardrails](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/01-canon/theorems/THM-1283-terminal-endpoint-transfer-and-gcd-tax.md) suggest checking physical locations separately before quotienting to the error set.

## Replay

The admissible menu and port construction below are copied in equivalent form from the linked public raw-port replay. Rows are generated in nondecreasing order, so even repeated pools are allowed. Zero/order-constant outputs are excluded because dropping one would contradict the proved lower bound if four reports work. The pruning uses the necessary report-only condition: in four returned bits each cross-class pair can miss at most one row.

```js
const T=[];
for(let m=0;m<1024;m++){
 const b=m.toString(2).replaceAll("0","").length;if(b>4)continue;
 let L=[0];for(let i=0;i<10;i++)L.push(L.at(-1)+6+6*(m>>i&1));
 if([5,7,11,13,17,19].every(p=>new Set(L.map(x=>x%p)).size<p))T.push({m,b});
}
const D=[];
for(let t=5;t<=9;t++)for(let i=0;i<10-t;i++){
 let mask=0;
 for(const [k,{m}] of T.entries()){let bit=0;for(let j=t;;j=(j-1)&t){bit^=m>>(i+j)&1;if(!j)break;}mask|=bit<<k;}
 D.push({t,i,mask});
}
const P=[];
for(let i=0;i<T.length;i++)for(let j=i+1;j<T.length;j++)if(T[i].b!==T[j].b)
 P.push([T[i].m,T[j].m,D.reduce((s,x,k)=>s|((((x.mask>>i)^(x.mask>>j))&1)<<k),0)]);
const pc=x=>{let n=0;for(;x;x&=x-1)n++;return n};

let count6=0,count4Banks=0,count4=0,count3=0,W;
for(let bank=0;bank<1<<15;bank++)if(pc(bank)===6&&P.every(p=>pc(p[2]&bank)>=3)){
 count6++;
 const I=D.map((_,i)=>i).filter(i=>bank>>i&1);
 const X=[...new Set(P.map(p=>I.reduce((m,i,k)=>m|(((p[2]>>i)&1)<<k),0)))];
 const miss=Array.from({length:64},(_,v)=>X.reduce((m,x,k)=>m|((1^(pc(x&v)&1))<<k),0));
 for(const R of [3,4]){
  let cnt=0,rw=[];
  function go(lo,used){
   if(rw.length<R){for(let j=lo;j<64;j++){
    if(R===3?miss[j]:(used&miss[j]))continue;
    rw.push(j);go(j,used|miss[j]);rw.pop();
   }return;}
   const im=x=>rw.reduce((m,v,j)=>m|((pc(x&v)&1)<<j),0);
   const E=[0,...rw.map((_,j)=>1<<j),...I.map((_,j)=>im(1<<j))];
   const bad=new Set(E.flatMap(a=>E.map(b=>a^b)));
   if(X.some(x=>bad.has(im(x))))return;
   cnt++;
   if(R===4&&!W)W=[I.map(i=>[D[i].t,D[i].i]),rw.slice()];
  }
  go(1,0);
  if(R===3)count3+=cnt;else if(cnt){count4Banks++;count4+=cnt;}
 }
}
if(JSON.stringify([count6,count4Banks,count4,count3])!=="[16,9,35,0]")throw Error("count");
if(JSON.stringify(W)!=="[[[5,1],[5,3],[5,4],[6,1],[6,2],[8,0]],[3,9,17,36]]")throw Error("witness");
```
