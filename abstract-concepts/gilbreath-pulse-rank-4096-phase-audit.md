# The 4096-phase prime audit certifies 4029 odd siblings in the newest 32 gaps

Take the [one-pulse, one-row-factor theorem](https://github.com/eliottcassidy2000/abstract-structures/blob/ec2c260266d8ece2e4da0ec2a2fc6e3e153e09bf/abstract-concepts/gilbreath-pulse-rank-permanent-large-terminal-band.md). The first 4096·4097 odd-prime labels, through prime 310,327,883, give this exact histogram of F₂-ranks over all 4096 starting phases of a 4096-by-4096 contiguous rectangle:

| Rank | Phases |
|---:|---:|
|4092|1|
|4093|22|
|4094|542|
|4095|2392|
|4096|1139|

The minimum is at phase 1381 (zero-based). Thus every endpoint **n≥16,777,216** satisfies **H+2r≥4091** for every wall path to offset 0≤r<4096 with odd-sibling count H. The newest 32 have floor 4029; the newest 256 have floor 3581. This is an unconditional all-later finite-rank certificate, not an exclusion of all moving origins. With only n early labels a single rectangular rank cannot exceed √n, so this test alone cannot charge terminal offsets of linear size in n.

The packed sieve below stores one bit per odd candidate. Build every shifted matrix by replacing columns as their phases change. A segment tree stores each column over the interval of phases where it is active; a rollback Gaussian basis then reads all ranks exactly. This independent least-pivot implementation also reproduces the 2048-phase histogram from the earlier most-significant-pivot audit, including its minimum phase 169 and last prime 71,415,373.

```js
function fastShiftRanks(B=4096,lim=335000000){
 const s=new Uint8Array((((lim>>1)+1)+7)>>3), n=B*(B+1),W=(B+31)>>5;
 const get=x=>(s[x>>3]>>(x&7))&1;
 for(let q=3;q*q<=lim;q+=2)if(!get(q>>1))for(let j=q*q;j<=lim;j+=q+q){const h=j>>1;s[h>>3]|=1<<(h&7);}
 const w=new Uint32Array(B*W),last=new Uint8Array(B);let count=0,final;
 for(let q=3;q<=lim&&count<n;q+=2)if(!get(q>>1)){
  const x=Math.floor(count/B),y=count%B,b=q>>1&1;
  if(b){if(x===B)last[y]=1;else w[y*W+(x>>5)]|=1<<(x&31);}
  count++;final=q;
 }
 if(count!==n)throw Error("sieve bound");
 const top=Array(B);for(let y=0;y<B;y++){let c=0n;for(let x=W-1;x>=0;x--)c=(c<<32n)|BigInt(w[y*W+x]);top[y]=c;}
 const flag=1n<<BigInt(B-1),seg=Array.from({length:2*B},()=>[]);
 function add(l,r,v){for(l+=B,r+=B;l<r;l>>=1,r>>=1){if(l&1)seg[l++].push(v);if(r&1)seg[--r].push(v);}}
 for(let y=0;y<B;y++){add(0,y+1,top[y]);add(y+1,B,(top[y]>>1n)|(last[y]?flag:0n));}
 const basis=new Map(),stack=[],ranks=new Uint16Array(B);
 function dfs(node){
  const depth=stack.length;
  for(let v of seg[node])while(v){let k=v&-v,p=basis.get(k);if(p!==undefined)v^=p;else{basis.set(k,v);stack.push(k);break;}}
  if(node>=B)ranks[node-B]=stack.length;else{dfs(node*2);dfs(node*2+1);}
  while(stack.length>depth)basis.delete(stack.pop());
 }
 dfs(1);
 const min=Math.min(...ranks),hist={};for(const x of ranks)hist[x]=(hist[x]??0)+1;
 return {B,min,first:ranks.indexOf(min),hist,last:final};
}
const old=fastShiftRanks(2048,75000000), a=fastShiftRanks();
if(old.min!==2045||old.first!==169||old.last!==71415373||a.min!==4092||a.first!==1381||
   a.last!==310327883||JSON.stringify(a.hist)!=='{"4092":1,"4093":22,"4094":542,"4095":2392,"4096":1139}')
  throw Error("rank replay");
console.log(old,a);
```
