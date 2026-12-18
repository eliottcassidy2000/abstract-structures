# Non-dyadic wall shields: exact widths 4, 6, 5 at caps 6, 10, 12

A prefix is a shield at cap M if **every** tail with entries in {0,M} gives a left wall taking only 0 and 1. The [dyadic optimum](https://github.com/eliottcassidy2000/abstract-structures/blob/ca6d54ff28088e89eaef94171f14d71340f0bb9b/abstract-concepts/gilbreath-sharp-dyadic-shields-persistent-extremes.md) does not generalize merely by rounding the logarithm. An exact finite-state test gives:

| Cap | Least width | Number of minimum prefixes | One prefix |
|---:|---:|---:|:---|
| 6 | 4 | 11 | (1,1,0,3) |
| 10 | 6 | 224 | (1,0,1,2,0,5) |
| 12 | 5 | 22 | (1,2,2,0,6) |

This is an exact all-tail certificate, not just a check against some periodic tails. It gives a synthetic constant-cap example retaining the maximum at every depth by choosing isolated maxima with arbitrarily long zero stretches after them.

## Strip game and inverse Pascal

At depth t keep only the leftmost m cells. The cell just to their right depends entirely on the original 0/M tail, and its successive values are exactly M times the left Pascal XOR transform of that tail's bits. For any length of drive history this transform is triangular with ones on the diagonal. Hence the outside drives can be **chosen independently** at every tick.

A state s survives if s_0≤1 and both successors survive, where T_d replaces adjacent cells by their absolute differences and uses |s_(m−1)−d| as its last cell for d∈{0,M}. Start with all admissible states and delete every state with an edge to a deleted state, until stable. The remaining states are exactly the shields: a deleted state has a finite bad drive, while membership in the stable set is invariant under both drives. A shield of length <m can always be padded with zero tail digits to length m. Therefore finding zero stable states one width below a witness certifies the lower bound.

There is a separate obstruction to a **constant-one** shield when M≡2 mod 4 and M≥6. The parity tape of a constant-one wall is (1,0,0,…) by inverse Pascal, hence the whole input must be (1,2b). For this input, keeping a constant-one wall is equivalent to demanding a safe wall for b. Its allowed tail is now {0,M/2}, of odd cap ≥3. The [odd-cap no-finite-shield theorem](https://github.com/eliottcassidy2000/abstract-structures/blob/0919150a5077055853d981ea0e40f129117faaaa/abstract-concepts/gilbreath-odd-cap-extremal-suffix-no-finite-shield.md) rules this out. The zero wall values allowed in the cap-6 and cap-10 table are essential, no matter how much width one allows.

## Exact replay
```js
const scan=(M,m)=>{
 const b=M+1,N=b**m,top=b**(m-1),S=new Uint8Array(N),T0=new Uint32Array(N),T1=new Uint32Array(N);
 function digits(i){return Array.from({length:m},()=>{let a=i%b;i=(i-a)/b;return a;});}
 let live=0;for(let i=0;i<N;i++)if(i%b<2){
  S[i]=1;live++;let x=i,y=0,p=1;
  for(let j=0;j<m-1;j++){const a=x%b;x=(x-a)/b;y+=Math.abs(x%b-a)*p;p*=b;}
  T0[i]=y+top*x;T1[i]=y+top*(M-x);
 }
 const counts=[live];for(;;){const doomed=[];for(let i=0;i<N;i++)if(S[i]&&(!S[T0[i]]||!S[T1[i]]))doomed.push(i);if(!doomed.length)break;
 for(const i of doomed)S[i]=0;live-=doomed.length;counts.push(live);}
 const witnesses=[];for(let i=0;i<N;i++)if(S[i])witnesses.push(digits(i));
 return {counts,witnesses};
};
for(const [M,m,n] of [[6,4,11],[10,6,224],[12,5,22]]){
 const small=scan(M,m-1),L=scan(M,m);
 if(small.witnesses.length||L.witnesses.length!==n)throw Error("shield bound");
 console.log(M,m,L.witnesses[0],L.counts);
}
```
