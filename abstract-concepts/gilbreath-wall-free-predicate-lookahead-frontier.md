# Sharp predicate versus lookahead frontier for the wall-free fifteen-row panel

The [six-cut/fifteen-row composition](https://github.com/eliottcassidy2000/abstract-structures/blob/5c4485237baa843be11550a01509a2d6ec1b725b/abstract-concepts/gilbreath-six-wheel-cuts-with-fifteen-off-wall-rows.md) certifies 8,191 later walls from cap 36, start 3, mod-8 source colors, and positive-depth off-wall colors only through row 15. It needs neither exact gaps nor a prime anchor. Here is its exact small-wheel startup tradeoff, extending the [11-predicate result with colors through row 64](https://github.com/eliottcassidy2000/math/blob/dbb9be813590dcbca95bb7aa04cba48ae1d3aaf1/research/gilbreath-wall-free-eleven-individual-wheel-predicates.md). A predicate tests one of {3,5,7} at one of cuts 1–9 (equality to the testing prime passes). Lookahead is the total number of appended half-gaps used before handing off the inferred seed and the first fifteen wall values.

| Last append allowed | Minimum number of predicates | Example bank mask |
| --- | ---: | ---: |
| 16–17 | Impossible | |
| 18–22 | 13 | 15064000 |
| 23–28 | 12 | 48265801 |
| 29 and later | 11 | 29383257 |

At append 18 there are two optimal banks; at append 23 one; at append 29 seventeen; by append 32 all nineteen known 11-predicate banks work. The digit at bit `3*(cut-1)+j` selects prime `[3,5,7][j]`. The 11-predicate example rejects the last seven flagged states when append 29's supplied colors are checked; the twelve-predicate example leaves one flagged state at append 22 and none at 23.

For the lower bounds, enumerate left prefixes through cut 9 with their exact violation masks. Memoize later *existence* of a continuation retaining a flagged state: a wall exceeded 1 in depths 1–15 or the inferred source triple was not (1,1,2). The right diagonal is truncated at depth 15, omitting all wall measurements. A bank works precisely when it hits every attainable bad mask. An empty bad mask proves impossibility. At append 29 there are 360 distinct masks, with antichain size 78; at append 32, 306 and 79. The independent exact splice lower bound for the stronger row-64 measurement model excludes fewer than 11 predicates even if unlimited later colors were available. With the certified seed and parity-filled wall, the same 215-depth-charge tail replay verifies the whole panel. Its [menu optimality for that fixed tail](https://github.com/eliottcassidy2000/math/blob/4dfe449a6886ec70a3bf5b045d52752cbc794499/research/euler-gilbreath-wall-depth-215-exact-full-menu.md) is not a lower bound across observers. None of these finite tests supplies the unmeasured prime colors needed for Gilbreath's conjecture.

## Exact startup replay

Adapted from the linked 11-predicate verifier. This enumerates startup constraints only; the tail replay is pinned in the first link.

```js
const calc=(N)=>{
function primePanel() {
 const marked=[], composite=new Uint8Array(90000);
 for(let p=2;marked.length<8194;p++) if(!composite[p]) {
   marked.push(p); for(let q=p*p;q<composite.length;q+=p) composite[q]=1;
 }
 if(marked.at(-1)!==84053) throw Error("wrong panel");
 return marked.slice(2).map((p,i)=>(p-marked[i+1])/2);
}
const D=15, P=[3,5,7], actual=primePanel();
const step=(old,u)=>{
 const d=[u]; for(let j=0;j<Math.min(old.length,D);j++) d.push(Math.abs(d[j]-old[j]));
 return d;
};

const dat=[[]];for(let i=0;i<66;i++)dat.push(step(dat.at(-1),actual[i]));
function legal(f,n){return f.every((x,j)=>j===0||n===j+1||((x-dat[n][j])&7)===0);}
function hist(p,n){let m=0;for(let j=0;j<3;j++)if(p!==P[j]&&p%P[j]===0)m|=1<<(3*(n-1)+j);return m;}
const M=new Map(),hard=new Map(),early=new Set(),splice=new Map(),prefix=[];
function tail(n,d,bad,rejoin){
 if(n===N)return bad&&(!rejoin||d.every((u,i)=>u===dat[66][i]))?[]:null;
 let mp=rejoin?hard:M,key=n+":"+Number(bad)+":"+String.fromCharCode(...d);
 if(mp.has(key))return mp.get(key);
 let out=null;
 for(let u=dat[n+1][0]&7||8;u<=36;u+=8){
  let f=step(d,u);if(!legal(f,n+1))continue;
  let q=tail(n+1,f,bad||(n<16&&f.at(-1)>1),rejoin);
  if(q!==null){out=[u,...q];break;}
 }
 mp.set(key,out);return out;
}
function rec(n,d,p,bad,m){
 if(n===9){
  const a=tail(n,d,bad,false);if(a===null)return;early.add(m);

  return;
 }
 for(let u=dat[n+1][0]&7||8;u<=36;u+=8){
  let f=step(d,u);if(!legal(f,n+1))continue;
  prefix.push(u);const q=p+2*u;rec(n+1,f,q,bad||f.at(-1)>1||(n<3&&u!==[1,1,2][n]),m|hist(q,n+1));prefix.pop();
 }
}
rec(0,[],3,false,0);
const weight=x=>{let n=0;for(;x;x&=x-1)n++;return n;};
function mins(iter){const a=[...iter].sort((a,b)=>weight(a)-weight(b)||a-b),out=[];for(const m of a)if(!out.some(x=>(x&m)===x))out.push(m);return out;}
function opt(masks){
 if(masks.includes(0))return {best:null,opts:[]};
 let best=28,opts=new Set(),visited=new Set();
 function go(s){
  if(visited.has(s))return;visited.add(s);
  const k=weight(s);if(k>best)return;
  const m=masks.find(m=>!(s&m));
  if(m===undefined){if(k<best){opts.clear();best=k;}opts.add(s);return;}
  if(k===best)return;
  for(let j=0;j<27;j++)if(m&(1<<j))go(s|(1<<j));
 }
 go(0);return {best,opts:[...opts].sort((a,b)=>a-b)};
}
const hi=mins(early),b=opt(hi);
return {bad:early.size,antichain:hi.length,cost:b.best,count:b.opts.length,first:b.opts[0]};
};

for(const n of [16,17,18,22,23,28,29,32]) console.log(n,calc(n));
```

## Addendum: cut 10 skips the 11-test plateau

Allowing cut 10 (but keeping primes 3,5,7) gives the exact startup costs **13 at appends 18–22, 12 at 23–28, and 10 at 29 and later**. Append 17 remains impossible. Eleven ten-predicate banks already work at append 29, including mask `149181008`; all twelve work by append 32. The 10 lower bound for later horizons follows from [Littlewood's exact splices with measurements through row 64](https://github.com/eliottcassidy2000/math/blob/607cabe92371164a086bff13d27da72b67e7a112/research/littlewood-gilbreath-eleven-individual-wheel-tests.md). To rerun the startup enumeration above, change `n===9` to `n===10`, `best=28` to `best=31`, and `j<27` to `j<30`; all masks still fit a nonnegative signed 32-bit integer. Append 29 then has 421 masks, an antichain of 93, and 11 banks of cost 10; append 32 has 366 masks, an antichain of 93, and 12 banks of cost 10.

## Addendum: eight tests through cut 13

With primes still restricted to {3,5,7}, this **eight-predicate** bank finishes at append 29: mod 3 at cuts **5,7,10,12,13**, mod 5 at **8,12**, and mod 7 at **8**. Its exact forward scan leaves three flagged states at append 28 and zero at 29. The same seed and parity-wall handoff therefore certifies all 8,191 later walls on the finite panel, with no measured colors after row 15 and no wall measurements. At append 28 the whole 13-cut menu needs 11 predicates; at append 29 it needs eight, and this eight-test bank is unique. At append 32 it is still unique and minimal. The exact enumeration at appends 28,29,32 has respectively 714,469,414 attainable bad masks and antichain sizes 251,245,225. At append 29 cut menus 11, 12, and 13 cost 10, 9, and 8 respectively. These are startup lower bounds for the indicated cutoffs, not a claim that seven tests cannot succeed at a later append.

Putting [Riemann's unique cut-10 nine-test bank with mod 11](https://github.com/eliottcassidy2000/math/blob/157766d874957285f787af812175dc58241009f5/research/riemann-gilbreath-cut-ten-wheel-eleven-nine-predicates.md) into the row-15 forward scan also works at append 29 (three flags at 28). This gives a location-versus-modulus tradeoff rather than calling the banks interchangeable.

Extended exact enumeration:

```js
const calc=(N,K)=>{
function primePanel() {
 const marked=[], composite=new Uint8Array(90000);
 for(let p=2;marked.length<8194;p++) if(!composite[p]) {
   marked.push(p); for(let q=p*p;q<composite.length;q+=p) composite[q]=1;
 }
 if(marked.at(-1)!==84053) throw Error("wrong panel");
 return marked.slice(2).map((p,i)=>(p-marked[i+1])/2);
}
const D=15, P=[3,5,7], actual=primePanel();
const step=(old,u)=>{
 const d=[u]; for(let j=0;j<Math.min(old.length,D);j++) d.push(Math.abs(d[j]-old[j]));
 return d;
};

const dat=[[]];for(let i=0;i<66;i++)dat.push(step(dat.at(-1),actual[i]));
function legal(f,n){return f.every((x,j)=>j===0||n===j+1||((x-dat[n][j])&7)===0);}
function hist(p,n){let m=0n;for(let j=0;j<3;j++)if(p!==P[j]&&p%P[j]===0)m|=1n<<BigInt(3*(n-1)+j);return m;}
const M=new Map(),hard=new Map(),early=new Set(),splice=new Map(),prefix=[];
function tail(n,d,bad,rejoin){
 if(n===N)return bad&&(!rejoin||d.every((u,i)=>u===dat[66][i]))?[]:null;
 let mp=rejoin?hard:M,key=n+":"+Number(bad)+":"+String.fromCharCode(...d);
 if(mp.has(key))return mp.get(key);
 let out=null;
 for(let u=dat[n+1][0]&7||8;u<=36;u+=8){
  let f=step(d,u);if(!legal(f,n+1))continue;
  let q=tail(n+1,f,bad||(n<16&&f.at(-1)>1),rejoin);
  if(q!==null){out=[u,...q];break;}
 }
 mp.set(key,out);return out;
}
function rec(n,d,p,bad,m){
 if(n===K){
  const a=tail(n,d,bad,false);if(a===null)return;early.add(m);

  return;
 }
 for(let u=dat[n+1][0]&7||8;u<=36;u+=8){
  let f=step(d,u);if(!legal(f,n+1))continue;
  prefix.push(u);const q=p+2*u;rec(n+1,f,q,bad||f.at(-1)>1||(n<3&&u!==[1,1,2][n]),m|hist(q,n+1));prefix.pop();
 }
}
rec(0,[],3,false,0n);
const weight=x=>{let n=0;for(;x;x&=x-1n)n++;return n;};
function mins(iter){const a=[...iter].sort((a,b)=>weight(a)-weight(b)||(a<b?-1:a>b?1:0)),out=[];for(const m of a)if(!out.some(x=>(x&m)===x))out.push(m);return out;}
function opt(masks){
 if(masks.includes(0n))return {best:null,opts:[]};
 let best=3*K+1,opts=new Set(),visited=new Set();
 function go(s){
  if(visited.has(s))return;visited.add(s);
  const k=weight(s);if(k>best)return;
  const m=masks.find(m=>!(s&m));
  if(m===undefined){if(k<best){opts.clear();best=k;}opts.add(s);return;}
  if(k===best)return;
  for(let j=0;j<3*K;j++)if(m&(1n<<BigInt(j)))go(s|(1n<<BigInt(j)));
 }
 go(0n);return {best,opts:[...opts].sort((a,b)=>a<b?-1:a>b?1:0)};
}
const hi=mins(early),b=opt(hi);
return {bad:early.size,antichain:hi.length,cost:b.best,count:b.opts.length,first:b.opts[0]?.toString()};
};

for (const [n,k] of [[29,11],[29,12],[28,13],[29,13],[32,13]]) console.log(n,k,calc(n,k));
```
