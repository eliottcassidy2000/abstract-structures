# Three-anchor deletion polynomial

[All-deletion theorem](https://github.com/eliottcassidy2000/each-problem/commit/aaef07c90145d4082d50f61c246ed8794ad467fd): in AT_m with terminal pair {m-1,m}, distinguish three anchors {1,m-1,m}, q=m-3 ordinary sites. Retained subset values 0,1,1+2^b are classified by the anchor mask, except the terminal two-site backward arc. The generating polynomial for unique counts is (2x+3x²)(1+x)^q−x². First-hit expected depth (m+1)/4, exceptional direct-zero probability 1/(3 binom(m,3)). This gives exact deletion support rather than only a single-deletion count.
