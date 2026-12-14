# Three-bit prime labels screen a terminal Gilbreath origin

**Finite actual-prime result; deterministic identity for every tape.** This is a sparse certificate for the newest half-gap of each prefix, not for all wall origins. It complements the [exact integer right band](gilbreath-right-band-integer-toll-certificate.md), [fixed terminal-band expiry for bounded budgets](https://github.com/eliottcassidy2000/math/blob/4e047362f90036806e000a3fa88504d27cde4519/research/gilbreath_fixed_terminal_band_all_path_budgets_diverge_20261214.md), and the [prime-label shell tests](https://github.com/eliottcassidy2000/math/blob/283ccfbbca9591b23992f2e575abcb359024d1d6/research/gilbreath_top_degree_prime_label_dyadic_shell_reads_20261214.md). Unlike a wall-wide parity-only certificate, it does not purport to avoid the [twin-prime implication](https://github.com/eliottcassidy2000/math/blob/028b76f47f0a7de9a046d45a4e9aba3e73274303/research/weil_gilbreath_parity_only_wall_certificate_would_imply_twin_primes_20261214.md).

Let p_0=3, a_j=(p_(j+1)−p_j)/2, and c_j=(p_j−1)/2 mod 2. A path forward from singleton j to the left-wall cell [0,j] is forced to extend left at every step. At forward step h≥1 its skipped sibling is the (h−1)-st difference on gaps a_(j−h),...,a_(j−1). Since the gap parity is Δ c and absolute difference is XOR modulo 2, the parity of the skipped sibling is
```
B_h(j) = XOR_{u bit-submask of h} c_(j−u),  1≤h≤j.
```
The last indexing is Lucas' rule plus submask complementation within h. Charges on the actual larger-parent spine telescope, so if the sum of B_h(j) over any chosen set of steps reaches a_j−1, j cannot supply a wall height above 1.

## Choose a down-set: no hidden labels are required

Take h below 2^k with at most b set bits. All labels used are c_(j−u) for u below 2^k with at most b set bits (and u≤j). Thus the complete filter uses at most sum_{i=0}^b binom(k,i) prime-ending bits, besides knowing the top gap's actual height. For arbitrary binary label tapes, every label appearing in these reads is necessary in the worst case to compute the **exact selected toll**: flip just that bit in the all-zero word, and at least one selected output turns on. This is not a query lower bound for actual primes or for the yes/no threshold test.

With k=12, the 13-bit singleton, 79-bit singleton-and-pair, and 299-bit singleton/pair/triple read certify 601,961; 997,491; and 1,000,000 of the first million terminal origins, respectively (through prime 15,485,917). The largest sampled time is 3,584. No difference array or primality-residue randomness is used. The exact integer 140-row test is shallower; these two costs are different. A slower direct submask census independently checked the first 2,000 at k=7, and the indexing identity passed 768 direct short-edge checks.

**One extension to a narrow band.** When the final right endpoint is j+s, the path can take at most s right extensions. At selected step h≤j, each left extension takes a sibling-parity bit B_h(j+q) with q the right extensions already used. If that bit is 1 for every q=0,...,s, the step either pays one or consumes a right extension. Thus the number of unanimous-one selected steps minus s is a certified lower toll, clipped at zero. This still reads sparse marked prime labels. It does not establish a sufficient asymptotic bound on the growing prime gaps.

## Replay
```js
function scan(N=1000000,P=15500000,k=12){
 const s=new Uint8Array(P+1),p=[];
 for(let i=2;i*i<=P;i++)if(!s[i])for(let j=i*i;j<=P;j+=i)s[j]=1;
 for(let i=3;i<=P&&p.length<=N;i+=2)if(!s[i])p.push(i);
 if(p.length!==N+1)throw Error("sieve bound");
 const b=Uint8Array.from(p,x=>(x>>1)&1),w=[new Uint16Array(N),new Uint16Array(N),new Uint16Array(N)],v=new Uint8Array(N);
 for(let i=0;i<k;i++){
  const a=1<<i;
  for(let j=a;j<N;j++)w[0][j]+=b[j]^b[j-a];
  for(let h=i+1;h<k;h++){
   const c=1<<h,ac=a+c;
   for(let j=ac;j<N;j++){v[j]=b[j]^b[j-a]^b[j-c]^b[j-ac];w[1][j]+=v[j];}
   for(let t=h+1;t<k;t++){
    const e=1<<t;for(let j=ac+e;j<N;j++)w[2][j]+=v[j]^v[j-e];
   }
  }
 }
 const freq=[0,0,0],far=[0,0,0],short=[0,0,0],ex=[[],[],[]];
 for(let j=0;j<N;j++){
  const gap=(p[j+1]-p[j])/2,need=gap-1;let z=0;
  for(let a=0;a<3;a++){z+=w[a][j];if(z>=need){freq[a]++;far[a]=Math.max(far[a],gap);}
   else{if(ex[a].length<7)ex[a].push([j,p[j],p[j+1],gap,z]);short[a]=Math.max(short[a],gap-z);}
  }
 }
 return {last:p.at(-1),k,freq,far,short,ex};
}
const z=scan();
if(z.last!==15485917||z.freq.join()!=="601961,997491,1000000")throw Error("terminal screen");
console.log(z.freq,z.last);
```
