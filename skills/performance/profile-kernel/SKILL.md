---
name: profile-kernel
description: Find what limits one CUDA kernel from an Nsight Compute report and pick the next change to try. Use when the user has a .ncu-rep file or ncu output, or asks why a GPU kernel is slow or how to make it faster. Not for finding which kernel to work on, which needs a timeline of the whole program.
---

# Profile a Kernel

Name the one thing that limits this kernel now, back it with metrics from the
report, and suggest one change with a prediction. Kernel time decides whether a
change helped. Utilization numbers only explain it.

If nobody knows which kernel matters, get a timeline first, with Nsight Systems
or the framework's profiler. A kernel that takes 5% of the run isn't worth this.

## 1. Get a report you can trust

Read a report the user already has before asking for a new one:

```bash
ncu --import report.ncu-rep --page details --details-all
ncu --import report.ncu-rep --page raw --csv
```

To collect one, build in release mode with `-lineinfo`, then:

```bash
ncu --set full --import-source on -k <kernel> -c 1 -o report ./app
```

`-k` picks the kernel and `-c` limits how many launches are profiled. Skip early
launches with `-s` when the first ones aren't typical. If counters aren't
permitted, tell the user it needs their admin; don't change the driver settings.

Then check it:

- **Same kernel, real input.** The grid, block size and shapes match the run the
  user cares about.
- **Long enough.** Ratios for a kernel under about 20 microseconds are shaky.
- **Possible numbers.** A percentage well over 100 or below 0 means the passes
  didn't agree. Collect fewer metrics on a longer run.
- **Close to the real time.** If the time is more than twice off the timeline's,
  the clocks, caches or replay changed the kernel. Try `--clock-control none`,
  `--cache-control none` and a different `--replay-mode`.

## 2. Find the limiter

Ask in this order and stop at the first that fits. Metric names and cutoffs are
in [references/metrics.md](references/metrics.md). The cutoffs are rules of
thumb, not verdicts.

1. **Is there enough work?** Less than one wave of blocks, blocks that aren't a
   multiple of 32 threads, or uneven work leave the GPU idle. Fix that first.
2. **Compute or memory?** Compare the two throughput percentages.
   - Both low: latency. Warps are waiting. Go to the stall reasons.
   - Compute much higher: find the busiest pipe and the lines that feed it.
   - Memory much higher: open the breakdown and find which level is full, L1,
     L2 or DRAM, or whether requests are wasted.
   - Both high: it's near the hardware's limit. Go to step 4.
3. **Which lines?** Find the few source lines that hold most of the stall
   samples, instructions or extra memory requests. If one line has no clear
   share, the cause is spread out, so say that.

Look at stall reasons only when the schedulers often have nothing to issue. A
kernel that issues nearly every cycle has stalls too, and they don't matter.
More occupancy helps only when it hides waiting.

## 3. Change one thing

Write the change, the metric it should move, and by how much the time should
drop. Then make it, profile again with the same settings, and compare.

- Time fell and the metric moved as predicted: keep it, and start again at
  step 2. The limiter has probably moved.
- The metric moved and the time didn't: that wasn't the limiter. Revert it.
- Compare counts, not only percentages. A line's share can fall because another
  line got worse.

Check that the output is still right after each change. Before reporting a
speedup, time it outside the profiler with the check-benchmark skill.

## 4. Know when to stop

Stop when the limiter is within about 80% of its peak, or the gain left is too
small for the whole program. Say what's left: a different algorithm that moves
less data or does less work, or a tuned library that already does this.

## Report

- **The limiter,** in one sentence, with the two or three metrics that show it.
- **Where:** the source lines.
- **What to try next:** one change, why, and the prediction.
- **What you ruled out,** and what the report can't show.

Give the kernel, GPU, input size and `ncu` version. Never fill in a metric the
report doesn't hold. Name the section to collect instead.
