# Metrics and Stall Reasons

Names change between GPUs. List the ones this GPU has with
`ncu --query-metrics`, and use the names in the report over these.

## Metrics to read first

| Question | Metric | Look closer when |
| --- | --- | --- |
| How long did it take? | `gpu__time_duration.sum` | |
| Do blocks fill the GPU? | `launch__waves_per_multiprocessor` | below 1 |
| How full are the SMs? | `sm__warps_active.avg.pct_of_peak_sustained_active` | below 60% |
| How busy is compute? | `sm__throughput.avg.pct_of_peak_sustained_elapsed` | low below 60%, high above 80% |
| How busy is memory? | `gpu__compute_memory_throughput.avg.pct_of_peak_sustained_elapsed` | low below 60%, high above 80% |
| How often does a scheduler issue? | `smsp__issue_active.avg.per_cycle_active` | below 0.5, severe below 0.2 |
| Do threads diverge? | `smsp__thread_inst_executed_per_inst_executed.ratio` | below 24 of 32 |

Both throughput numbers are the highest of several parts, so open the breakdown
to see which part it is.

Matrix units are the exception. A kernel built on tensor core instructions can
have low occupancy and a low issue rate and still be near its peak. Judge it by
the tensor pipe.

## Memory

- **Uncoalesced loads:** more than about 4 sectors for each request.
- **Wasted bandwidth:** fewer than about 16 useful bytes for each 32-byte sector.
- **Extra L2 traffic:** more than about 1.5 times the ideal.
- **Shared memory bank conflicts:** more than about 10% of its accesses. A
  128-byte stride is the worst case, and a 4-byte stride has none.
- **Spills:** any local memory loads and stores you didn't write.
- **DRAM low, no pipe full, warps waiting on loads:** too few bytes in flight.
  Unroll, use wider aligned loads, or start loads earlier.
- **Many global atomics:** they queue at L2. Reduce within the warp or block
  first.

## Stall reasons

`selected` and `not_selected` aren't stalls.

| Reason | Waiting on | Try |
| --- | --- | --- |
| `long_scoreboard` | global, local or texture memory | better access pattern, more loads in flight, reuse through shared memory |
| `short_scoreboard` | mostly shared memory, also special math | fix bank conflicts |
| `lg_throttle` | a full queue of global and local requests | fewer, wider requests |
| `mio_throttle` | a full queue for shared memory and special math | fewer, wider shared memory loads |
| `math_pipe_throttle` | a busy math pipe | cheaper instructions, a better mix |
| `wait` | a short fixed delay between instructions | more active warps, unrolling |
| `barrier` | other warps at a block barrier | even out the work before it |
| `membar` | a memory fence | fewer or narrower fences |
| `warpgroup_arrive` | the other warps of a warpgroup | balance the warps, line up copies with the matrix work |
| `branch_resolving` | a branch target | fewer jumps, less divergence |
| `no_instructions` | instruction fetch | common in very short kernels; otherwise smaller code |
| `imc_miss` | the constant cache | fewer different constants per warp |
| `drain` | stores still finishing after exit | better store pattern near the end |

## When one line stands out

- About 30% or more of all stall samples makes it the first target.
- One reason covering half of its samples gives you the cause.
- For code in a shared helper, find which caller the samples came from.
