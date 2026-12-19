# Parity tapes defeat all t-push controls in at most 3.016·2^t cells

The [exact small-width search](https://github.com/eliottcassidy2000/math/blob/5f9366235f2e4a7b5c9c0d944e11da3788f8159f/research/gilbreath-shortest-parity-tapes-covering-control-cube.md) gives minimum widths 3,9,17,37 for t=1,2,3,4. A one-bit lift of the [Pascal signature](https://github.com/eliottcassidy2000/math/blob/7a4870590e84e764a1e9c19cad00986aefc88e7c/research/gauss-gilbreath-run-control-collision-pascal-divisibility.md) supplies a constant-factor bound at every depth. The elementary lower bound is 2^(t+1)−1, since one needs 2^t distinct even-run starts.

## Lift the tape, not the search

Put y=1+x, and mark at every zero immediately following a one (also count an initial zero). The signature there is the sum of x^i over earlier odd sites, modulo y^t. Suppose a tape W of length L covers all signatures mod y^t. Work in R=F2[y]/y^(t+1), and let M be the least dyadic integer >=t+1. Make W B W, where B is a short bridge chosen so that:
1. L+|B| is a multiple of M (so the second W uses exactly the same sequence of x^i in R);
2. the prefix sum of W B is y^t;
3. the last bit of B is 1 (so the second W's initial zero really counts as a run start).

Then each marked signature appears in both lifts, once in each copy of W. At most M+t+1 bridge bits suffice: choose the smallest g>=t+2 with L+g divisible by M. Force its last bit to 1. The first t+1 bridge positions have linearly independent monomials, since they are a unit multiple of the triangular basis 1,x,…,x^t. Choose their bits to make the prescribed prefix sum, and set the others to zero.

Thus L_(t+1)<=2L_t+M+t+1<=2L_t+3(t+1). The construction is just a triangular solve, not a visited-set search at large t. Shorter bridges can be used whenever their available span already includes the required sum.

## A verified constant

Starting with the published width-37 tape for t=4, choose the first feasible positive bridge length g with L+g divisible by M. The lengths through t=17 are
```
37, 85, 181, 373, 757, 1525, 3061, 6149, 12325, 24677,
49381, 98789, 197605, 395237.
```
At t=17 the explicit tape covers all 131,072 residues. From then on use the uniform recurrence; the remaining total in the normalized bound is at most
```
sum_(t>=17) 3(t+1)/2^(t+1) = 57/2^17.
```
The resulting coefficient is (395237+57)/2^17=3.0158538818359375<3.016. The smaller depths also fit the bound. This proves the exponential rate with constant precision, not the best constant or the exact shortest width for t>=5.

### Replaying the short bridges

In the following JS recipe the integer t is the *new* depth. It is only needed through 17; the abstract triangular construction handles arbitrary t.
```js
let W="0101010010010101001001010100100101010";
function powers(t){
 let M=1;while(M<t)M*=2;
 const P=[1];for(let j=1;j<M;j++)P.push((P[j-1]^(P[j-1]<<1))&((1<<t)-1));
 return P;
}
function extend(W,t){
 const P=powers(t), M=P.length;
 let total=0;for(let i=0;i<W.length;i++)if(W[i]==="1")total^=P[i%M];
 for(let g=((M-W.length%M)%M)||M;;g+=M){
   let target=total^(1<<(t-1))^P[(W.length+g-1)%M], answer=0;
   const v=Array(t).fill(0), c=v.slice();
   for(let j=0;j<Math.min(t,g-1);j++){
     let x=P[(W.length+j)%M], mask=1<<j;
     for(let b=t-1;b>=0;b--)if((x>>b)&1){
       if(v[b]){x^=v[b];mask^=c[b];}
       else{v[b]=x;c[b]=mask;break;}
     }
   }
   for(let b=t-1;b>=0;b--)if((target>>b)&1){
     if(!v[b])break;
     target^=v[b];answer^=c[b];
   }
   if(target)continue;
   const B=Array.from({length:g},(_,j)=>j===g-1||(j<t&&((answer>>j)&1))?"1":"0").join("");
   return W+B+W;
 }
}
function seen(W,t){
 const P=powers(t), out=new Set();let s=0,b=1;
 for(let j=0;j<W.length;j++)if(W[j]==="1"){s^=P[j%P.length]; b=1;}
 else {if(b)out.add(s); b=0;}
 return out.size;
}
for(let t=4;t<=17;t++){
 if(t>4)W=extend(W,t);
 if(seen(W,t)!==1<<t)throw Error(t);
 console.log(t,W.length);
}
```
These are synthetic parity witnesses at cap two. Nothing here asserts that the anchored prime array realizes these words.
