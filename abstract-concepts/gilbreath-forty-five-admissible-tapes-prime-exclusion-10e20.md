# No width-45 cap-14 prime tape starts at or below 10^20

A tape here is a sequence of consecutive prime gaps, all at most 14, with at most two greater than 8. The [exact local ceiling and census](https://github.com/eliottcassidy2000/abstract-structures/blob/78efa105bb572c313478014cb711575a13c44ca8/abstract-concepts/gilbreath-cap-fourteen-exact-forty-five-admissible-width-ceiling.md) leave just six half-gap words at the 45-gap ceiling for starts greater than 19. Here is an exact exclusion for all six up to and including starting prime 10^20. The unconditional 45-gap ceiling then improves to **at most 44 in that finite range**, not necessarily a sharp bound there. This extends the independent [10^19 wheel-through-53 replay](https://github.com/eliottcassidy2000/math/blob/9ab877f71a67922f1ace22ec304f1c49f1f12768/research/riemann-gilbreath-cap14-width45-prime-exclusion.md).

**Automatic consecutiveness.** An all-prime translation of a maximal word could not have an interloper: it would split a gap of size at most 14 into two positive gaps, at most one of which can exceed 8. Splitting a gap of size at most 8 adds no long gap. A single split therefore contradicts the unconditional 45-gap ceiling (if needed, insert all intervening primes). At maximal width the marked-prime test and the consecutive-prime test are thus equivalent.

For each word put A = {0 and all cumulative sums of twice its digits}. For p>229 (here p denotes the starting integer), primality of every p+a requires avoiding the classes -a modulo each sieving prime. Each word occupies just one start phase mod 9,699,690. Extending that phase via CRT through prime 43 gives modulus 13,082,761,331,670,030. Enumerate the lifts of every class up to 10^20 and reject a lift whenever one of the marked positions has an explicit prime divisor. This rejects all 26,783,344 word/start candidates. Every rejection needs a prime at most 191. A separate direct trial division up through every marked value covers all starts from 2 through 229, including exceptional equality with sieving primes.

| Half-gap word | Phase through 19 | Phases through 43 | Starts after 43 | Largest first rejecting prime |
|---|---:|---:|---:|---:|
| `121243233313242343324323331332124321215613231` | 2296991 | 600 | 4586201 | 151 |
| `121231321233133323423124324231332123432151512` | 3048161 | 432 | 3302056 | 151 |
| `121243233313242342424323331332124321215613231` | 3318011 | 720 | 5503444 | 149 |
| `132316512123421233133323424243242313332342121` | 6381449 | 720 | 5503414 | 163 |
| `215151234321233132423421324323331332123132121` | 6651313 | 432 | 3302051 | 137 |
| `132316512123421233133323423343242313332342121` | 7402469 | 600 | 4586178 | 191 |

## Exact replay (JavaScript)
```js
const words = ["121243233313242343324323331332124321215613231","121231321233133323423124324231332123432151512","121243233313242342424323331332124321215613231","132316512123421233133323424243242313332342121","215151234321233132423421324323331332123132121","132316512123421233133323423343242313332342121"];
const prime = x => {
  if (x < 2) return false;
  for (let d=2;d*d<=x;d++) if(x%d===0) return false;
  return true;
};
for (const w of words) {
  const A = [0];
  for (const c of w) A.push(A.at(-1)+2*Number(c));
  for(let x=2;x<=229;x++)
    if(A.every(a=>prime(x+a))) throw Error("small survivor "+x);
}
function screening(W,limit){
 const primes=Array.from({length:228},(_,i)=>i+2).filter(x=>{for(let d=2;d*d<=x;d++)if(x%d===0)return false;return true;});
 const stats=[];
 for(const w of W){
  const A=[0];for(const c of w)A.push(A.at(-1)+2*Number(c));
  let M=1n,R=[0n],lock=[];
  const masks=new Map;
  for(const p of primes){
   const V=new Uint8Array(p);for(const x of A)V[(p-x%p)%p]=1;masks.set(p,V);
   if(p>43)continue;
   const q=BigInt(p),S=[];
   for(const r of R)for(let j=0n;j<q;j++){const t=r+j*M;if(!V[Number(t%q)])S.push(t);}
   M*=q;R=S;if(p===19)lock=R.map(String);
  }
  const filter=primes.filter(p=>p>43).map(p=>[BigInt(p),masks.get(p)]);
  let count=0,pass=[],least=null,last=-1,bs=0;
  for(const r of R)for(let v=r;v<=limit;v+=M){
   if(v<=229n)continue;count++;
   if(least===null||v<least)least=v;
   let j=0;while(j<filter.length&&!filter[j][1][Number(v%filter[j][0])])j++;
   last=Math.max(last,j);
   if(j===filter.length)pass.push(String(v));else bs=Math.max(bs,Number(filter[j][0]));
  }
  stats.push({w,lock,mod:String(M),phases:R.length,count,least:String(least),maxNeededPrime:bs,pass});
 }
 return stats;
}
console.log(screening(words,10n**20n));
```

## Three archive links used for this test
- [Recursive observation jets](https://github.com/eliottcassidy2000/math/blob/a37be6cb6833808359b751cdc999a5b958d48944/05-knowledge/results/session94_recursive_ports_crt_clocks_20261029/enumeration/RECURSIVE_OBSERVATION_JETS.md): preserve the observable without keeping the whole object; here one locked phase generates the candidate bank, but is not a primality certificate.
- [Gauss–Borsuk virtual simplex](https://github.com/eliottcassidy2000/math/blob/a37be6cb6833808359b751cdc999a5b958d48944/05-knowledge/results/gauss_borsuk_exact_virtual_simplex_cell_diameter_20261210.md): an extremum in a relaxation need not be attained in the original space; wheel width 45 versus actual prime width is a case in point.
- [Exceptional knight tori](https://github.com/eliottcassidy2000/math/blob/a37be6cb6833808359b751cdc999a5b958d48944/01-canon/theorems/THM-4552-exceptional-knight-tori-six-is-a-two-place-product-seven-is-a-paley-torus.md): a genuine CRT product is an exact identification of allowed states, not an assumption of independence of primality.