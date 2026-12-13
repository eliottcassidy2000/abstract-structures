# The parity sketch loses coverage but retains the complete Selfridge address

The atlas [coupled prime-address register](https://github.com/eliottcassidy2000/abstract-structures/commit/32aa28a4cf1259acca93d9e97abb36f5838c8123) and the [Selfridge census](https://github.com/eliottcassidy2000/math/commit/30fbd7d1a59a99c29a047ff63df071bff0a5231f) separate the 36-slot clock from its CRT lift. The [Rule 90 comparison](https://github.com/eliottcassidy2000/math/commit/379481238f6570bcc3e13961725a77e6cf0f42d4) observes that XOR is not a coverage certificate. Nonetheless it is an exact decoder once we restrict its inputs to valid covers.

All 144 named cover addresses have distinct XOR words. Each word has weight 23 and least cyclic period 36. Thus parity alone loses thirteen covered phases on every valid cover but remembers which valid address produced it, and hence the multiplier class. This is a conditional decoder on the valid-cover family, not a stand-alone test for compositeness of an arbitrary multiplier. Its output has 36 bits; no optimal compression claim.

Exact replay, independent of any enumeration of multipliers:
```js
const M=[2,4,3,12,18,36,9], F=(1n<<36n)-1n;
const R=M.map(m=>Array.from({length:m},(_,r)=>{
 let z=0n;for(let i=r;i<36;i+=m)z|=1n<<BigInt(i);return z;
}));
const S=new Set();let n=0;
function f(i,or,xor){
 if(i<R.length){for(const s of R[i])f(i+1,or|s,xor^s);return;}
 if(or!==F)return;
 n++; S.add(xor);
 let b=0; for(let s=xor;s;s&=s-1n)b++;
 if(b!==23)throw Error('weight');
 for(let j=1n;j<36n;j++)if((((xor<<j)|(xor>>(36n-j)))&F)===xor)throw Error('period');
}
f(0,0n,0n);if(n!==144||S.size!==n)throw Error('parity collision');
```
