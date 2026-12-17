# Fixed apex 3 hides d−1 cooling labels; the sharp cap-14 triple occurs on primes

A right child supplies positive even drivers b_0,…,b_(d−2), then a positive odd driver b_(d−1). The unknown left entrance is positive even. The left rail applies x_(j+1)=|x_j−b_j|; cooling means its first zero before the first odd output. In [Littlewood's shared-child note](https://github.com/eliottcassidy2000/math/blob/3cafc9b1c0f6f0389aa936c3fefd4fc93e6969d9/research/littlewood-gilbreath-shared-child-cooling-address-multiplicity.md), d labels were realized with an apex depending on d, and floor(d/2)+1 labels with fixed apex 3. The latter can be raised to **d−1 for every d≥3** with a single common admissible wheel phase. At dyadic d≥4, this proves the sharp **log₂ d** bit bound even with the apex fixed at 3.

## Exact suffix test for a supplied right child

For a fixed hot odd apex H, a label i between 1 and d−1 is possible if and only if the suffix b_i,…,b_(d−1) sends zero to H. Necessity holds by following the first zero. For sufficiency use entrance sum_{j<i} b_j. Every earlier positive driver subtracts without a reflection and this hits zero for the first time exactly at i. The never-cold label is always possible via entrance H+sum_j b_j. This also proves the upper bound d on the total number of labels without enumerating entrances. The theorem is about the supplied child; realizability by genuine consecutive primes is a separate constraint.

## Keep apex 3 and make all but one label possible

Choose L>12 even, divisible by every odd prime ≤d². Put

    b_j = 2^(d−3−j)L   for 0≤j≤d−3
    b_(d−2) = L+6e
    b_(d−1) = 3,

where e=+1 for d≡1 mod 5 and e=−1 otherwise. Each first cooling at i≤d−3 sends the rail to L just before driver L+6e: starting at zero, the first geometric fold yields its driver and the later folds subtract half, down to L. The next two folds give 6 then 3. Cooling at i=d−1 is also possible, followed immediately by the final 3. The omitted address i=d−2 gives L+6e then L+6e−3>3. For the never-cold path, take the sum of the even drivers minus 6e. It follows the subtraction rail until the penultimate fold, where the input is L and the output is 6. All d−1 claimed labels now have the very same final height.

Use the Pascal-built child g_j=sum_{t≤j} binomial(j,t)b_t, so its left edge is exactly b. Modulo each odd prime p≤d² these gaps are zero up to j=d−3, then 6e and 6e(d−1)+3. Across all entrances, the undoubled starting gap is 0 or 6e mod p. The whole undoubled offset union is therefore contained in

    {0, 6e, 12e, 6ed+3, 6e(d+1)+3}.

At p=3 every entry vanishes, at p=5 the sign choice leaves at most four classes (directly check d mod 5), and all p≥7 in the wheel see at most five classes. Physical offsets are doubled, so mod 2 they occupy one class. There are at most 1+(d−1)(d+1)=d² distinct physical offsets, which handles primes above the wheel. Thus the entire family is jointly admissible. This argument gives a construction, not a prime-tuple theorem.

## Unconditional sharp real-prime cap 14 at depth 4

Littlewood also found that the smallest separate-wheel cap allowing two distinct cooling times and a never-cold path was 14. That unique triple **does occur** on actual consecutive primes. With common child (6,10,12,3) in half-gap units, the starts and rail histories are:

| Start | Entrance | Rail | First zero |
|---:|---:|---|---|
| 3,491,707 | 2 | (2,4,0,2,3) | 2 |
| 44,126,699 | 6 | (6,0,4,2,3) | 1 |
| 5,790,859 | 14 | (14,8,4,2,3) | never |

Trial division checks every integer in all three windows. The only starts to which the separate-wheel lower bound did not already apply are the odd primes ≤19; none even meets the hot-apex parity and cap conditions below 14. Thus 14 is unconditionally optimal for actual consecutive-prime triples in this model. The three prime starts are checked separately; they are not claimed to coincide in a common wheel phase. A separate scan through 100 million found no instance of any of the three shapes in the cap-26 common-wheel minimizer.

## Replay

```js
const out=[];function r(x,b){const a=[x];for(const y of b){x=x-y;if(x<0n)x=-x;a.push(x);}return a;}
for(let d=3;d<=32;d++){
 let L=30n;for(let p=7;p<=d*d;p+=2){let f=true;for(let q=2;q*q<=p;q++)if(p%q===0){f=false;break}if(f)L*=BigInt(p);}
 const e=(d%5===1?1n:-1n),b=Array.from({length:d},(_,j)=>j<d-2?L*(1n<<BigInt(d-3-j)):(j===d-2?L+e*6n:3n));
 const S=[0n];b.forEach(v=>S.push(S.at(-1)+v));
 const W=Array.from({length:d-3},(_,i)=>[S[i+1],i+1]);W.push([S[d-1],d-1],[S[d-1]-6n*e,-1]);
 const a=b.slice(),g=[a[0]];for(let k=1;k<d;k++){for(let j=0;j<d-k;j++)a[j]+=a[j+1];g.push(a[0]);}
 const all=new Set();for(let [x,i] of W){const u=r(x,b);if(u.slice(0,-1).findIndex(v=>v===0n)!==i||u.at(-1)!==3n||u.slice(0,-1).some(y=>y%2n))throw [d,i];let v=0n;all.add(v);for(const h of [x,...g]){v+=2n*h;all.add(v);}}
 for(let p=2;p<=d*d;p++){let f=true;for(let q=2;q*q<=p;q++)if(p%q===0){f=false;break}if(f&&new Set([...all].map(v=>v%BigInt(p))).size===p)throw [d,p];}
 if(r(0n,b.slice(d-2)).at(-1)===3n)throw "unexpected omitted label";out.push([d,W.length]);
}
const prime=x=>{if(x<2)return false;for(let d=2;d*d<=x;d++)if(x%d===0)return false;return true};
const P=[];for(let x=2;x<=100;x++)if(prime(x))P.push(x);
for(let j=1;P[j]<=19;j++){const g=Array.from({length:5},(_,i)=>(P[j+i+1]-P[j+i])/2);let a=g;while(a.length>1)a=a.slice(1).map((x,i)=>Math.abs(x-a[i]));if(Math.max(...g)<14&&g.slice(0,4).every(x=>x%2===0)&&a[0]===3)throw "small-prime exception";}
const starts=[3491707,44126699,5790859],ws=[2,6,14].map(x=>[x,6,10,12,3]);
for(let j=0;j<3;j++){const p=ws[j].reduce((a,x)=>[...a,a.at(-1)+2*x],[starts[j]]);for(let i=p[0];i<=p.at(-1);i++)if(prime(i)!==p.includes(i))throw [j,i];}
console.log(out,starts);
```

## Archive connections

- [Zeckendorf summand geometry](https://github.com/eliottcassidy2000/math/commit/e992a76d60dac6308eecc55ff4983922f50751b4): the representation matters; here cumulative positive sums are canonical entrances for the individual cooling labels.
- [Petersen Hamilton paths inducing one tournament](https://github.com/eliottcassidy2000/math/commit/6521f5de10d8b0197f6e8a16e57acd6455679c48): a shared output need not retain which history led there. Here a suffix equation recovers exactly which labels remain possible.
- [Jacobi multiplicative-spectrum transfer](https://github.com/eliottcassidy2000/math/commit/866efd7e180336000960ab66a32e74da228dd80d): a recursion can be treated differently before and after a marked boundary. Here the Pascal construction gives the child, and only the last two exceptional drivers enter the finite wheel test.
