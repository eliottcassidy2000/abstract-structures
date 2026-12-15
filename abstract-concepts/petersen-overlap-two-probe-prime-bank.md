# Two marked reads cover every good prime of the Petersen overlap algebra

The [seven-relation overlap algebra](https://github.com/eliottcassidy2000/math/blob/45585856f275f7203ddf9f177be60fb65533ba1e/research/hoffman-singleton-petersen-one-probe-overlap-algebra.md) on the 525 Petersen copies has an exact integral relation basis. Over ℚ, A₅+2A₂ generates by its powers. Over a field of positive characteristic this is not automatically true.

Let W(x) have rows the coordinates of I,B(x),…,B(x)⁶ in that relation basis, where B(x)=A₅+xA₂. Exact fraction-free determinants give:
```
x = 2 : |det W| = 2^31 · 3^5  · 5^12 · 7 · 11 · 29 · 31
x = 4 : |det W| = 2^36 · 3^16 · 5^9  · 13 · 17 · 19 · 53
```
Thus at every prime p≥7 at least one member of the same two-read bank generates, even though neither read works at every such prime by itself. In contrast, **no single element of the full algebra generates in characteristics 2, 3, or 5**. Scanning all p⁶ off-diagonal coefficient vectors (the identity coefficient cannot change generated powers) gives maximum Krylov ranks 5, 5, 4 there. This is a failure for any weights on the six intersection relations, not just weights in this pencil.

| p | Rank 1 | Rank 2 | Rank 3 | Rank 4 | Rank 5 |
|---|---:|---:|---:|---:|---:|
|2|1|10|23|18|12|
|3|1|86|274|264|104|
|5|1|628|4,996|10,000|0|

The input T in the replay is exactly the seven intersection-number tables from the linked proof, indexed by intersection size 0,…,5,10. This is a finite [marked Gram specialization](https://github.com/eliottcassidy2000/abstract-structures/blob/c54191b07a5efced36f988c8865a35b3937fbbda/abstract-concepts/marked-gram-pivot-specialization-common-finite-prime-bank.md): a rationally separating probe can lose rank at specific primes; a complementary probe fixes the avoidable losses; intrinsic small characteristics remain. The bank covers primes, not charts of a geometric shtuka.

```js
function determinants(T){

function det(a){a=a.map(r=>r.slice());let d=1n,sg=1n;for(let j=0;j<a.length-1;j++){let k=j;while(k<a.length&&!a[k][j])k++;if(k===a.length)return 0n;if(k!==j){[a[j],a[k]]=[a[k],a[j]];sg=-sg;}let p=a[j][j];for(let i=j+1;i<a.length;i++)for(let b=j+1;b<a.length;b++)a[i][b]=(p*a[i][b]-a[i][j]*a[j][b])/d;for(let i=j+1;i<a.length;i++)a[i][j]=0n;d=p;}return sg*a.at(-1).at(-1);}
function powerDet(cs){const A=T.map(row=>Array.from({length:7},(_,b)=>cs.reduce((s,x,i)=>s+x*BigInt(row[7*i+b]),0n)));let v=[0n,0n,0n,0n,0n,0n,1n],W=[];for(let k=0;k<7;k++){W.push(v);v=A.map(row=>row.reduce((s,a,i)=>s+a*v[i],0n));}return det(W);}
function sparse(x){return [0n,0n,BigInt(x),0n,0n,1n,0n];}
function factor(n){n=n<0n?-n:n;let z=[];for(let v=2n;v*v<=n;v++){let k=0;while(!(n%v)){n/=v;k++;}if(k)z.push([Number(v),k]);}if(n>1n)z.push([Number(n),1]);return z;}
return {fixed:String(powerDet(sparse(2))),factors:factor(powerDet(sparse(2))),xs:Array.from({length:9},(_,i)=>i-4).map(x=>{let d=powerDet(sparse(x));return [x,String(d),d?factor(d):[]];})};
}
function smallCharacteristicRanks(T){

function rank(W,p){let k=0;for(let j=0;j<7;j++){let i=k;while(i<7&&!W[i][j])i++;if(i===7)continue;[W[i],W[k]]=[W[k],W[i]];const a=W[k][j];for(let r=k+1;r<7;r++){const b=W[r][j];for(let z=j;z<7;z++)W[r][z]=(a*W[r][z]-b*W[k][z]+p*p)%p;}k++;}return k;}
function scan(p){let hist=Array(8).fill(0),ex={};for(let n=0;n<p**6;n++){let h=n,c=[];for(let i=0;i<6;i++){c.push(h%p);h=(h/p)|0;}
 const A=T.map(r=>Array.from({length:7},(_,b)=>c.reduce((s,x,i)=>s+x*r[7*i+b],0)%p));
 let W=[],v=[0,0,0,0,0,0,1];for(let j=0;j<7;j++){W.push(v);v=A.map(r=>r.reduce((s,a,i)=>s+a*v[i],0)%p);}
 const k=rank(W,p);hist[k]++;ex[k]??=c;}
 return [p,hist,ex];}
return [2,3,5].map(scan);
}
```
