# Anchor 11 tetrahedral height table: exact gap/length tradeoff

Starting with the actual odd primes 3,5,7,11, choose k positive half-gaps for synthetic appends and designate four of the first k-1 appended sites as optionally omitted. In all sixteen masks require every nonterminal append's height to be binary, and the last height to depend only on the number omitted, with table 1,0,0,1,3. This is Erdős's [tetrahedral integer lift](https://github.com/eliottcassidy2000/math/blob/5537230f148f8007221e9d1e6741c3344f67f514/research/erdos-gilbreath-tetrahedral-omission-integer-lifts.md), with no primality requirement on appends.

* At seven appends, cap four on half-gaps is exact (cap three has none). There is one witness at cap four: append 13,21,27,33,37,41,47, marking 13,33,37,41. At cap five there are four tapes.
* An eighth append lowers the minimum half-gap cap to three. There are exactly four tapes at that cap, with the same marked ranks 1,3,4,5. Their common form is 13,19,a,b,c,33,39,45, with middle triple (23,25,27), (23,25,31), (23,27,31), or (25,27,31). Cap two has none for five through nine appends. At nine appends and cap three there is also no witness; the length is exact, not an at-most constraint.
* At five or six appends and cap five, none pass. Through seven appends the mod-15 wheel rules out the entire search box of half-gap cap twelve. This last bound is for the anchor 11, not the known mod-15 witness at anchor 433.

The census visits every gap word and every allowed four-site set. Its quick full-mask terminal rejection is exact because the target requires height three in that mask. It computes with the unscaled odd prime points, producing twice the normalized integer height. Time bounds refer only to these finite boxes.

```js
const run=(function run(cap,K,wheel=1,maxCount=Infinity){
const base=[3,5,7,11],target=[1,0,0,1,3];let init=[];
for(let v of base){let z=[v];for(let x of init)z.push(Math.abs(x-z.at(-1)));init=z;}
let out=[],tests=0;const pop=n=>n.toString(2).replaceAll("0","").length;
const next=(e,p)=>{let z=[p];for(let j=0;j<e.length;j++)z.push(Math.abs(e[j]-z[j]));return z;};
const comb=(i,v,L)=>{if(v.length===4){L.push(v);return;}for(let j=i;j<K-1;j++)comb(j+1,v.concat(j),L);};let marks=[];comb(0,[],marks);
const ms=[15,0,1,2,4,8,3,5,6,9,10,12,7,11,13,14];
const gcd=(a,b)=>b?gcd(b,a%b):a;
function scan(P){if(P.length<K){for(let g=1;g<=cap;g++){let p=(P.at(-1)??11)+2*g;if(gcd(p,wheel)===1)scan(P.concat(p));}return;}
let pass=[];for(let a of marks){let e=init;for(let j=0;j<K;j++)if(!a.includes(j))e=next(e,P[j]);if(e.at(-1)!==6)continue;
let ok=true;for(let m of ms){let e=init;for(let j=0;j<K;j++){let k=a.indexOf(j);if(k>=0&&(m>>k&1))continue;e=next(e,P[j]);if(j<K-1&&e.at(-1)>2){ok=false;break;}}if(!ok||e.at(-1)!==2*target[pop(m)]){ok=false;break;}}
if(ok)pass.push(a);tests++;}
if(pass.length&&out.length<maxCount)out.push([P,pass]);}
scan([]);return [out,tests];
});
for(const [cap,k,w,n] of [
 [3,7,1,0],[4,7,1,1],[5,7,1,4],[3,8,1,4],[3,9,1,0],
 [2,9,1,0],[2,8,1,0],[2,7,1,0],[2,6,1,0],[2,5,1,0],
 [5,5,1,0],[5,6,1,0],[12,5,15,0],[12,6,15,0],[12,7,15,0]
]) {const [a]=run(cap,k,w);if(a.length!==n)throw Error([cap,k,w,n,a.length]);}
```

Nothing here shows that entire consecutive-prime trajectories can realize the tetrahedral table; in particular, the witnesses use composites. It supplies two smaller exact controls for any proposed shape obstruction beyond parity.
