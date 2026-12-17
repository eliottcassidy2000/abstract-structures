# Petersen closed circuits: exact fixed budgets through distance four

Trust all pentagon reports and ask for everything that unsigned circuits can read, not for the vertex cuts invisible to all circuits. From [the circuit saturation theorem](https://github.com/eliottcassidy2000/abstract-structures/blob/0454f6018afca0e61b4c223b9fe381dfe68de182/research/petersen-perimeter-cycle-only-saturation.md), a difference on the residual quotient is five marks x_i in the coefficient group with sum zero. A hexagon or nonagon reads ±(x_i+x_j) for an omitted or repeated pair, and an octagon reads −x_i for its omitted color. Thus with fixed circuit reads, even allowing repeats, the exact first four costs are:

| Distance | Fewest reads | Fewest traversals |
|---|---:|---:|
| 1 | 4 | 24 |
| 2 | 5 | 30 |
| 3 | 7 | 44 |
| 4 | 8 | 52 |

The upper bounds hold for every additive abelian group. The lower bounds hold for universal banks, and in particular already for edge weights mod 4. For comparison, [the adaptive binary method](https://github.com/eliottcassidy2000/math/blob/04a5161e8f7d8b2bfaa76e0b8ffe0f2e23611a98/research/littlewood-petersen-binary-closed-hexagon-adaptive-seven.md) uses seven hexagons for one wrong bit, but a fixed seven-read universal bank genuinely needs the octagon.

## Optimal banks

For distances one and two use omitted-pair hexagons 12,23,34,45 and optionally 15. After one erasure from the five, the remaining color graph is a path, an integral basis. For distances three and four use the six hexagons marked 13,14,15,23,24,25 and one or both octagons omitted at 1,2. Octagons come from relabeling the physical cycle 12–34–15–23–14–25–13–45–12, which omits 1.

Write a,b for colors 1,2. If a≠b, each remaining color gives at least one nonzero pair reading, and at least one of the two singleton reads is nonzero. If a=b≠0, some remaining color differs from −a by the five-color sum relation, giving two pair reads in addition to all the chosen singleton reads. If a=b=0 but the whole word is not zero, at least two remaining colors are nonzero and give four pair reads. This argument uses no division and works with all torsion.

## Lower bounds in physical traversals

The sixteen binary messages in the even subgroup of (Z/4)^5 with sum zero all arise from edge assignments trivial on pentagons: put a constant t_i on each color with 2t_i=x_i and choose t_5=−Σ_(i<5)t_i. Their circuit outputs lie in the two-symbol subgroup. Dimension gives four clean reads and five with an erasure. For distance three, six suffice for at most floor(64/7)=9 codewords by disjoint radius-one balls, not sixteen. For distance four puncture once and apply the distance-three bound, so at least eight reads are needed.

Among these sixteen messages take the five that are nonzero at all but one color. Pair reads detect two of these words and singleton reads detect four. With k informative reads of which h are octagons, one must have 2k+2h≥5d. In particular seven reads at distance three require an octagon, and eight at distance four require two. With more reads the minimum of six traversals per informative read is already no cheaper. A pentagon carries no additional information. The cycle counts and omitted-color types can be independently replayed as follows:

```js
const V=[]; for(let i=1;i<=5;i++)for(let j=i+1;j<=5;j++)V.push((1<<i)|(1<<j));
const tally={};
for(let i=0;i<10;i++){
  function f(w,seen){
    const last=w.at(-1);
    if(w.length>=3 && !(V[i]&V[last]) && w[1]<last){
      const h=Array(5).fill(0);
      for(let t=0;t<w.length;t++)for(let k=1;k<=5;k++)
        if(!((V[w[t]]|V[w[(t+1)%w.length]])&(1<<k)))h[k-1]++;
      const key=w.length+': '+h.sort((a,b)=>a-b).join(',');
      tally[key]=(tally[key]??0)+1;
    }
    for(let j=i+1;j<10;j++)if(!(seen>>j&1)&&!(V[last]&V[j]))f([...w,j],seen|(1<<j));
  }
  f([i],1<<i);
}
console.log(tally); // 12 pentagons, 10 hexagons, 15 octagons, 20 nonagons.
```

This prices exactly what is gained by retaining a second closed shape. It does not establish cancellation for the signed prime sum in the Hardy–Littlewood triangle.
