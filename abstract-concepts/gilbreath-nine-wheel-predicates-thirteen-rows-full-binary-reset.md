# From eight wheel predicates and thirteen measured rows to an entire binary row

On the 8,192-half-gap Gilbreath panel, keep cap 36, start 3, source residues mod 8, and mod-8 off-wall colors at depths 1–13. Use either [Riemann's nine predicates at cuts through 10](https://github.com/eliottcassidy2000/math/blob/157766d874957285f787af812175dc58241009f5/research/riemann-gilbreath-cut-ten-wheel-eleven-nine-predicates.md) or [Hardy's nine predicates with the three-prime wheel and cuts through 12](https://github.com/eliottcassidy2000/math/blob/73eeb75b30858fd54e816e585eb93191ce2b5211/research/hardy-gilbreath-eleven-individual-wheel-predicates-sharp.md#wider-menu-later-cuts-help-larger-primes-alone-do-not). Each proves the wall through depth 83. A separate scan with no predicates forces every off-wall entry of row 83 to be binary. Hence both inputs certify the entire finite wall, with no exact source reads, extra anchors, wall colors, or colors beyond row 13. Depth 12 leaves six bad-flag states at append 84 for Riemann's bank; that by itself does not show these prefixes survive the full panel.

This tightens the [ten-predicate and fifteen-row binary reset](https://github.com/eliottcassidy2000/math/blob/c298b6bec1bcb25a708d7f1fb6636bb94e2c77fb/research/gilbreath-ten-wheel-predicates-fifteen-rows-binary-reset.md). The transferable idea is to keep the exact shared right diagonal, rather than asking for independent interval bounds on separate parents. This computes a valid prefix overapproximation without imposing consecutive primality. It keeps startup arithmetic distinct from a whole-row bound, and it retains correlations the independent cones may forget. The binary reset hands the recurrence over to XOR after depth 83; it does not assert that Rule 30 has this parity quotient. This is a finite supplied-color result.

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
const N=8192, D=83, P=[3,5,7], actual=primePanel();
const subsets=(k)=>Array.from({length:512},(_,mask)=>Array.from({length:9},(_,i)=>i+1).filter(i=>mask&(1<<(i-1)))).filter(x=>x.length===k);
const step=(old,u)=>{
 const d=[u]; for(let j=0;j<Math.min(old.length,D);j++) d.push(Math.abs(d[j]-old[j]));
 return d;
};
const rejects=(p)=>P.some(q=>p!==q&&p%q===0);
function scan(K,bank,track) {
 let data=[], live=[{d:[],prime:3,bad:false}], max=1, row64=0;
 const last=bank.at(-1)??0, check=new Set(bank);
 for(let n=1;n<=K;n++){
   data=step(data,actual[n-1]); const next=new Map();
   for(const {d,prime,bad} of live) for(let u=data[0]%8||8;u<=36;u+=8) {
     const p=prime+2*u;
     if(check.has(n)&&rejects(p)) continue;
     const f=step(d,u).slice(0,depth+1);
     if(f.some((x,j)=>j!==0&&n!==j+1&&((x-data[j])%8!==0))) continue;
     const danger=track&&(bad||(n<=D+1&&f.at(-1)>1));
     if(n>D+1) row64=Math.max(row64,f[D]);
     const phase=n>=last?0:p<=7?p:7+p%105+1;
     const key=String.fromCharCode(...f)+"|"+phase+"|"+Number(danger);
     if(!next.has(key)) next.set(key,{d:f,prime:n>=last?0:p,bad:danger});
   }
   live=[...next.values()]; if(!live.length) throw Error("lost measured tape");
   max=Math.max(max,live.length);
 }
 return {bad:live.filter(s=>s.bad).length,max,row64};
}

const predicates={2:[5],3:[3],4:[3],5:[3,7],7:[3],8:[3,5,7],10:[3]};
const cell=(n,j)=>n*65+j;
function sparse(K,read,pred={},track=false,depth=64){
 let data=[],live=[{d:[],p:3,bad:false}],peak=1,hot=[],bad=0;
 const last=Math.max(0,...Object.keys(pred).map(Number));
 for(let n=1;n<=K;n++){
 data=step(data,actual[n-1]); const next=new Map(), values=new Set();
 for(const {d,p,bad:old} of live)for(let u=data[0]%8||8;u<=36;u+=8){
 const p2=p+2*u;if(pred[n]?.some(q=>p2!==q&&p2%q===0))continue;
 const f=step(d,u);
 if(f.some((v,j)=>j&&n!==j+1&&read(n,j)&&((v-data[j])&7)))continue;
 if(n>depth+1&&f[depth]>1)values.add(f[depth]);
 const bad=track&&(old||(n<=depth+1&&f.at(-1)>1));
 const key=String.fromCharCode(...f)+(n<last?"|"+p2:"")+(bad?"!":"");
 if(!next.has(key))next.set(key,{d:f,p:n<last?p2:0,bad});
 }
 if(values.size)hot.push([n,[...values].sort((a,b)=>a-b),data[depth]]);
 live=[...next.values()];if(!live.length)throw Error("true tape lost");
 peak=Math.max(peak,live.length);
 }
 bad=live.filter(v=>v.bad).length;
 return {peak,hot,bad};
}


const nine={3:[3],4:[3],5:[3],7:[3],8:[3,5,7,11],10:[3]};
const thin=(n,j)=>j<=13;
const hardy={2:[3],3:[7],4:[3],5:[3],7:[3],8:[5,7],10:[3],12:[3]};
const startup=sparse(84,thin,nine,true,83);
const alternate=sparse(84,thin,hardy,true,83);
const reset=sparse(N,thin,{},false,83);
const less=sparse(84,(n,j)=>j<=12,nine,true,83);
if(alternate.bad||startup.bad||reset.hot.length||less.bad!==6)throw Error("bad replay");
return {startup,alternate,reset,less};

})());
```

## Addendum: eight tests suffice, with the same full row

The [eight-test bank through cut 13](https://github.com/eliottcassidy2000/math/blob/6748db4c16741b4113446ddaf160da9c78d3d485/research/heraclitus-gilbreath-five-more-cuts-eight-tests-fifteen-rows.md) also certifies the wall through depth 83 with only rows 1–13 measured. No change to the wheel-free reset is needed. Substitute the following for the bank named `nine` in the replay and run it unchanged. The startup peaks at 4,699 states. The retained failed-state count with cutoff 12 is again six. The cited lower bound for the broader colors still applies within its exact menu (cuts 1–16, primes 3,5,7).

```js
const nine={5:[3],7:[3],8:[5,7],10:[3],12:[3,5],13:[3]};
```

## Addendum: one bit replaces the thirteenth row

With the same eight-test bank, keep rows 1–12 and read just the **second binary digit** of the off-wall cell at depth 13 and column 15 (zero-based), the depth-13 entry at append 29. This clears all six bad prefix states by append 84. The third binary digit works independently; parity alone does not help. A scan over all 70 eligible depth-13 off-wall cells through append 84 finds no other single mod-8 color with this property. No minimum is asserted if later appends or other depths may contribute observations.

The reset scan with no wheel tests and *only* rows 1–12 also has no off-wall hot entries at depth 83. Thus the single extra bit is solely an early-wall repair. To replay the one-bit upper bound, add `mask=7` after `depth=64` in the parameters of `sparse` and replace its color mismatch test `((v-data[j])&7)` by `((v^data[j])&(j===13?mask:7))`. Use the eight-test bank in the preceding addendum, and call:
```js
const base=(n,j)=>j<=12;
const one=(n,j)=>base(n,j)||(n===29&&j===13);
if(sparse(84,one,nine,true,83,2).bad)throw Error("wall failed");
if(sparse(N,base,{},false,83).hot.length)throw Error("reset failed");
// Optional complete single-color scan, using the full mod-8 color:
const hits=[];
for(let n=15;n<=84;n++)
 if(!sparse(84,(m,j)=>base(m,j)||(m===n&&j===13),nine,true,83).bad)hits.push(n);
if(hits.join()!=="29")throw Error("single-color census failed");
```
