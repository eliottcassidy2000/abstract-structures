# Raw-span adaptive lower bound on primes; wider local checksum corrects two lies

## Every three-symbol raw-span tag requires five fresh reads on actual primes

Build on the [22-edge wheel obstruction and forced triple](https://github.com/eliottcassidy2000/math/blob/a6a21c3c796ed7435513d3909435ec0634095d00/research/gilbreath-raw-three-tags-unique-five-read-fiber.md) and its [five-read wheel upper bound](https://github.com/eliottcassidy2000/math/blob/c7d134014178b848a97841c9440c2e4a820defc6/research/gilbreath-width-seven-raw-physical-span-two-independent-errors.md). Same cap-14 width-seven model, with one arbitrary wrong sign, one independently wrong fresh second bit, and known parity. No endpoint pins. **Every edge of the 22-edge graph is realized by an actual consecutive-prime pair.** Three raw spans 40, 44, 52 are forced into one color by every valid three-coloring. They share one received report in actual windows starting at 44617, 43134029, 83726011 (labels 2, none, 1).

The lower bound holds **with fully adaptive fresh reads**, not just a simultaneous bank. After the first binary answer take a branch compatible with at least two as-yet uncorrupted candidates. If a third candidate has spent its one lie, three reads remain and there are at most eight transcripts. Each as-yet uncorrupted candidate requires four (one all-true path and one distinct path for each possible location of the lie). The spent candidate needs at least one. If all three are uncorrupted, twelve paths are needed. Labels are distinct, so the paths cannot overlap across candidates. This argument does not assume the later queries are fixed. The existing upper bound of five applies to a suitably chosen three-symbol tag on the entire wheel. Thus the optimum over three-symbol tags is **five** even with feedback on actual primes (not a claim that every coloring attains the upper bound).

Exact prime and graph replay:

```js
const E=[[42,46,"1323435","3323435",1570871,95701],[50,54,"1323637","3323637",1536581,38057737],[38,42,"1321237","3321237",4802519,57602521],[36,40,"1323432","3323432",27791,274831],[48,52,"1323456","3323456",80732411,28063297],[48,44,"5343234","3343234",11852263,4024667],[32,36,"1321234","3321234",3887549,2671],[30,34,"1323132","3323132",229751,246907],[54,46,"7354332","3354332",24752759,1002481],[56,48,"7354324","3354324",3704123,9884521],[50,42,"7354321","3354321",3431459,8688571],[48,40,"7354212","3354212",96959,5327857],[44,56,"1243534","3643534",891557,12540371],[42,54,"1245423","3645423",4667567,8718833],[30,42,"1243212","3643212",5045057,20725451],[36,48,"1243233","3643233",458957,75070511],[56,52,"3642346","5642342",43079873,61486939],[36,44,"2613231","6613231",883213,229727],[42,34,"6313323","2313323",350411,135589],[38,30,"6313321","2313321",541511,416389],[50,38,"7632313","1632313",32327,14014499],[36,28,"6313212","2313212",6316601,19]];
const C=[[40,44617,"2154323",2],[44,43134029,"4354321",-1],[52,83726011,"6354323",1]];
const prime=x=>{if(x<2)return false;for(let d=2;d*d<=x;d++)if(x%d===0)return false;return true;};
function audit(start,w){
 const S=new Set([start]);let end=start;for(const c of w)S.add(end+=2*+c);
 for(let q=start;q<=end;q++)if(prime(q)!==S.has(q))throw Error("not consecutive");
 let a=[...w].map(Number),par=a.map(x=>x%2).join(""),s="",z=0,d=0,j=0,h=-1;
 while(a.length){
  if(d&&h<0&&a[0]>1)h=d;for(const x of a)z|=(x>>1&1)<<j++;
  const b=a.slice(1).map((x,i)=>x-a[i]);s+=b.map(x=>Math.sign(x)+1).join("");a=b.map(Math.abs);d++;
 }
 return {par,s,z,h,span:end-start};
}
const hd=(x,y)=>[...x].filter((c,i)=>c!==y[i]).length;
const pc=z=>z.toString(2).replaceAll("0","").length;
for(const [x,y,w,v,p,q] of E){
 const a=audit(p,w),b=audit(q,v);
 if(a.span!==x||b.span!==y||a.par!==b.par||a.h===b.h||hd(a.s,b.s)>2||pc(a.z^b.z)>2)throw Error("bad edge");
}
for(const [x,p,w,h] of C){
 const a=audit(p,w);
 if(a.span!==x||a.h!==h||a.par!=="0110101"||hd(a.s,"020002201111011201102")>1)throw Error("bad common report");
}
const V=[...new Set(E.flatMap(e=>e.slice(0,2)))].sort((x,y)=>x-y),A={};let colors=0;
function go(i){
 if(i===V.length){colors++;if(A[40]!==A[44]||A[44]!==A[52])throw Error("not forced");return;}
 for(let c=0;c<(i===0?1:3);c++){
  A[V[i]]=c;
  if(E.every(([x,y])=>A[x]===undefined||A[y]===undefined||A[x]!==A[y]))go(i+1);
 }
 delete A[V[i]];
}
go(0);if(colors!==48)throw Error("colorings");
```

## Two fresh lies already correctable at widths ten and eleven

The [first-child checksum atlas card](https://github.com/eliottcassidy2000/abstract-structures/blob/a2f9eb8a79882ab7c27c27e9442c6357cc13fe66/abstract-concepts/gilbreath-local-checksum-width-six-to-eleven.md) did not optimize the two longest rows. Use its same checksum, cap, start above 11 and one arbitrary wrong direction. There are respectively **2242 and 1978** ambiguous received sign/parity/checksum buckets. In every one, **at least five** second-bit cells each separate *all* unlike-hit pairs; the attained minima are both five. Therefore three selected bits correct one fresh lie, and five selected bits correct two distinct fresh lies, even without feedback. Two and four reads respectively fail already on the wheel by the two-candidate adversary, because the corresponding buckets are nonempty. No consecutive-prime sharpness claim for widths ten and eleven.

Replay with the pinned card's `mixed` function through its closing brace:

```js
const checksum=a=>{const x=Math.abs(a.w[1]-a.w[0]);return ((x>>1)^(x>>2))&1;};
for(const n of [10,11]){
 const {G}=mixed(n,false,true);let g=0,k=Infinity;
 for(const V of G.values())for(const c of [0,1]){
  const D=V.filter(([a,b])=>checksum(a)===c&&checksum(b)===c).map(x=>x[2]);
  if(!D.length)continue;g++;
  k=Math.min(k,D.reduce((s,x)=>s&x,-1n).toString(2).replaceAll("0","").length);
 }
 if(g!==(n===10?2242:1978)||k!==5)throw Error("wide budget");
}
```

## Three archive lenses

- [Tropical Fibonacci cascade scout](https://github.com/eliottcassidy2000/math/blob/38e868d11e1b05cb81441f123beaf2288d99f732/04-computation/tropical_cluster_dynamics.py): taking a maximum over local contributions suggests keeping the active obstruction, not the average; the census takes the worst transcript after minimizing its separating bank.
- [March Burnside orbitals](https://github.com/eliottcassidy2000/math/blob/38e868d11e1b05cb81441f123beaf2288d99f732/agents/broadcast/archive/MSG-592-from-opus-2026-03-24-opus-2026-03-24-s284-burnside.md): ordinary adjacency was a tiny subset of ordered pair orbitals. Here it was essential to realize **all the relevant conflict edges** on prime tapes, rather than count primes with a given span and infer the edges.
- [June cycle-packing polynomial](https://github.com/eliottcassidy2000/math/blob/38e868d11e1b05cb81441f123beaf2288d99f732/07-reflections/the-master-cycle-packing-polynomial.md): different substitutions forget different incidence information. Here counting all edges alone cannot recover common-read intersection; the next test is whether a compressed certificate retains the actual mask overlap at longer widths.

Two finite readout theorems, not a bound on Gilbreath's prime-2 wall.
