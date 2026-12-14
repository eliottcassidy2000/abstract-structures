# The sharp Gilbreath collar has an exact two-port singular-series ledger

Use the [depth-30 word and its 18-site collar](https://github.com/eliottcassidy2000/abstract-structures/commit/7217638b556f401aac655cf0c95171780eb895c7). Let H be its 32 required prime offsets and a,b two extra collar offsets. Define the ratio of singular series
    C(a,b) = S(H+a+b) S(H) / (S(H+a) S(H+b)),
where plus denotes adjoining an offset, and S(A)=product_p [(1−ν_p(A)/p)/(1−1/p)^|A|]. This measures whether one marked prime prediction is genuinely independent of the other. The exact signs are an unconditional statement about convergent products, not about the existence of the prime tuple.

Of the 153 pairs, **14 have C>1 and 139 have C<1**. Eighteen pairs share an otherwise unoccupied residue at some prime, but four of those still have C<1 after all other primes are included. The strongest excess is (-6,+284), with C about 1.23504, and the strongest deficit is (+242,+284), with C about 0.92463. For the three first-possible extension sites -10,-6,+224, every pair is deficient, and none shares an otherwise unoccupied residue at any prime. Their cross ratios are approximately .99164, .98492 and .99240 for (-10,-6),(-10,224),(-6,224), respectively.

## Exact local rule and certificate

Put m=p−ν_p(H). If either extra offset occupies an old residue, the factor is one. Two extras occupying the same new residue multiply the ratio by m/(m−1). Two distinct new residues multiply it by m(m−2)/(m−1)^2. Thus a positive local collision need not win globally. For p>318 every factor is the common 1−1/(p−33)^2, so rankings reduce to a common tail times a finite rational product. For p>Y the tail is between 1−1/(Y−33) and 1 by the elementary product bound and comparison with the integer sum. The replay certifies every sign with exact integers; approximate ratios are for illustration only.

```js
const H=[0,6,14,24,32,42,50,56,60,62,66,72,80,90,92,102,104,114,122,132,134,144,146,156,164,174,182,192,200,210,212,216],Z=[-34,-28,-24,-18,-10,-6,224,234,240,242,246,252,254,260,266,270,276,284],Y=10000;
const composite=new Uint8Array(Y+1), P=[];
for(let p=2;p<=Y;p++)if(!composite[p]){P.push(p);for(let q=p*p;q<=Y;q+=p)composite[q]=1}
const mod=(x,p)=>(x%p+p)%p;
const rows=[];
for(let i=0;i<Z.length;i++)for(let j=i+1;j<Z.length;j++){
 let N=1n,D=1n,shared=[];
 for(const p of P){const S=new Set(H.map(h=>mod(h,p))),m=p-S.size;
  const a=mod(Z[i],p),b=mod(Z[j],p);
  if(S.has(a)||S.has(b))continue;
  if(a===b){N*=BigInt(m);D*=BigInt(m-1);shared.push(p)}
  else{N*=BigInt(m*(m-2));D*=BigInt((m-1)**2)}
 }
 let positive=N*BigInt(Y-34)>D*BigInt(Y-33);
 if(!positive&&N>=D)throw Error('uncertain sign');
 rows.push({pair:[Z[i],Z[j]],positive,shared,N,D});
}
rows.sort((a,b)=>a.N*b.D<b.N*a.D?-1:a.N*b.D>b.N*a.D?1:0);
if(rows.length!==153||rows.filter(a=>a.positive).length!==14||rows.filter(a=>a.shared.length).length!==18||
 rows[0].pair.join()!=='242,284'||rows.at(-1).pair.join()!=='-6,284')throw Error('census');
const immediate=new Set([-10,-6,224]);if(rows.some(a=>a.pair.every(x=>immediate.has(x))&&a.shared.length))throw Error('near contacts');
console.log(rows.filter(a=>a.shared.length&&!a.positive).map(a=>[a.pair,a.shared]));

```

Under the Hardy–Littlewood prime-tuples asymptotics applied to these finite offset sets, C is the limit of the relative joint occurrence of the two extra primes conditioned on the core, divided by the product of their individual conditional frequencies. Requiring the core's unselected interior offsets to be composite does not change that leading ratio: for each extra interior prime the larger tuple costs another factor of 1/log X (or local inadmissibility excludes it beyond a fixed bound), and there are only finitely many interior offsets. This gives a precise meaning to the signed pair picture without treating local admissibility or the conditional density model as a proof about the actual prime tape.
