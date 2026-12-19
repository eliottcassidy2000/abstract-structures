# Exact fixed-length window counts for every Rule 150 seed

The [sliding dyadic window result](https://github.com/eliottcassidy2000/math/blob/800a138481ce45265cda281ea7036a9f09386e9f/research/gauss-rule150-exact-center-discrepancy.md) extends to every window length, but for non-dyadic lengths the exact count spectrum can have holes even at a fixed starting residue. For the fair seed {1,2,3,5}, a length-45 window starting at a time congruent to 3 modulo 8 contains **19, 22, or 25 ones, and no other number**.

## Joint endpoint clock recursion

Write the center at time Mq+r as A_r XOR B_r g(q), where M is dyadic and greater than the fixed seed radius, and g(q)=v₂(q+1) mod 2. This is the [Rule 150 residue decomposition](https://github.com/eliottcassidy2000/abstract-structures/blob/ebdebb4926d2ecb44e0004b1894abc2b1e587c3d/abstract-concepts/rule150-stationary-center-aperiodicity-and-exact-balance.md). Put E(q)=3Σ_{t<q}g(t)−q. Track the three pieces jointly:

    P(h) = {(g(q), g(q+h), E(q+h)−E(q)): q≥0}.

P(0) consists of (0,0,0) and (1,1,0). P(1) consists of (0,0,−1), (0,1,−1), and (1,0,2), attained at q=2,0,1; no adjacent ones exist because g vanishes on even q. For h≥2 split q=2v+a, a∈{0,1}, and write q+h=2(v+k)+b, with k=floor((h+a)/2), b=(h+a) mod 2. For each (x,y,d) in P(k) insert exactly

    (a(1−x), b(1−y), −d+a−b)

into P(h). This is reversible at the level of witnesses: each shorter triple is realized by some v, and then q=2v+a realizes its image. The identity follows from g(2v)=0, g(2v+1)=1−g(v), and E(2v+a)=−E(v)−a.

For a time window of length L starting at residue r, take h=floor((r+L)/M) and r'=(r+L) mod M. Let p_j=Σ_{i<j}A_i and c_j=Σ_{i<j}(1−2A_i)B_i. For each triple (x,y,d) the number of ones is exactly

    h p_M + c_M(h+d)/3 + p_r'−p_r + c_r' y−c_r x.

This produces the exact spectrum for any starting residue. Each recursion level needs at most two neighboring h-values, and the discrepancy coordinates in each profile have O(log(h+2)) range by the recursion. There is no need for a cutoff on the allowed start times.

For aligned windows the unmarked period-doubling count takes an interval of integer values, since sliding by one changes that count by at most one. The holes above appear only after conditioning on the finer start position and incorporating the two partial-block readings. This relates to the established [abelian complexity of the period-doubling word](https://orbi.uliege.be/bitstream/2268/191701/1/Parreau_Rigo_Rowland_Vandomme_JM2014.pdf): the refinement here retains both endpoint bits for the Rule 150 transfer, not just the coarse count. This is a finite-seed additive result, not a statement about Rule 30 or primes.

## Replay

The replay compares 12,336 seed/length/residue combinations against all starts available within 16,384 ticks, in addition to the infinite recursion proof.

~~~js
function scan(W){
 let M=1;while(M<=W)M*=2;
 const A=[],B=[];let q=1n<<BigInt(M);
 for(let r=0;r<M;r++){
  let a=0,b=0;for(let j=1;j<=W;j++){
   a|=Number((q>>BigInt(M+j))&1n)<<(j-1);
   b|=Number((q>>BigInt(2*M-j))&1n)<<(j-1);
  }
  A.push(a);B.push(b);
  q=(q<<1n)^q^(q>>1n);
 }
 return [M,A,B];
}
const par=x=>{let q=0;while(x){q^=1;x&=x-1;}return q;};

const k0=()=>Array.from({length:4},()=>new Set());
const memo=new Map();
function profile(h){
 if(memo.has(h))return memo.get(h);
 const R=k0();
 if(h===0){R[0].add(0);R[3].add(0);}
 else if(h===1){R[0].add(-1);R[1].add(-1);R[2].add(2);}
 else for(let a=0;a<2;a++){
  const b=(h+a)%2,P=profile(Math.floor((h+a)/2));
  for(let s=0;s<4;s++){
   const x=a?1-(s>>1):0,y=b?1-(s&1):0;
   for (const d of P[s])R[2*x+y].add(-d+a-b);
  }
 }
 memo.set(h,R);return R;
}
function windows(mask,L,r){
 const [M,A,B]=scan(5),p=[0],c=[0];
 for(let i=0;i<M;i++){
  const a=par(mask&A[i]), b=par(mask&B[i]);
  p.push(p[i]+a); c.push(c[i]+(1-2*a)*b);
 }
 const rr=(r+L)%M,h=Math.floor((r+L)/M),out=new Set();
 for(let s=0;s<4;s++)for(const d of profile(h)[s]){
  const v=c[M]*d+3*(p[rr]-p[r]+c[rr]*(s&1)-c[r]*(s>>1));
  out.add(2*v+(6*p[M]+2*c[M])*h); // 6 times the window count
 }
 return [...out].sort((a,b)=>a-b);
}
function test(){
 const [M,A,B]=scan(5);let checks=0;
 for(const x of [19,23,25,26,29,30]){
  const U=[0];
  for(let t=0;t<16384;t++){
   let q=(t>>3)+1,g=0;while(!(q&1)){q>>=1;g^=1;}
   U.push(U.at(-1)+(par(x&A[t&7])^(par(x&B[t&7])*g)));
  }
  for(let L=1;L<=257;L++)for(let r=0;r<8;r++){
   let actual=new Set();
   for(let t=r;t+L<U.length;t+=8)actual.add(6*(U[t+L]-U[t]));
   if(JSON.stringify([...actual].sort((a,b)=>a-b))!==JSON.stringify(windows(x,L,r)))throw Error([x,L,r]);
   checks++;
  }
 }
 return checks;
}

console.log(test(),windows(23,45,3).map(z=>z/6));
~~~
