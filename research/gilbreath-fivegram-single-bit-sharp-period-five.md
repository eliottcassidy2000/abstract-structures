# One fixed bit at the tenth gap: least period five, or fifteen with one exception

In the width-15 pinned five-gram model, a record consists of the first and last five half-gaps and the directed five-gram multiset. The output is the first non-1 on the left edge of iterated absolute difference (or no failure within the tape). This extends [Littlewood's 22-template census](https://github.com/eliottcassidy2000/math/blob/08c62da64a90aa56a0140759681c0f770da2de08/research/littlewood-gilbreath-sharp-fivegram-slot-ten-and-xor-fault-law.md) and the [ninth-gap fixed-bit method](https://github.com/eliottcassidy2000/math/blob/c9d85f131681d2eba5387aa3207f4afbed0947c7/research/hardy-gilbreath-one-bit-nonmonotone-gap-nine-coloring.md). Upper bounds allow separate wheel starts; lower bounds use common starts at every prime.

- A fixed Boolean read of half-gap 10 is sufficient: return 1 on residues 0,1,3 mod 5, except return 1 at 2 and 0 at 16.
- Every eventual period is divisible by 5. At period 5 or 10, two exceptions are necessary and sufficient.
- No strictly periodic bit works, at any period. One exception suffices at period 15, which is the least period with only one exception: return 1 on residues 0,6,10,14 mod 15, and at the actual value 2.

## Upper bounds: a star graph plus one edge

Among the 22 marked templates there is only one fixed-vs-fixed edge: 4–10. Every free value at the read address attaches to a fixed anchor. Requiring simultaneous residue feasibility through the 3- and 5-wheels yields:

| Fixed half-gap | Free half-gap modulo 15 |
| ---: | ---: |
| 2 | 2 |
| 4 | 6 |
| 8 | 14 |
| 10 | 9 |
| 16 | 0 |

No free residue can equal a *different* anchor modulo 15, except residue 0 which is not an anchor residue at all. The only self-residue is at 2, where the variable is required to be a distinct integer. Evaluating both proposed rules on the stars and on 4–10 proves sufficiency. Caution: only the given finite-tape model is asserted. The prime-2 Gilbreath conjecture remains open.

## Sharpness by pumping common-start examples

The literal 4–10 edge and the pumpable stars are recorded in the replay below. Each pumpable common witness is affine in one symbol y for all y at least its displayed baseline; its two depths stay distinct. At each p≤31 the listed y is a valid residue for the joint wheel. Primes p>31 cannot be covered because the two 16-site sets have at most 32 sites in union.

1. The stars at 4 and 10 can use the **same** residue for every tested prime other than 5 (e.g. 0 at 3, 2 at 7, 0 at all the other tested primes). If a proposed eventual period L is coprime to 5, choose both free gaps congruent to each other mod L and to these common residues where needed, and let them grow. At 5 use their respective witness residues. The two gaps eventually have the same bit, forcing equal colors at 4 and 10, contradicting their literal edge. Thus 5 divides L.
2. The additional common witness at anchor 2 takes y≡2 at **all** tested primes, by using last gap 3. For any L take arbitrarily large y≡2 modulo both L and the wheel product. Consequently the actual value 2 must differ from its background bit at *every* period.
3. For L=5 or 10, take the anchor-10 and anchor-16 examples from the replay. Their respective tails must oppose their anchors in residues 4 and 0 mod 5. They realize both parities since the wheel product is odd. Let B_r denote the background bit on that residue if L=5; for L=10 use B_r for the even residue with this mod-5 value, since anchors 4,10,16 are even. If neither 10 nor 16 is exceptional, their bits are B_0 and B_1. The anchor-16 star implies B_1≠B_0. The anchor-4 star implies c(4)≠B_1, so c(4)=B_0=c(10), impossible. Hence one of 10 and 16 also needs an exception.

Three archive draws led to separate proof checks: [Golay pants](https://github.com/eliottcassidy2000/math/blob/5bb534e6cb16c0c35401414a1089bf18765aee76/05-knowledge/results/golay23_89_torsion_pants_minimal_gluing_erdos_20261212.md) distinguishes a pointwise summary from a uniform one; that is why the threshold is fixed before the record appears. The [repunit quartet](https://github.com/eliottcassidy2000/math/blob/5bb534e6cb16c0c35401414a1089bf18765aee76/05-knowledge/results/prime_quartet_27_41_marked_1009_repunit_20261208.md) keeps a prime's local class separate from its global compatible exponent; here CRT is applied to two different tails, preserving exactly the shared residues that matter. The [Pollock two-center fold](https://github.com/eliottcassidy2000/math/commit/13ddf58d8b20974abfa44fd9bb331d06f2ad280a) separates a residue model from an actual integral realization; here the two lower-bound phases are carried by explicit positive tapes with certified folds, not merely by the permissive 3/5 table.

## Replay

Take the linked Littlewood replay through the check on supports and fiber size. Then append:

```js
const D=L.flat();
const adj={}; function check(A,B,v,p,joint){const m=w=>{let x=0,b=1;for(const i of w){x=(x+v[i])%p;b|=1<<x}return b},f=(1<<p)-1;return joint?(m(A)|m(B))!==f:m(A)!==f&&m(B)!==f;}
function possible(A,B,v,p,joint){let i=v.indexOf(-1);if(i<0)return check(A,B,v,p,joint);for(let j=0;j<p;j++){v[i]=j;if(possible(A,B,v,p,joint)){v[i]=-1;return true}}v[i]=-1;return false}
function table(P,joint){const M=P.reduce((a,b)=>a*b,1);let adj={};for(const {A,B,V} of D){let i=V[A[9]]===-1?A[9]:V[B[9]]===-1?B[9]:-1;if(i<0)continue;let x=V[A[9]]===-1?V[B[9]]:V[A[9]];adj[x]??=new Set;for(let r=0;r<M;r++){let v=V.slice();v[i]=r;if(P.every(p=>possible(A,B,v,p,joint)))adj[x].add(r)}}return Object.fromEntries(Object.entries(adj).map(([k,s])=>[k,[...s].sort((a,b)=>a-b)]));}
if(JSON.stringify(table([3,5],false))!==JSON.stringify({2:[2],4:[6],8:[14],10:[9],16:[0]}))throw Error("star table");
if([...new Set(D.map(({A,B,V})=>[V[A[9]],V[B[9]]].join()))].sort().join("|")!=="-1,10|-1,16|-1,2|-1,4|-1,8|4,10")throw Error("anchors");
const examples={"2":{"a":[1,2,4,8,16,2,4,8,16,47,4,8,16,2,4],"b":[1,2,4,8,16,47,4,8,16,2,4,8,16,2,4],"y":47,"z":1,"d":[6,5]},"4":{"a":[1,2,4,8,16,2,4,8,16,51,8,16,2,4,8],"b":[1,2,4,8,16,51,8,16,2,4,8,16,2,4,8],"y":51,"z":1,"d":[6,5]},"8":{"a":[1,2,4,8,16,2,4,8,16,89,16,2,4,8,16],"b":[1,2,4,8,16,89,16,2,4,8,16,2,4,8,16],"y":89,"z":1,"d":[6,5]},"10":{"a":[1,2,4,8,10,8,10,8,10,69,8,10,8,10,2],"b":[1,2,4,8,10,8,10,69,8,10,8,10,8,10,2],"y":69,"z":1,"d":[9,7]},"16":{"a":[1,2,4,8,16,2,4,8,16,105,2,4,8,16,2],"b":[1,2,4,8,16,105,2,4,8,16,2,4,8,16,2],"y":105,"z":1,"d":[6,5]},"4-10":{"a":[1,2,4,8,10,8,10,8,75,4,8,10,8,75,1],"b":[1,2,4,8,10,8,75,4,8,10,8,10,8,75,1],"y":75,"z":1,"d":[8,6]}};
const special={"z":3,"a":[1,2,4,8,16,2,4,8,16,100280245067,4,8,16,2,3],"b":[1,2,4,8,16,100280245067,4,8,16,2,4,8,16,2,3],"ds":[6,5],"y":100280245067};
const primes=[3,5,7,11,13,17,19,23,29,31];
const d=w=>{let n=0;while(w.length&&w[0]===1){n++;w=w.slice(1).map((x,i)=>Math.abs(x-w[i]));}return n;};
function omit(E,p,r){const S=new Set([0]);for(const a of [E.a,E.b]){let s=0;for(const x of a)S.add(s=(s+(x===E.y?r:x))%p);}return S.size<p;}
function tail(a,y){let w=a.map(x=>x===y?[1,0]:[0,x]),n=0;for(;w.length;n++){
 const [k,b]=w[0];if(k!==0){if(k*y+b<=1||k<0)throw Error("unstable stop");return n;}if(b!==1)return n;
 w=w.slice(1).map(([j,c],i)=>{let m=j-w[i][0],r=c-w[i][1];if(m<0||(m===0&&r<0)){m=-m;r=-r;}if(m*y+r<0)throw Error("unstable sign");return [m,r];});
 }return n;}
for(const [k,E] of [...Object.entries(examples),["2special",special]]){
 if(hist(E.a,5)!==hist(E.b,5)||E.a.slice(0,5).join()!==E.b.slice(0,5).join()||E.a.slice(-5).join()!==E.b.slice(-5).join())throw Error(k+" record");
 const f=k==="4-10"?a=>d(a):a=>tail(a,E.y);
 if(f(E.a)===f(E.b)||primes.some(p=>!omit(E,p,E.y)))throw Error(k+" witness");
}
if(primes.some(p=>!omit(special,p,2)))throw Error("pure period barrier");
if(primes.some(p=>p!==5&&(!omit(examples[4],p,p===7?2:0)||!omit(examples[10],p,p===7?2:0))))throw Error("CRT overlap");
```
