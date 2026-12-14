# Erasure seam cycles versus pair distance

**Object:** trusted fibers with a decision conflict graph; bit coordinates or whole registers on its vertices.  
**Move:** erase a known set A before compressing surviving coordinates to one checksum bit independent of the trusted block.  
**Lost mark:** two different fibers can now have the same projected word.  
**Obstruction:** a loop or an odd cycle in the projected conflict graph. Computing only the nearest opposing pair catches loops, not the odd cycles. For any odd list of oriented distinct conflict edges, take the union of supports needed to identify each exit with the next entry. The smallest such union gives the exact first bad erasure budget. For parity checks only, dualize over odd masks of conflict edges and count affected columns.  
**Example:** [Verified cap-14 Gilbreath suffix computation](https://github.com/eliottcassidy2000/math/blob/16a0a7c92092e53d5bea8b4c536b6b68b4a9e742/research/cauchy_gilbreath_suffix_erasure_odd_cycle_threshold_20261214.md). On the 58-label chart, whole-gap erasures give a first triangle at 38 and a first loop at 44. With mixed-plane bit erasures, first arbitrary-checksum failure is 66, versus parity-only failure at 62.  
**Repair and boundary:** retain the erasure mask; if the checksum sees the trusted block first in the doubleton case, pair distance is sufficient. To transport to an older prime prefix, retain separately the predecessor transfer and stopped decision. This card is about finite relative shapes, not actual prime occurrence or a global wall bound.

See also [the observation-layer distinction](README.md) and [marked matrix halves](../marked-binary-matrix-halves/README.md).