# Rule 90: every fixed-width spatial language is periodic, with exact counts

This strengthens the [finite all-pattern cutoff](https://github.com/eliottcassidy2000/math/blob/bf36bff4cd5a353479f63f81c0b168b5d89bf04d/research/rule90-arbitrary-window-pattern-universal-dyadic-cutoff.md), including for the 111 detector that compares with Rule 218. Let a nonzero finite Rule 90 seed have spatial diameter D. Fix any word length ℓ and choose a power of two B with 2B≥D+ℓ. At each time consider the set of all ℓ-bit words found **anywhere** in its row, not just a particular stationary window.

* The set is exactly periodic from time zero, with period dividing **2B**.
* For each nonzero word, its number of occurrences at time t=BH+r has the exact form `A_r K + C_r R`, where K=2^popcount(H) and R=K/2^ν₂(H+1). The constants are recovered from just two actual rows, at times r and B+r.
* Thus a finite-radius local rule that differs from Rule 90 on a designated neighborhood either never encounters that neighborhood on the chosen Rule 90 orbit or encounters it in a repeated set of time residues. The first trigger is before 2B; its response is in the following row. The assertion after the first trigger is about the **Rule 90** reference orbit, not the orbit after a nonlinear update.

## Proof

Translate the seed into [0,D] and the output row by t so the Rule 90 multiplier is 1+X². Frobenius factors the row at time t=BH+r into translates of the base row at r:

    P(X)(1+X²)^t = P(X)(1+X²)^r · Σ_(q submask H) X^(2Bq).

The base row has diameter D+2r. For any starting location x of an ℓ-cell window, the potential contributing translates have starts in [x−D−2r,x+ℓ−1]. Its length is at most D+2B+ℓ−3<4B, so there are at most two consecutive tile positions on the 2B lattice. At fixed residue x mod 2B the word is therefore determined by a fixed function of two adjacent enable bits c_q,c_(q+1), where c_q indicates a submask of H (or by one bit if only one tile position can contribute).

On the entire doubly padded enable line, pairs 00,01,10 always occur. Pair 11 occurs iff H is odd, since bit zero is then free, while for even H every occupied position is even. This proves that the language depends only on r and H mod2. In particular **all** spatial words can be replayed in the same time residue mod2B, not just at one earlier shared deadline.

For exact multiplicities, there are K enabled positions. If ℓ₀=ν₂(H+1), the lowest ℓ₀ bits of H are all ones and the next bit is zero, so every enabled run has exactly 2^ℓ₀ ones. There are R runs. The counts of 01 and 10 are each R, and the count of 11 is K−R. As a nonzero output word cannot be produced by two disabled translates, adding over the finitely many spatial residues gives A_r K+C_r R. With c_r denoting the count in row r and c_(B+r) the count in row B+r, we have A_r=c_(B+r)−c_r and C_r=2c_r−c_(B+r). A Rule 90 seed with only one occupied parity still has no 111, as in the [all-seed Rule 218 classification](https://github.com/eliottcassidy2000/math/blob/272f520d6030ee609ee68d3e42ef5f09420065b4/research/rule218-all-finite-seeds-parity-contact.md).

The language location is not retained: it is an existential spatial read. Consequently this periodicity is compatible with the [aperiodic fixed-position Rule 90 center](https://github.com/eliottcassidy2000/abstract-structures/blob/9d2775359005872d082688cce4c75363c4a9fe00/abstract-concepts/rule90-stationary-center-exact-dyadic-packets.md), and gives no Rule 30 center-period theorem.

## Replay

```js
function counts(x,L){
 let s="0".repeat(L-1)+x.toString(2).split("").reverse().join("")+"0".repeat(L-1);
 const out=Array(1<<L).fill(0);let m=0,mask=(1<<L)-1;
 for(let j=0;j<s.length;j++){m=((m<<1)+Number(s[j]))&mask;if(j>=L-1&&m)out[m]++;}
 return out;
}
const pop=x=>{let n=0;while(x){n++;x&=x-1;}return n;};
function blocks(H){
 let ell=0,z=H;while(z&1){ell++;z>>=1;}
 return [2**pop(H),2**(pop(H)-ell)];
}
let cases=0,sharp=[];
for(let seed=1;seed<256;seed+=2)for(const L of [3,5]){
 const B=8,rows=[];let x=BigInt(seed);
 for(let T=0;T<12*B;T++){rows.push(counts(x,L));x^=x<<2n;}
 for(let T=0;T<12*B;T++){
  const r=T%B,H=Math.floor(T/B),[K,R]=blocks(H);
  for(let w=1;w<1<<L;w++){
   const A=rows[r+B][w]-rows[r][w],D=2*rows[r][w]-rows[r+B][w],v=rows[T][w];
   if(v!==A*K+D*R||(v>0)!==(rows[r+B*(H&1)][w]>0))throw Error([seed,L,T,w,v,A,D]);
   cases++;
  }
 }
 if(L===3){const w=7,u=rows.slice(0,2*B).map(q=>q[w]>0);let p=1;while(u.some((x,i)=>x!==u[i%p]))p*=2;if(p===2*B)sharp.push(seed);}
}
console.log({cases,sharp:sharp.slice(0,15)});
```
