<script lang="ts" module>
  export interface ListedSkill {
    name: string;
    description: string;
    tags: string[];
    /** Where an adapted skill came from: "from pstack". */
    source?: string;
  }
</script>

<script lang="ts">
  import { onMount } from "svelte";
  import { Badge, Kbd } from "mica/display";
  import { EmptyState } from "mica/feedback";
  import { Icon } from "mica/icons";
  import { Button, TextField, ToggleButton } from "mica/inputs";
  import { Card } from "mica/layout";
  import { tagSlug } from "../lib/tags";

  let { skills, tags }: { skills: ListedSkill[]; tags: { tag: string; count: number }[] } = $props();

  let query = $state("");
  let tag = $state("");
  let input = $state<HTMLInputElement | HTMLTextAreaElement | null>(null);

  const chips = $derived([
    { slug: "", label: "All", count: skills.length },
    ...tags.map((t) => ({ slug: tagSlug(t.tag), label: t.tag, count: t.count })),
  ]);
  const shown = $derived.by(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    return skills.filter((s) => {
      const text = `${s.name} ${s.description} ${s.tags.join(" ")}`.toLowerCase();
      return (!tag || s.tags.some((t) => tagSlug(t) === tag)) && words.every((w) => text.includes(w));
    });
  });

  // The chosen tag lives in ?tag=, so a filtered list can be linked to.
  onMount(() => {
    const asked = new URLSearchParams(location.search).get("tag") ?? "";
    if (chips.some((c) => c.slug === asked)) tag = asked;
  });

  function pick(slug: string) {
    tag = slug;
    const url = new URL(location.href);
    if (slug) url.searchParams.set("tag", slug);
    else url.searchParams.delete("tag");
    history.replaceState(history.state, "", url);
  }

  function onkeydown(event: KeyboardEvent) {
    const target = event.target as HTMLElement;
    if (event.key === "/" && !target.closest("input, textarea, [contenteditable]")) {
      event.preventDefault();
      input?.focus();
    }
    if (event.key === "Escape" && target === input) query = "";
  }
</script>

<svelte:window {onkeydown} />

<TextField
  class="search"
  label="Search skills"
  hideLabel
  type="search"
  placeholder="Search skills"
  autocomplete="off"
  spellcheck="false"
  bind:value={query}
  bind:ref={input}
>
  {#snippet icon()}<Icon name="search" />{/snippet}
  {#snippet end()}<Kbd keys="/" />{/snippet}
</TextField>

<div class="chips" role="group" aria-label="Filter by tag">
  {#each chips as chip (chip.slug)}
    <ToggleButton size="sm" bind:pressed={() => tag === chip.slug, () => pick(chip.slug)}>
      {chip.label}
      {chip.count}
    </ToggleButton>
  {/each}
</div>

{#if shown.length}
  <ul class="cards">
    {#each shown as skill (skill.name)}
      <Card element="li" href={`/${skill.name}/`} label={skill.name}>
        <span class="name">{skill.name}</span>
        <span class="desc">{skill.description}</span>
        {#if skill.tags.length || skill.source}
          <span class="foot">
            {#each skill.tags as t (t)}<Badge variant="soft" size="sm">{t}</Badge>{/each}
            {#if skill.source}<Badge variant="outline" size="sm">{skill.source}</Badge>{/if}
          </span>
        {/if}
      </Card>
    {/each}
  </ul>
{:else}
  <EmptyState title="No skills match">
    {#snippet action()}
      <Button
        onclick={() => {
          query = "";
          pick("");
        }}>Clear filters</Button
      >
    {/snippet}
  </EmptyState>
{/if}
