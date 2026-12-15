# A two-arc Hamilton read, and a 100-gap that toothpick caps cannot make

## A reflected pair of probes reads the whole switch square

On the transitive order 1,2,3,4 control the arcs 13 and 24 by bits a,b. The four corner types are transitive, a triangle with a sink, a triangle with a source, and strongly connected. Their Hamiltonian path counts H are 1,3,3,5. This is the good face from the [four-vertex classification](https://github.com/eliottcassidy2000/math/blob/b93f727d470f8e70231391d82a0b0918a31d34e2/research/four-tournament-two-arc-selectors-paley-19-163.md). For a quick uniqueness proof, choose the transitive corner. A consecutive reversal repeats its type, so only arcs 13,14,24 could be controlled. Both overlapping choices (13,14) and (14,24) repeat the strong class. The pair (13,24) works.

Adjoin a transitive chain U of m positive length. In the right probe R, U beats only vertex 4 of the original board and loses to the other three. For the left probe L take the reflected converse: U loses only to vertex 1 of the original board. Write x=2^m.

| (a,b) | H | R | L |
|:--|--:|--:|--:|
| 00 | 1 | 1 | 1 |
| 10 | 3 | 3 | 2x+1 |
| 01 | 3 | 2x+1 | 3 |
| 11 | 5 | 3x+3 | 3x+3 |

A Hamilton path can have at most two U-runs in the right probe because an exiting U-run must land at 4; the other run, if any, is terminal. Order the four original vertices; each used gap (including endpoint gaps) takes one nonempty run. The valid one-gap counts in the four corners are (1,3,5,9); the valid two-gap counts are (0,0,2,3). The former get the whole chain, the latter get two nonempty ordered subsets each internally listed in increasing order, for 2^m−2 choices. The short gap check and an independent Hamilton DP are in the replay.

Consequently the antisymmetric read is exactly R−L=(2x−2)(b−a). The checkerboard read is exactly
`[2(R+L)−(2+3x)H+4x−2]/x = (−1)^(a+b)`.
The three scalar expectations of H,R,L determine an arbitrary distribution on the four states, because they recover E[a+b], E[b−a], and E[(-1)^(a+b)]. Three scalar means are necessary in general by dimension. This realizes both a named contrast and an XOR contrast by actual Hamilton path counts. It does not infer the distribution of the matching walk from that of a tournament. If a marked matching return is *encoded* via its retained-partner bit in the XOR, this linear read retains the excursion signal exactly; the [nine-clock law](https://github.com/eliottcassidy2000/math/blob/f03d960be8f102ba4824e4b5216936c41bc34be7/research/paley-nine-mixed-excursion-exact-partner-return.md) supplies that signal.

## There is a prime 100-gap on seven vertices

With zero-based labels use the out-neighbor masks **[110,124,72,16,37,76,24]**. Freeze everything except arcs 02 and 13. In the same corner order the Hamilton counts are **37,67,89,137**, all prime; the double reversal is +100, or −100 in reverse. A fixed transitive core has 512 exterior completions on six vertices and 32,768 on seven. Exact DP gives maximum 45 on the entire six-vertex good-face family, and exactly **12** labeled exterior completions with four prime corners and an opposite-corner 100-gap at order seven. In all 12 the four counts, as a multiset, are the same four primes. Order seven is thus minimal *for this marked selector problem*. Smaller orders embed by appending fixed sinks. This does not settle absolute placement in [Chan–Pak](https://www.math.ucla.edu/~pak/papers/DominoPermanent16.pdf#page=17).

## Why the older toothpick cap cannot do the same thing

For fixed nonempty seed X the [archived toothpick cap](https://github.com/eliottcassidy2000/math/blob/1012d303da922e928782ea34cf999cf312f9862c/05-knowledge/results/chanpak_waves_20261113/scripts/w57_toothpick.py) is the cyclic join of TT_k, X and one vertex. Its path-count ray is `2h + (2^k−1)D`, k≥1, where h=H(X), D=F2(X)−h and F2(X) sums H(S)H(X−S) over ordered cuts (including empty sides). This follows by listing the cyclic runs of modules: a block can split only if the singleton sits between its visits, so there are at most two runs in each nonsingleton block. As complementary cuts contribute in pairs, D is odd (Rédei parity); each nonempty induced tournament has a path, hence D≥2^n−1 for n=|X|.

A +100 move in a fixed ray would require
`100 = 2^i(2^(j−i)−1)D`.
Oddness forces i=2, and the only Mersenne divisor of 25 is 1, so j=3 and D=25. The size bound rules out n≥5. For n=1,2,3,4 the respective D sets are {1}, {3}, {7,9}, {15,21,27}; none works. Thus **no seed admits a 100-gap along the old one-parameter toothpick cap**, although two marked arcs do. This excludes changing only k, not a change of the seed or a coupled doubling.

The discriminants' magnitudes **19 and 163** also cannot serve as the two exact count targets on the same fixed-cap ray: their difference 144 forces i=4 and the Mersenne divisor of 9 to be 1 or 3. Then D=9 or 3, making the first count at least 15·3+2>19. This is separate from their CM roles. For d=19,163 the classical j values are −96³ and −640320³. Writing Q=e^(π√d), the signed nome is q=−1/Q, so j=q^(−1)+744+196884q+… yields Q=C³+744−196884/Q+O(Q^(−2)), with C=96 or 640320. This is the mechanism behind the near-integer π approximations, not the signed geometric average of the nine-clock. The η^(−2) leading power q^(−1/12) is also a different quantity. See [Ramanujan's paper](https://ramanujan.sirinudi.org/Volumes/published/ram06.html) and the [CM archive check](https://github.com/eliottcassidy2000/math/blob/c42f14f379eef85a28a30b89f17155387429c78d/05-knowledge/results/ramanujan_heegner7_trivial_cycle_20261006.md), which also records that both 19 and 163 divide the Chudnovsky linear coefficient.

## An infinite matched toothpick family

On a transitive n-chain choose a matching of length-two chords, j to j+2. Reverse any submatching. Each selected chord creates exactly one cyclic triangle: a matching prevents a triangle from carrying two reversed edges. The active triangles overlap only when the selected starts differ by one (difference two would reuse a switch endpoint). The overlapping components are either single triangles or the strong four-vertex corner above. All other vertices are singleton components and orientations between successive components go forward. Thus H is exactly 3^s·5^d where s is the number of isolated active starts and d the number of adjacent active pairs. The largest number of independent switches of this form is floor(n/2)−[n≡2 mod 4], by maximum matchings on the two parity paths. This is a recursively extendible local count family, not an assertion about the classical planar toothpick sequence or arbitrary Hamilton-count prime density.

## Replay

```js
const assert=b=>{if(!b)throw Error('certificate mismatch')};
const seq=n=>[...Array(n).keys()];
const trans=n=>seq(n).map(i=>seq(n).reduce((s,j)=>j>i?s|1<<j:s,0));
function table(O){
 const n=O.length,M=1<<n,d=new Int32Array(n*M),t=new Int32Array(M);
 t[0]=1;for(let i=0;i<n;i++)d[n*(1<<i)+i]=1;
 for(let S=1;S<M;S++)for(let z=S;z;){
  const b=z&-z,i=31-Math.clz32(b),v=d[n*S+i];z^=b;
  t[S]+=v;if(!v)continue;
  for(let j=O[i]&~S;j;){const w=j&-j;j^=w;d[n*(S|w)+31-Math.clz32(w)]+=v}
 }
 return t;
}
const h=O=>table(O).at(-1);
function face(O,fn=h){
 const flip=(i,j)=>{O[i]^=1<<j;O[j]^=1<<i};
 const a=fn(O);flip(0,2);const b=fn(O);flip(1,3);const d=fn(O);flip(0,2);
 const c=fn(O);flip(1,3);return [a,b,c,d];
}
function ext(n,start,f){
 const edge=[];for(let i=0;i<n;i++)for(let j=Math.max(i+1,start);j<n;j++)edge.push([i,j]);
 for(let mask=0;mask<1<<edge.length;mask++){
  const O=seq(n).map(i=>i<start?trans(start)[i]:0);
  edge.forEach(([u,v],i)=>{if(mask>>i&1)O[u]|=1<<v;else O[v]|=1<<u;});
  f(O);
 }
}
const eq=(a,b)=>a.join(',')===b.join(',');
for(let m=1;m<=6;m++){
 const x=2**m,n=m+4,R=trans(n),L=trans(n);
 for(let j=4;j<n;j++){R[3]^=1<<j;R[j]^=1<<3;for(let i=1;i<=3;i++){L[i]^=1<<j;L[j]^=1<<i;}}
 assert(eq(face(R),[1,3,2*x+1,3*x+3]));assert(eq(face(L),[1,2*x+1,3,3*x+3]));
}
const P=[];function perm(a,w=[]){if(!a.length)P.push(w);for(const i of a)perm(a.filter(j=>j!==i),[...w,i]);}
perm(seq(4));
const coeff=face(trans(4),O=>{
 let A=0,B=0;
 for(const w of P)for(const cut of [0,1,2,3,4]){
  if(cut<4&&w[cut]!==3 || cut>0&&w[cut-1]===3)continue;
  if(!w.slice(1).every((v,i)=>i+1===cut||(O[w[i]]>>v&1)))continue;
  A++;if(cut<4&&w[3]!==3)B++;
 }
 return [A,B].join('/');
});
assert(eq(coeff,['1/0','3/0','5/2','9/3']));
const prime=n=>{if(n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true};
let mx=0,cnt=0;
ext(6,4,O=>{mx=Math.max(mx,...face(O))});assert(mx===45);
ext(7,4,O=>{const a=face(O);if(a.every(prime)&&(Math.abs(a[0]-a[3])===100||Math.abs(a[1]-a[2])===100)){
 cnt++;assert(eq([...a].sort((x,y)=>x-y),[37,67,89,137]));
}});
assert(cnt===12&&eq(face([110,124,72,16,37,76,24]),[37,67,89,137]));
for(const [i,expected] of [[1,[1]],[2,[3]],[3,[7,9]],[4,[15,21,27]]]){
 const s=new Set();ext(i,0,O=>{const t=table(O),m=t.length-1;s.add(t.reduce((a,v,j)=>a+v*t[m^j],-t[m]));});
 assert(eq([...s].sort((a,b)=>a-b),expected));
}
```

Archive transfers: the toothpick cap retains its ordered two-path cover; the CM binary-visibility work has a genuine arithmetic loss of information when 2 is inert, not a mere count coincidence; and the [shared Chan–Pak phases below 100](https://github.com/eliottcassidy2000/math/blob/e4d42b60853a410cc9c4f3b4070880ff088c158c/05-knowledge/results/ramanujan_chanpak_all_primes_below_100_joint_lifts_20261211.md) retain high digits above a fixed base phase, which does not promise any of the exact Hamilton counts here.
