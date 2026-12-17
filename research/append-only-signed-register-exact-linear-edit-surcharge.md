# Optimal append budget for a linear sign read at minimum triangle deficit

[Gauss's signed register](https://github.com/eliottcassidy2000/math/blob/f64fe1cca516a93aabd462301ef839599d453ce1/research/gauss-append-only-signed-triangle-edit-register.md) keeps the least triangle deficit and encodes sign by a bounded edit surcharge. The same profile can carry the *full linear* surcharge. The exact worst-case price over a monotone excursion is one extra pair for each new unit past the initial reserve.

## Online theorem

Start from any regular tournament of order 2k+1, k≥1, with one fixed mark u. For a stream of increments ±1 and partial sum d, maintain an induced-subtournament history with no old arc changed. Its two unlabelled readings are

    triangle deficit = |d|(|d|+1)/2,
    edit distance to regular = d if d≥0, and −2d if d<0.

At most two pairs are appended per increment. One pair always suffices except when a negative outward increment has no uncharged out-neighbor of u.

Keep the deviation of u equal to d, and exactly |d| companions with deviation −sign(d); all other deviations are zero. For d>0 make every companion a good arc for direct repair; for d<0 make every companion a bad arc, so it is an out-neighbor of u. The extremal profile and the distance formula a+b, where b counts bad companions, are proved in the source above.

The centered pair move is the same as in the source: give each old vertex one win against two newcomers initially, and choose contacts so that both newcomers are centered. If two distinct old vertices must change by ±1, give them opposite contacts to the first newcomer and then flip both those contacts in the *new* arcs; the new vertices remain centered. Feasibility follows by completing the list of old vertices beating the first newcomer to exactly (n+1)/2 on the odd old board of size n≥3. If just u changes and we charge the first newcomer, flip only its contact with u; the new companion's arc is good.

On a positive outward step use a new good companion. On any inward step discharge one of the current companions, leaving their old arc untouched. On a negative outward step choose any uncharged out-neighbor as a bad companion; if there is none, first append a centered neutral pair. It gives u exactly one additional out-neighbor, and neither newcomer is charged. Then the ordinary pair move charges that new reserve. This is causal and keeps the minimum profile at every *event boundary*. Intermediate neutral-pair checkpoints, if retained, also keep the readings unchanged.

## Sharpness on the negative ray

Over a monotone run of a negative steps, suppose S pairs in total have been appended. The mark starts with k wins and gains exactly S−a net wins: the center rises by S and its deviation drops by a. There are only k+S−a current out-neighbors, so making all a companions bad demands S≥2a−k. Also S≥a, since a change of one cannot be realized at an event with no new vertices and no edited arcs. The algorithm attains

    S=a+max(0,a−k)

at every prefix: each of the first k steps uses an old reserve, and every subsequent step creates and immediately charges one. More generally, for any prescribed bad count b at the end of a monotone run, the exact minimal S is a+max(0,b−k). For sufficiency decide which b steps will use bad companions, prefer uncharged reserves, and use a new good companion on the other steps. A one-pair negative step gives the mark zero new wins, so there is no other source of reserves on that ray. In particular two is the least possible uniform per-increment pair cap for full linear separation over arbitrarily long streams with a fixed initial board.

This counts physical extension at fixed minimum triangle deficit, not computational complexity of the edit metric. It extends the bounded-reserve result with a sharp length-versus-sign-margin tradeoff. The [parallel balanced extension theorem](https://github.com/eliottcassidy2000/math/blob/c7edc2279185e6395c508ab9a82200f84a739b08/research/grh-marked-append-only-exact-parallel-arrival-budget.md) prices only simultaneous deviations; the extra pair here pays for the orientation of a reusable repair arc. No prime cancellation follows from either carrier.
