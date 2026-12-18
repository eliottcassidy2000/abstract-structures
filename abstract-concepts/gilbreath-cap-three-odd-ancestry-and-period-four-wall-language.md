# Cap-three Gilbreath rows: marked odd ancestry and a period-four wall language

Let D be adjacent absolute differences. The [cap-two test](https://github.com/eliottcassidy2000/abstract-structures/blob/85af5143eeb0ac969faeb7dcbcdf0d569fa83c76/abstract-concepts/gilbreath-ternary-first-nonzero-wall-certificate.md) is exact: a cap-two row is safe iff entirely zero or its first nonzero is 1. The [alternating parity test](https://github.com/eliottcassidy2000/abstract-structures/blob/0128aeafa24d5032c9ba5d064a26a56f0763f5ae/abstract-concepts/gilbreath-alternating-parity-wall-zeckendorf-bijection.md) replaces this with a local edge language on a different slice. Here are two extensions.

## Marked odd ancestry at any odd cap

Suppose the cap is odd, K≥3. Each odd child of D has exactly one odd parent by parity XOR. Follow these unique parents back to the base row. The child equals K iff its base ancestor was K and **every even sibling on this path was zero**: since both inputs lie in [0,K], producing K requires the pair {0,K}. In particular the shadow obtained by transporting just the initial K marks to their odd descendants is an exact upper bound, not a model for the whole trap. An even sibling 2 kills a 3 transmission just as decisively as another nonzero even sibling.

At K=3, writing each value as p+2b with p,b bits gives the other coordinate too. When the parent parities agree, the child high bit is the XOR of the two high bits. When they differ, it is the odd parent's high bit AND NOT the even parent's high bit. This gives an exact triangular circuit with one parity-controlled gate per cell; in particular a potential 3-path that merely reaches an odd wall coordinate need not produce a wall failure. For instance (3,0) and (3,2) have the same parities and initial 3 marks but fold to 3 and 1.

## Period four (more generally dyadic-period parity)

If the parity of a finite row agrees with a periodic word of period L=2^k, then the entire row D^L is even, by (I+S)^L=I+S^L over F₂. An even row is wall-safe iff all entries are zero: its first nonzero, if any, moves one place left without changing. Hence any initial height is allowed, but safety is exactly the first L wall tests and the length-(L+1) zero-apex test at **every** address. For length at most L only the available wall tests are used.

At cap three and L=4 this is a 16-state language, reading four high bits and the known parity phase. For the words beginning with four-cell phases 1000 and 1100, the counts at lengths 4,8,12,16 are respectively **8,108,1490,20569** and **4,44,504,5768**. The four-step transition characteristic polynomials, after removing their zero factors, are respectively
```
z^5 - 16z^4 + 32z^3 - 24z^2 + 8z - 1
z^4 - 12z^3 + 6z^2 + 4z + 1 .
```
Thus equal parity period does not give equal extension counts. There are at least 8^m and 4^m safe rows of length 4m in these phases: independently concatenate blocks (1,a,b,c) and (1,1,a,b), respectively, with a,b,c chosen from {0,2}. Every five-cell gate across any two allowed blocks is zero and the first four wall tests pass.

```js
const apex=a=>{while(a.length>1)a=a.slice(1).map((b,i)=>Math.abs(b-a[i]));return a[0];};
const mul=(A,B)=>A.map(a=>a.map((_,j)=>a.reduce((z,x,i)=>z+x*B[i][j],0n)));
for(const [s,U,V] of [
 ["1000","1,-16,32,-24,8,-1","8,108,1490,20569"],
 ["1100","1,-12,6,4,1","4,44,504,5768"]
]){
 const p=[...s].map(Number);
 const adj=h=>Array.from({length:16},(_,v)=>Array.from({length:16},(_,w)=>{
   if(v>>1!==(w&7))return 0n;
   return BigInt(!apex(Array.from({length:5},(_,i)=>p[(i+h)%4]+2*(i===4?w>>3:v>>i&1))));
 }));
 let M=adj(0);for(let j=1;j<4;j++)M=mul(M,adj(j));
 let W=M,t=[0n],c=[1n];
 for(let j=1;j<=16;j++){
  t.push(W.reduce((z,x,i)=>z+x[i],0n));W=mul(W,M);
  c.push(-t.slice(1).reduce((z,x,i)=>z+x*c[j-i-1],0n)/BigInt(j));
 }
 let v=Array.from({length:16},(_,i)=>{const a=p.map((x,j)=>x+2*(i>>j&1));
  return BigInt(a.every((_,j)=>apex(a.slice(0,j+1))<=1));});
 const out=[];
 for(let j=0;j<4;j++){out.push(v.reduce((s,x)=>s+x,0n));v=v.map((_,k)=>v.reduce((z,x,i)=>z+x*M[i][k],0n));}
 while(c.at(-1)===0n)c.pop();if(c.join()!==U||out.join()!==V)throw Error('language');
}
```

## Actual-prime finite check

For 2^20 consecutive half-gaps beginning at 3, the first cap-three row is at depth 140, with two initial 3 marks. Actual 3 counts over its next six depths including zero are (2,3,3,4,0,0); the ungated odd-ancestry shadow counts are (2,3,4,4,2,3). So even with only two marked origins the parity transport alone predicts 3s *after* the first cap-two row. The first cell above 1 in that cap-three row is at index 733574 while the wall starts at 1.

The larger prefix of 2^21 half-gaps ends at prime **34,136,077**. The first cap-three and cap-two rows both occur at depth **160**; the first nonzero is **1 at index 5**. All wall entries before that stop were 0 or 1. The same cap-two theorem then certifies the rest of this finite wall. Direct exact replay (substitute a packed subtract-and-absolute step for speed if desired):
```js
const N=2**21,L=40000000,S=new Uint8Array(L>>1);
for(let p=3;p*p<L;p+=2)if(!S[p>>1])for(let j=p*p>>1;j<S.length;j+=p)S[j]=1;
const a=new Uint16Array(N);let n=0,u=3;
for(let p=5;p<L&&n<N;p+=2)if(!S[p>>1]){a[n++]=(p-u)/2;u=p;}
if(n!==N||u!==34136077)throw Error('prime end');
let first3=-1;
for(let t=0;;t++){
 let m=0,z=-1;for(let j=0;j<N-t;j++){m=Math.max(m,a[j]);if(z<0&&a[j])z=j;}
 if(a[0]>1)throw Error('wall');
 if(m<=3&&first3<0)first3=t;
 if(m<=2){if(t!==160||first3!==160||z!==5||a[z]!==1)throw Error('stop');break;}
 for(let j=0;j<N-t-1;j++)a[j]=Math.abs(a[j]-a[j+1]);
}
```

Three archive draws:
- [Endpoint-transfer incidence](https://github.com/eliottcassidy2000/math/blob/0bef8c6c6ebeb96d57cea6cc6145baa3b8aa87ca/07-reflections/endpoint-collisions-as-incidence-not-adjacency-s95.md): a parent relation need not be an adjacency relation; similarly the odd-parent forest alone does not say which side gates survived.
- [Transverse tooth cap](https://github.com/eliottcassidy2000/math/blob/5841f83b8f2fb7bf5d710b5bb2bb6801e431bdd2/01-canon/theorems/THM-773-good-set-state-transverse-tooth-cap-lemma.md): an endpoint-free measure plus a component count controls its insertion there. For the cap-three wall a count of current 3s is weaker: the gate's *named* even sibling matters.
- [One-apex pair-energy strip](https://github.com/eliottcassidy2000/math/blob/a2de7874e0292ff1e0dcfebdd5a785df49f2dbc2/01-canon/theorems/THM-4887-one-apex-energy-at-scale-two-to-the-n-over-three.md): first cut to the exact scale the observable can detect. The period-four sampler has a fixed five-cell window, whereas the arbitrary-prime wall does not supply a fixed dyadic period.

No fixed parity period or cap-two renewal on arbitrarily long prime prefixes is proved.
