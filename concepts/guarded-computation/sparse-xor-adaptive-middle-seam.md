# Exact small middle-residue adaptive XOR localization budgets

Input: [the one-extra adaptive theorem](https://github.com/eliottcassidy2000/math/commit/17e4bec3aa6e9c7aa7a67e656be6e9ec355c7492) and [fixed component-size costs](sparse-xor-comparison-components.md). On N slots with at most k ones, ask pair parities (including a ground slot, known zero). Let D=N−floor(N/(k+1)) be the optimal detection budget. The known localization upper bound is D+1; for some intermediate remainders a strategy interleaving queries might in principle meet D.

The smallest such cases with at least two full blocks have exact localization **6 for (N,k)=(7,2)**, **8 for (9,3)**, and **9 for (10,3)**. At (9,3) the 130 admissible tapes already exceed the 128 leaves of a depth-7 decision tree. At (7,2) and (10,3), merely counting leaves does not rule out depth D. The exact decision recursion below does, even with grounding available and arbitrary interleaving. The upper strategy from the source works even without external ground in these cases: a decoded block supplies a known zero.

For a subset S of remaining allowed tapes and d reads left, an adaptive tree exists iff |S|≤1 or some available pair parity partitions S into two nonempty subsets that both admit a tree in d−1 reads. Discard constant queries (they cannot help) and reject sets larger than 2^d. The transcript depends only on S and d, so memoizing the exact Boolean recurrence doesn't foreclose any strategy. The following self-contained replay records 175 and 311,330 nontrivial states, respectively, for the two cases beyond the counting lower bound. It is finite evidence certified by exhaustive exact recursion, not a proof of a general middle-residue formula.

```js
function possible(n,k){
let C=0n;const N=1<<n, p=[0]; for(let x=0;x<N;x++){p[x]=(p[x>>1]??0)+(x&1);if(p[x]<=k)C|=1n<<BigInt(x);}
const Q=[];for(let i=0;i<n;i++)for(let j=i+1;j<=n;j++){let a=0n;for(let x=0;x<N;x++)if(((x>>i)^(x>>j))&1)a|=1n<<BigInt(x);Q.push(a&C);}
const seen=new Map();function go(S,d){if((S&(S-1n))===0n)return true;if(!d)return false;let t=0;for(let a=S;a;a&=a-1n)if(++t>(1<<d))return false;const key=S.toString(16)+"/"+d;if(seen.has(key))return seen.get(key);for(const q of Q){let a=S&q;if(a&&a!==S&&go(a,d-1)&&go(S^a,d-1)){seen.set(key,true);return true;}}seen.set(key,false);return false;}
const d=n-Math.floor(n/(k+1));return [n,k,d,go(C,d),seen.size];}
const ans=[[7,2],[9,3],[10,3]].map(([n,k])=>possible(n,k));
if(JSON.stringify(ans)!=="[[7,2,5,false,175],[9,3,7,false,0],[10,3,8,false,311330]]")throw Error(JSON.stringify(ans));
console.log(ans);
```

The original strip only inherits these bounds once its contact family is known to be the whole sparse bank or supplied as a restricted input to the same recursion.
