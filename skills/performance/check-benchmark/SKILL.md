---
name: check-benchmark
description: Check that a speed number can be trusted before anyone reports it or acts on it. Use when running a benchmark, claiming or reviewing a speedup or slowdown, or choosing between options on speed, on CPU or GPU.
---

# Check a Benchmark

A number is worth reporting when you can say what it measured, what limits it,
and that it would come out the same tomorrow. Answer from runs, not from reading
the code.

For a rough number the user asked for, one run is enough: check that the work
happened and was correct, and say it was one run. A choice between options is
never rough.

## Before you run

- **Write the claim** you expect to make, with its unit, workload and hardware:
  "p50 latency drops 20% at batch 8, 2,048 tokens, on one H100." Everything
  below tests that sentence.
- **Say what result would change the decision.** If none would, skip the
  benchmark.
- **Read the timing code.** Note what is inside the timed region and what isn't.
- **Look at the machine.** Find out what else is running on it.

## Check these

1. **Did the work happen?** The timed code ran, on the intended device, and its
   output was used. Watch for lazy values, cached results, skipped work and
   early exits.
2. **Is the output still right?** Compare it with a trusted result, within a
   stated tolerance for floating point. Count errors, timeouts and retries.
   Rejected work is often the fastest.
3. **Is it a fair comparison?** Same inputs, shapes, precision, versions, flags
   and warmth. Release builds on both sides, each set up as it would really run.
   If one side runs on defaults, you compared settings.
4. **Does it repeat?** Warm up first, and report the first run separately if
   startup matters. Then run each side at least five times, alternating A, B,
   A, B. Give the median and the range. If the gap is smaller than the spread,
   there is no measurable difference.
5. **What limits it?** Name the resource that stops it being twice as fast, from
   a profile or counters in a separate run, because profiling slows the work.
   Without a limiter, you can't say why the change helped.
6. **Is it possible?** Do the arithmetic against bandwidth, clock and core
   limits. Speeding up a part that takes 10% of the run can't make the run more
   than about 11% faster. A result past a limit measured something else.
7. **Does it matter?** Measure the whole path a user waits on, at realistic
   sizes, and give the part's share of it.

## On a GPU

- **Wait for the device.** Launches return before the work is done, so a host
  timer alone measures the launch. In PyTorch call `torch.cuda.synchronize()`
  before starting and before stopping the clock, or use `torch.cuda.Event` with
  `enable_timing=True`. In CUDA use events or synchronize the stream.
- **Keep compilation out.** JIT, `torch.compile`, autotuning and the first
  allocation all land in the first runs.
- **Hold the clocks.** Power and heat change them. Lock them with
  `nvidia-smi --lock-gpu-clocks` where you're allowed to (it needs root), reset
  them afterwards, and otherwise watch `nvidia-smi -q -d PERFORMANCE,CLOCK`
  during the run and report any slowdown reason.
- **Don't mix tools' numbers.** Nsight Compute sets clocks and replays kernels,
  so use its times to explain a kernel, not as the speedup you report.
- **Sweep what matters.** Batch size, sequence length and shape can flip the
  winner. State the ones you tested.
- **Separate latency from throughput,** and first token from later tokens when
  serving a model.

## Report

- Lead with the verdict: faster, slower, no measurable difference, or can't
  tell.
- Give the number with its unit, run count, range, workload, hardware and
  limiter: "41 ms to 33 ms median, 7 runs each, 32 to 35 ms after, batch 8 on
  one H100, limited by memory bandwidth."
- Say "can't tell" when a side wasn't set up fairly, when the output wasn't
  checked, or when you claim a difference but can't name the limiter. Name the
  gap.
- Give the command, so someone else can run it.
