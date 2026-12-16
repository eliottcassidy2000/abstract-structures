# Shift-15: two more exchange components, 18 million starts screened

The [560-reserve base](https://github.com/eliottcassidy2000/math/blob/6b2f372286dbd119ca8ed0e1b1e9a786faee37be/research/gilbreath-shift-fifteen-560-reserves-with-zero-flags.md) and [242/400-reserve base](https://github.com/eliottcassidy2000/math/blob/3ac1d67c54ae51b88cc47e75934b96db66c1c696/research/gilbreath-shift-fifteen-low-reserve-242-400.md) each add a component disjoint from the [previous 1,132-class pool](https://github.com/eliottcassidy2000/abstract-structures/blob/cfc1e962beed8d1f001dce271ee605581df8b218/abstract-concepts/gilbreath-shift-fifteen-561-seed-sixth-exchange-component.md) and from each other.

- Start `37846977621435670896899919800050442513621023`: 4 vertices at both move radii; 4 edges at radius two and 6 at radius three.
- Start `2237808751985868190199316871885288993795783`: 14 vertices at both move radii; 29 edges at radius two and 61 at radius three.

The covered union now has **1,150 classes in eight components** at radius three. This leaves the global census open. Screened exactly 1,000,000 progression indices per new class. After the small-prime filter and the ten successive strong base-two tests, counts were `27202, 3877, 548, 76, 10, 2, 0, 0, 0, 0, 0`. No ten-prime packet was found.

Replay: use the [exact local-exchange dispatcher and scanner](https://github.com/eliottcassidy2000/abstract-structures/blob/86da1fa6b2631defef89d1c9c9d8db063cb90fc2/abstract-concepts/gilbreath-shift-fifteen-residue-exchange-components.md), omitting its instance-specific final assertions. Execute the closure independently for the two singleton seed arrays above, then run the scanner with length 1,000,000 on the union of their output. Strong base-two failures and small divisors are exact rejection certificates; there were no surviving endpoints requiring a primality proof.
