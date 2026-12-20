# Paired endpoint syndromes and shortened Pascal charge: 520 finite appends

Freeze the actual 4,692,519 odd-prime half-gaps from 3 through 80,420,113. Append 520 positive half-gaps bounded by 8,192. For each adjacent pair, specify its sum modulo two, leaving each individual parity and all magnitudes unread. For the all-zero syndrome (all even-indexed endpoints agree with the anchor mod four), cooling completes by depth **4,680,501**. Alternatively, specify the pair syndromes obtained from the actual even-indexed prime endpoints after the anchor: cooling completes by **4,679,772**. Both guarantee the original prime-2 wall through the extended apex. The earlier independent-lane certificate gave 516 for the all-zero syndrome. These claims concern bounded synthetic appends to a fixed verified prefix, not arbitrary pair syndromes, actual prime adjacency or the infinite conjecture.

Erdős's [two-site cooling](https://github.com/eliottcassidy2000/math/blob/1038afb752c28b256461ad433721bc2dd3831a05/research/erdos-gilbreath-paired-cooling-502-terminal-gaps.md) combines two branches at threshold 128. Use the earlier [paired-lane formula](https://github.com/eliottcassidy2000/abstract-structures/blob/2a8e47ef2f990ee52d19e954858bdd9729350f99/abstract-concepts/paired-gap-parity-charges-and-three-vertex-paley-face-reads.md): equal flips of entry 2i+1 and 2i+2 contribute binom(t+1,j−1−2i) at the predecessor of site j+1. When j is even and t is odd this vanishes; count the known baseline there. Otherwise the upper bits of t+1 give the shortened Pascal code of dimension ceil(j/2). For a specified nonzero pair syndrome initialize its second entry with that bit and its first with zero. The flip code is unchanged.

In a period 2m, if the dimension is at most m, opposite rows have the same flip: add their costs for each state. Above dimension m the first half is free; opposite rows have XOR in the shortened code of dimension f−m. Maintain costs a and b for either flip. For XOR 0 the best cost is min(a_i+a_{i+m},b_i+b_{i+m}); for XOR 1 use min(a_i+b_{i+m},b_i+a_{i+m}). Repeating halves gives the exact minimum in each charge window, not just the relaxation letting each dyadic lane choose its phase independently. Checked against complete assignment scans on 900 small weighted windows. The two-branch deadline reuses the one-sided exact minima conservatively, not a global optimum. This is the weighted counterpart of the [partial-window radius contraction](https://github.com/eliottcassidy2000/math/blob/102c496f978302dd506d7d0766f9e8a6fcdfbdbd/research/lagrange-gilbreath-sequential-charge-covering-radius-ceiling.md).

The normalized apex at depth 4,693,038 is 1 XOR the parities of appended gaps 474,476,…,488 and 506,508,…,520. Each selected gap belongs to a different pair. Even-indexed endpoint residues therefore do **not** certify its value: one may flip both parities in any selected pair. This does not change the original wall, by the [prime-2 collar transfer](https://github.com/eliottcassidy2000/math/blob/fefdf10d46b53e5f2164c14a1acc39a8fad03303/research/shannon-gilbreath-264-terminal-gaps-original-left-wall.md), since both depths precede the old apex.

Three archive comparisons:
- [Block-shell Walsh ultrametric matching](https://github.com/eliottcassidy2000/math/blob/4bc94517dabc8c1e59ee300380d4ead0e95fe53d/05-knowledge/results/riemann_block_shell_walsh_ultrametric_matching_20261211.md): 2-adic equality of shell collision depths is the correct information to preserve under pairing. Here low address bits similarly identify forced coincidences, but costs still need a separate XOR constraint at the next dyadic cut.
- [Tournament path transfer](https://github.com/eliottcassidy2000/math/blob/f278136069cb2bae4cbd3dcc820c2359a84a9f48/03-artifacts/drafts/transfer-matrix-section.tex): its marked starts and ends have a signed complement relation. Likewise the predecessor mark distinguishes the second-site charge from the charge cooling the first; summing the two away cannot justify the cooling deadline.
- [Cyclotomic/Petersen dossier](https://github.com/eliottcassidy2000/math/blob/cc94bb4a9351731cc2f4e214a5e373ac80bcbef7/05-knowledge/results/polynomial_lie_encoding.out): its Φ₃(2)=7 gives the order-three action x↦2x on the Paley seven labels, with two triples and a fixed point. This is independent of the order-three charge in the [integral Fano-shore quotient](https://github.com/eliottcassidy2000/math/blob/917a4fa9cfc0036d1732f4a3a5db6546cc833361/research/weil-paley7-face-lattice-smith-six-and-ternary-shore.md); no implication is asserted. Both illustrate why the choice of observed relation must be explicit.

Replay in JavaScript (set actualEvenEndpoints to false or true):

```js
function replay(actualEvenEndpoints){
const X=80420113,N=4692519,K=600,B=8192,z=new Uint8Array((X>>1)+1);
z[0]=1;
for(let p=3;p*p<=X;p+=2)if(!z[p>>1])for(let q=p*p;q<=X;q+=2*p)z[q>>1]=1;
const E=new Uint8Array(N);let at=N,last=3,max=0;
for(let p=5;p<=X;p+=2)if(!z[p>>1]){
 const gap=(p-last)/2;max=Math.max(max,gap);E[--at]=gap&1;last=p;
}
if(at||last!==X||max!==110)throw Error("anchor");
for(let h=1;h<N;h*=2)for(let i=0;i<N;i+=2*h)
 for(let j=i+h;j<Math.min(i+2*h,N);j++)E[j]^=E[j-h];

const keep=(1n<<BigInt(K))-1n;
function finish(j,seed,target){
 let {W,t}=seed;
 let R=1<<Math.ceil(Math.log2(Math.max(1,Math.ceil(j/2)))), f=Math.ceil(j/2), n=R, levels=[];
 while(n>1){
   levels.push({a:new Int32Array(n),b:new Int32Array(n),m:n>>1,free:f>(n>>1)});
   if(f>(n>>1))f-=n>>1;n>>=1;
 }
 levels.push({a:new Int32Array(1),b:new Int32Array(1)});
 let fixed=0,out=0,mask=j?1n<<BigInt(j-1):0n;
 while(out<target&&t<N){
   if(j===0)out+=E[t];
   else if(!(j&1)&&(t&1)){fixed+=+(!!(W&mask));out+=+(!!(W&mask));}
   else {
     let lane=((t+1)>>1)&(R-1),L=levels[0];(W&mask?L.a:L.b)[lane]++;
     for(let k=0;k+1<levels.length;k++){
       let {a,b,m,free}=levels[k], i=lane&(m-1), q=i+m,U=levels[k+1];
       if(free){U.a[i]=Math.min(a[i]+a[q],b[i]+b[q]);U.b[i]=Math.min(a[i]+b[q],b[i]+a[q]);}
       else {U.a[i]=a[i]+a[q];U.b[i]=b[i]+b[q];}
       lane=i;
     }
     let L0=levels.at(-1);out=fixed+(f?Math.min(L0.a[0],L0.b[0]):L0.a[0]);
   }
   W=(W^(W<<1n)^BigInt(E[t]))&keep;
   t++;
 }
 return {W,t,out};
}
let word=0n;
if (actualEvenEndpoints) {
let prev=X, nPrime=0, pair=0, unused=0n;
for(let p=X+2;nPrime<K;p+=2){
 let ok=true;for(let q=3;q*q<=p;q+=2)if(p%q===0){ok=false;break;}
 if(!ok)continue;
 pair^=((p-prev)/2)&1;prev=p;nPrime++;
 if(!(nPrime&1)){if(pair)word|=1n<<BigInt(nPrime-1);pair=0;}
}
}
let state={W:word,t:0};while(state.t<16){state.W=(state.W^(state.W<<1n)^BigInt(E[state.t]))&keep;state.t++;}
const S=128; if(S*(S+1)/2-1<B-2)throw Error('threshold');
let j=0;
for(;j<K-1;j+=2){
 const f=finish(j,state,B-1);
 if(f.out<B-1){break}
 const e=finish(j,state,S-1), a=finish(j+1,e,B-1),b=finish(j+1,f,1);
 if(a.out<B-1||b.out<1)break;
 state=a.t>b.t?a:b;

}
return {j,t:state.t};

}
for(const [choice,t] of [[false,4680501],[true,4679772]]){
 const x=replay(choice);if(x.j!==520||x.t!==t)throw Error(JSON.stringify(x));
}
```
