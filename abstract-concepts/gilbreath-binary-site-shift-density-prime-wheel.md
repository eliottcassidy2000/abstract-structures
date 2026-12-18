# The binary-site prime-wheel shift density has the forced-prime rate

For fixed nonconstant binary word S of power-of-two period P and fixed integer c>0, consider the candidate sites 2Ai+2c(S_i−S_0), 0<=i<N, with A>c. [The first-hit calculation](https://github.com/eliottcassidy2000/abstract-structures/blob/4c4de68f4967111587eca54fcbaac3b2b848872d/abstract-concepts/gilbreath-binary-site-prime-wheel-exact-height-divisor.md) identifies the product M_N of odd primes forced to divide A. Here we count all admissible residues of A, and show that the unforced primes do not change the leading exponential density over a complete CRT period.

## Exact residue count, without scanning p candidate shifts

At odd p not dividing c, the zero shift always works. For nonzero A write t=c/A mod p; this is a bijection on the nonzero residues. Put F_b(r)=first index of color b in class r mod p, and B_b={r in [0,p−1]: F_b(r)>=N}. The nonzero successful t are exactly (B_0−B_1) minus zero, modulo p: an omitted residue must be absent from the zero sites as it stands, and from the one sites after shifting back by t. Count the union of differences, not pairs of witnesses.

For each phase a mod P and color b let j_b(a) be the first nonnegative j with S_(a+jp)=b. On that phase F_b(r)=r+p j_b(a). So B_b is a union of at most P step-P progressions formed by clipping [max(0,N−p j_b(a)),p−1] to its phase. The difference of two nonempty step-P progressions is a single step-P progression with extreme endpoints given by subtraction. Cut each difference at zero and fold negatives by adding p, discarding zero. This gives at most 2P² progressions; merge intervals in each phase after dividing by P to count the union. Include the zero shift. This takes a number of arithmetic operations depending on P, not on the size of p. At p dividing c, all residues work if N<p and only zero otherwise, since the sites modulo p are an ordinary progression. For p>N the wheel is automatic. Parity imposes no condition.

## The leftover logarithmic cost is sublinear

Let d_N be the natural density of admissible integers A over a complete period, equivalently the CRT product of local fractions. Then
`−log d_N = log M_N + o(N)`.
In particular for every fixed even-depth binomial word the result is d_N=exp(−N/2+o(N)). It also applies to the [improved fixed depth-four word](https://github.com/eliottcassidy2000/math/blob/04b510ac6e6383a0106244a5ce81b7a97425d1c0/research/ramanujan-gilbreath-binary-plateau-optimal-phase-and-logarithmic-wheel-price.md), with exponent −N/3+o(N). These are fractions in a full CRT period, **not** estimates for its smallest representative.

Proof: each forced prime contributes exactly log p. At p>=P not dividing c, write K=1+min(R_0,R_1) as in the first-hit calculation, determined by p mod P. One phase for each B_b has delay at least (K−1)p, and contributes at least min(p,pK−N)/P−1 points whenever pK>N. If p is unforced both B_b are nonempty. Fixing a point on either side shows that the difference set has size at least the cardinality of the other side, before possibly discarding zero. Adding the always-allowed zero shift offsets that loss. Thus for unforced p with pK>= (1+δ)N, where δ is fixed in (0,1), the local fraction is at least δ/(2P) for N large. All such primes cost O_(P,δ)(N/log N) in total by the prime number theorem. All other sufficiently large unforced primes lie in finitely many intervals (N/K,(1+δ)N/K), because the local first-hit ceiling is less than pK. The prime number theorem bounds their total number by O_P(δ N/log N) as N grows with δ fixed. Each costs at most log N, since at least the zero residue works. The contribution is therefore at most O_P(δ N)+o(N); let δ tend to zero. Small primes change the estimate by O_(P,c)(1).

## Replay

The clipped-progression count below agrees with direct residue coverage on 12,080 finite cases. For p=17,N=27 the depth-two word 0001 allows 13 of 17 shift classes, while the improved depth-four word 11000110 allows 15. At N=33 the word 0001 allows only the zero shift at the same prime.

~~~js
const mod=(x,p)=>(x%p+p)%p;
function local(S,p,N) {
 const P=S.length, miss=b=>{let out=[];for(let a=0;a<P;a++){
   let j=0;while(S[(a+j*p)%P]!==b)j++;
   let l=Math.max(0,N-j*p),h=p-1;
   l+=mod(a-l,P);h-=mod(h-a,P);if(l<=h)out.push([l,h]);
 }return out;};
 let T=Array.from({length:P},()=>[]);
 for(const [l,h] of miss(0))for(const [L,H] of miss(1)){
   const a=l-H,b=h-L;
   for(const [left,right,shift] of [[1,p-1,0],[-p+1,-1,p]]){
     let u=Math.max(a,left),v=Math.min(b,right);
     u+=mod(a-u,P);v-=mod(v-a,P);if(u>v)continue;
     u+=shift;v+=shift;let c=u%P;T[c].push([(u-c)/P,(v-c)/P]);
   }
 }
 let n=1;for(let J of T){J.sort((a,b)=>a[0]-b[0]);let last=-1;
 for(let [l,h] of J){n+=Math.max(0,h-Math.max(last,l-1));last=Math.max(last,h);}}
 return n;
}
function direct(S,p,N){let n=1;for(let t=1;t<p;t++){let H=new Set;
 for(let i=0;i<N;i++)H.add((i+t*S[i%S.length])%p);if(H.size<p)n++;}
 return n;
}
let checks=0;
for(let P of [2,4,8])for(let m=1;m<(1<<P)-1;m+=P===8?11:1){
 let S=Array.from({length:P},(_,i)=>(m>>i)&1);
 for(let p of [3,5,7,11,13,17,19,23])for(let N=1;N<=3*p+1;N++){
  if(local(S,p,N)!==direct(S,p,N))throw Error([P,m,p,N]);checks++;
 }}
console.log(checks);
~~~
