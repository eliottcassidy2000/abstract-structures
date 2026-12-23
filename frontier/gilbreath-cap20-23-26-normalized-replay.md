# Normalized-word replay of the cap-20/23/26 census

This check of the [wheel-phase enumeration](https://github.com/eliottcassidy2000/abstract-structures/blob/27d2b6b9146d828e6c4329cf4a4cd36cd7edfb7c/frontier/gilbreath-cap20-23-26-sharp-admissible-horizons.md) uses no wheel graph, no start phases, no topological information, and no visit cutoff. It counts each legal normalized word once. The cumulative positions are in half-gap units, which have the same coverage modulo each odd prime as twice those positions. The results agree on all extrema.

| Cap | Admissible prefixes | Maximum length | Maximum marked depth |
|---:|---:|---:|---:|
| 20 | 18,464,632 | 137 | 131 |
| 23 | 4,271,778 | 119 | 105 |
| 26 | 5,752,738 | 122 | 115 |

```js
function check(M,T){
const pp=[];for(let p=3;p<=T+1;p+=2){let ok=true;for(let j=3;j*j<=p;j+=2)if(p%j===0){ok=false;break;}if(ok)pp.push(p);}
const A=pp.map(p=>new Uint8Array(p)), size=new Uint8Array(pp.length), z=new Int32Array(T+1), G=new Int32Array(T);
let visited=0,B=0,D=0,w=[],v=[],overflow=false;
function dfs(n,active){
 visited++;if(n>B){B=n;w=Array.from(G.slice(0,n));}
 if(n>=3&&n-1>D){let e=n-2,b=0;for(let j=e;;j=(j-1)&e){b^=Math.abs(G[j]-G[j+1])===M-1;if(!j)break;}if(b){D=n-1;v=Array.from(G.slice(0,n));}}
 if(n===T){overflow=true;return;}
 let x=G[n-1];
 for(let y of [x===1?M:x-1,x===M?1:x+1]){
   z[n+1]=z[n]+y;G[n]=y;let k=0,ok=true;
   while(k<pp.length&&pp[k]<=n+2){
     let p=pp[k],a=A[k]; if(k>=active){for(let i=0;i<=n+1;i++)if(!a[z[i]%p]++)size[k]++;}
     else if(!a[z[n+1]%p]++)size[k]++;
     if(size[k++]===p){ok=false;break;}
   }
   if(ok)dfs(n+1,k);
   while(k--){let p=pp[k],a=A[k];if(k>=active){a.fill(0);size[k]=0;}
      else if(!--a[z[n+1]%p])size[k]--;
   }
 }
}
for(let x=1;x<=M;x++){G[0]=z[1]=x;dfs(1,0);}
return {M,visited,B,D,w,v,overflow};
}
for (const [M,visited,B,D] of [[20,18464632,137,131],[23,4271778,119,105],[26,5752738,122,115]]) {
 const r=check(M,160);
 if(r.overflow||r.visited!==visited||r.B!==B||r.D!==D)throw Error(JSON.stringify(r));
 console.log(r.M,r.visited,r.B,r.D);
}
```

The cutoff is inherited by prefix containment: not one word of length 160 survives, so none longer can survive. As before the apex bounds on actual prime cones are upper bounds only.
