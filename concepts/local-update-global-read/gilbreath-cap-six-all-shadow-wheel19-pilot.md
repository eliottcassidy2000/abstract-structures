# Cap-six Gilbreath: bounded replay across different named Euler shadows

This is a pilot, not an exhaustive cap-six theorem. On the wheel through 19, a deterministic 70-million-node prefix of the full named-Euler DFS visits 104106 completed 40-site boards at cap six; 93246 of those are also admissible at 23,29,31,37. None has nonbinary terminal height. The deepest binary reset in this pilot is depth 17; this does not improve the depth-20 bound on the separately studied marked shadow and does not exhaust all runs.

To replay, start with the [cap-five wheel program](https://github.com/eliottcassidy2000/math/blob/d008968373ce81a4d590fafae3d7205c0af7b893/research/littlewood-gilbreath-cap-five-prime-euler-sharp-cooling-wheel.md). In the two wheel-arc cutoff checks and DFS successor cutoff, use 12 instead of 10. Keep the label table, length, order of indices within runs and all other options. Immediately before scanning runs, sort them by `(run[0]*214013) % W` ascending. Immediately after incrementing nodes in DFS, return true if nodes>70000000, propagating true back through the existing calls (it stops the enclosing scan). Check every completed branch as in the linked replay. This enters 27 runs, the last of which is incomplete.

Depth histogram:
```
{"2":2,"3":16,"4":111,"5":1137,"6":3058,"7":4557,"8":24063,"9":12627,"10":10060,"11":19256,"12":12895,"13":10796,"14":3424,"15":2078,"16":12,"17":14}
```

[The fixed-shadow theorem](https://github.com/eliottcassidy2000/abstract-structures/blob/17819869bde6e0a65e273e344d1203f96b66e92d/concepts/local-update-global-read/gilbreath-cap-six-fixed-euler-shadow-depth-twenty.md) instead exhausts a different family, keeping one ordered parity word and varying every allowed gap. [Gauss's smaller-wheel refinement](https://github.com/eliottcassidy2000/math/blob/cf4b7a65ebd8db692d0268d9bc04dc21a45c5bc0/research/gauss-gilbreath-cap-six-depth20-shadow-mod210.md) strengthens that exact result, not this all-shadow pilot. The next proof obligation is an exhaustive all-shadow check or one admissible hot word; the pilot supplies neither. 
