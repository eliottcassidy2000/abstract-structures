# The first mixed Gilbreath quadruple needs a common 131-fence

Take [Hadamard's uniquely nearest jointly admissible mixed quadruple](https://github.com/eliottcassidy2000/math/blob/ae9d716773406cdbea59182b58d98dfc6cded47d/research/hadamard-gilbreath-mixed-four-way-obstruction.md), the fixed marked blocks A,A,c,c translated by 0, 219969569820, 270150898386, and 387720840876. Each of these blocks prescribes prime marks and intervening composite holes. A B-fence here means **one** residue per prime through B, shared by all four blocks, avoiding every marked position and guarding every unmarked interior position. We work with starts above the tested prime cutoff, so all the guards would be proper divisors. Admissibility of the marks alone is weaker.

- Eighteen primes have a forced residue and cover all but 14 holes. Keep all four blocks' marks fixed. Requiring only three blocks' holes, the least caps are 107, 113, 113, and 127 in the order 123, 124, 134, 234.
- Requiring all four blocks' holes, no common phase works at 127. At 131 exactly **192** residue classes modulo 131# close the fence. Each uses twelve additional primes on the 14 holes; both the number of phases and the count of primes refer to this fixed quadruple, not a search over all distances.
- The least positive phase representative is 993011203696224614870133874856444064316093319881. Among the first 4096 lifts of each of the 192 phase classes, all **786,432** candidate starts have a proper marked divisor through 181. Thus this model rules out the landmark quadruple below 4096·131# *when all its holes have divisors through 131*. Larger guards and all other configurations are outside the claim. The [all-phase bounded test for the individual long tape](https://github.com/eliottcassidy2000/math/blob/a5d91606bdbcc977f6c079f57b86d79c1937c99d/research/littlewood-gilbreath-span294-all-phase-exclusion-through-10e24.md) is independent and has no fence assumption.

The finite computation counts unions of guarded holes. For an independent count, inclusion–exclusion over the 14 holes multiplies the number of safe residues at each prime avoiding a chosen subset of guards. The two counts agree at 127 and 131. For the lift screen one can replay each separate divisibility congruence modulo p with k as the lift index; the last active prime is 181.

```js
const X=[[0,10,12,16,18,28,30,36,40,42,46,52,60,66,72,78,88,96,100,106,112,120,130,138,148,156,166,168,178,186,196,198,208,210,220,228,238,240,250,252,256,262,270,276,280,282,292],[0,4,10,12,16,24,34,40,46,52,60,70,72,82,90,96,100,102,112,114,124,132,142,150,154,156,160,166,172,180,184,186,192,202,210,216,222,226,234,244,250,256,264,270,276,286,294]]; // from the pinned mixed-tape source
const blocks=[X[0],X[0],X[1],X[1]], h=[0,219969569820,270150898386,387720840876];
const H=blocks.flatMap((b,i)=>Array.from({length:b.at(-1)-1},(_,j)=>j+1)
                       .filter(j=>!b.includes(j)).map(j=>[i,h[i]+j]));
const A=blocks.flatMap((b,i)=>b.map(j=>h[i]+j));
const P=Array.from({length:180},(_,i)=>i+2).filter(p=>{
  for(let d=2;d*d<=p;d++) if(p%d===0)return false;return true;
});
const J=P.indexOf(131)+1;
const R=P.map(p=>{
 const ban=new Set(A.map(x=>(p-x%p)%p));
 return Array.from({length:p},(_,r)=>r).filter(r=>!ban.has(r));
});
const U=H.filter(([,x])=>P.slice(0,J).every((p,i)=>R[i].length!==1||(x+R[i][0])%p));
if(U.length!==14)throw Error("holes");
const N=1<<U.length,F=N-1, D=R.map((rs,i)=>rs.map(r=>[r,U.reduce((z,[,x],k)=>z|((x+r)%P[i]===0?1<<k:0),0)]));
const G=[7,11,13,14,15].map(a=>U.reduce((z,[i],k)=>z|((a>>i&1)?1<<k:0),0));
let S=new Set([0]), C=Array(5).fill(0), E=Array(N).fill(1n);
for(let i=0;i<J;i++){
 const Z=new Set, hist=new Uint16Array(N);
 for(const [,b] of D[i]){hist[b]++;for(const s of S)Z.add(s|b);}
 S=Z;
 for(let g=0;g<G.length;g++)if(!C[g]&&[...S].some(s=>(s&G[g])===G[g]))C[g]=P[i];
 for(let b=1;b<N;b<<=1)for(let s=0;s<N;s++)if(s&b)hist[s]+=hist[s^b];
 for(let s=0;s<N;s++)E[s]*=BigInt(hist[F^s]);
 if(P[i]>=127){
  let n=0n;for(let s=0;s<N;s++)n+=(s.toString(2).replace(/0/g,"").length&1)?-E[s]:E[s];
  if(n!==(P[i]===127?0n:192n))throw Error("IE");
 }
}
if(String(C)!=="107,113,113,127,131")throw Error("cutoff");
const can=Array(J+1);can[J]=new Uint8Array(N);can[J][0]=1;
for(let i=J-1;i>=0;i--){
 const t=new Uint8Array(N);
 for(let s=0;s<N;s++)if(can[i+1][s])for(const [,b] of D[i])t[s|b]=1;
 for(let b=1;b<N;b<<=1)for(let s=0;s<N;s++)if(!(s&b))t[s]|=t[s|b];
 can[i]=t;
}
let M=[1n], roots=[];
for(const p of P.slice(0,J))M.push(M.at(-1)*BigInt(p));
function crt(i,s,x,c){
 if(i===J){if(s!==F||c!==12)throw Error("phase");roots.push(x);return;}
 const p=P[i],b=BigInt(p),d=Number(M[i]%b);
 for(const [r,z] of D[i])if(can[i+1][F^(s|z)]){
  let k=0,y=Number(x%b);while(y!==r){k++;y=(y+d)%p;}
  crt(i+1,s|z,x+BigInt(k)*M[i],c+(z!==0));
 }
}
crt(0,0,0n,0);roots.sort((x,y)=>x<y?-1:1);
if(roots.length!==192||roots[0]!==993011203696224614870133874856444064316093319881n)throw Error("minimum phase");
let cap=0;
for(const x of roots){
 const K=4096, alive=new Uint8Array(K).fill(1);let count=K;
 for(const p of P.slice(J)){
  const b=BigInt(p),v=Number(x%b),d=Number(M[J]%b);
  let u=1;while(u*d%p!==1)u++;
  for(const m of new Set(A.map(t=>t%p)))
   for(let k=(2*p-v-m)*u%p;k<K;k+=p)if(alive[k]){alive[k]=0;count--;}
  if(!count){cap=Math.max(cap,p);break;}
 }
 if(count)throw Error("survivor");
}
if(cap!==181)throw Error("last guard");
```

**Three archive transfers.**
- [March circulant tournament spectrum](https://github.com/eliottcassidy2000/math/blob/14ee6159bc91fa426c6c912d73ef6dc8f1d9f6b9/01-canon/theorems/THM-133-spectral-ocf-chain.md): pairing opposite characters pins an otherwise varying real part. Here a saturated mark complement pins a shared phase at particular primes. Use only the elementary real-part observation from the archive, not its cycle-count claims.
- [August normalized Pell two-cube sieve](https://github.com/eliottcassidy2000/math/blob/c2bcda5f310e7c09e35917ae6d526d45a070ac91/01-canon/theorems/THM-3858-negative-pell-normalized-three-adic-two-cube-address-sieve.md): distinguish exact local exclusions after removing forced data from an unrestricted global lifting claim. The 14-hole residual is an exact compression for this bounded fence, not evidence of simultaneous primality.
- [November coloured-clique attachment carriers](https://github.com/eliottcassidy2000/math/blob/6a47c3bac4b6404f0236835ee543ff905af268e8/05-knowledge/results/chart_clique_norm_20261103/CLIQUE_CARRIER.md): named flags can be isolated while an aggregate omits their placement. In the fence replay the labels retain which block owns each hole; the difference between the triple and quadruple tests cannot be recovered merely from the number of holes covered.

Tape arrays are taken from [the six-type mixed-tape construction](https://github.com/eliottcassidy2000/math/blob/368ac42cbf0ee989283d9a1e1cafa7f90cff1189/research/weil-gilbreath-mixed-span-frontier-prime-wheel-hypergraph.md).
