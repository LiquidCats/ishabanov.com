<script setup lang="ts">
import { leaves, levels } from "@/data/merkle";

const active = ref(0);

// Position of each level, in percent of the width. One row is one leaf.
const columns = [0, 30, 61, 92];

const nodes = levels.flatMap((hashes, level) =>
  hashes.map((hash, index) => {
    const x = columns[level]!;
    const y = (index + 0.5) * 2 ** level;
    const parentX = columns[level + 1];
    const parentY = (Math.floor(index / 2) + 0.5) * 2 ** (level + 1);
    return {
      hash,
      level,
      index,
      x,
      y,
      edge:
        parentX === undefined
          ? undefined
          : `M${x} ${y}H${(x + parentX) / 2}V${parentY}H${parentX}`,
    };
  }),
);

type Node = (typeof nodes)[number];
const onPath = (n: Node) => n.index === active.value >> n.level;
const inProof = (n: Node) =>
  n.edge !== undefined && n.index === ((active.value >> n.level) ^ 1);

const proof = computed(() =>
  nodes.filter(inProof).map((n) => n.hash.slice(0, 4)),
);
</script>

<template>
  <figure class="tree">
    <div class="grid grid-cols-[auto_minmax(0,1fr)]">
      <ul>
        <li v-for="(leaf, i) in leaves" :key="leaf">
          <button
            type="button"
            :aria-pressed="active === i"
            class="leaf flex w-full cursor-pointer items-center justify-between gap-4 pr-3 text-left text-sm text-muted-foreground transition-colors hover:text-foreground aria-pressed:text-accent"
            @click="active = i"
            @focus="active = i"
            @mouseenter="active = i"
          >
            {{ leaf }}
            <span class="font-mono text-[0.6875rem]" aria-hidden="true">{{
              levels[0]![i]!.slice(0, 4)
            }}</span>
          </button>
        </li>
      </ul>

      <div class="relative" aria-hidden="true">
        <svg
          viewBox="0 0 100 8"
          preserveAspectRatio="none"
          class="absolute inset-0 size-full overflow-visible"
          fill="none"
        >
          <template v-for="n in nodes" :key="n.hash">
            <path v-if="n.edge" class="edge" :d="n.edge" pathLength="1" />
          </template>
          <template v-for="n in nodes" :key="n.hash">
            <path
              v-if="n.edge"
              class="edge edge-active"
              :class="{ on: onPath(n) }"
              :d="n.edge"
            />
          </template>
        </svg>
        <span
          v-for="n in nodes"
          :key="n.hash"
          class="node"
          :class="{ path: onPath(n), proof: inProof(n) }"
          :style="{ left: `${n.x}%`, top: `${n.y * 12.5}%` }"
        >
          <span v-if="n.level > 0" class="hash">{{ n.hash.slice(0, 4) }}</span>
        </span>
      </div>
    </div>

    <figcaption class="mt-6 border-t pt-4 text-sm text-muted-foreground">
      <p>
        A Merkle tree of what I work on. Pick a leaf to trace its proof to the
        root.
      </p>
      <p class="mt-2 font-mono text-[0.8125rem]">
        {{ proof.join(" + ") }}
        <span class="text-accent">= {{ levels[3]![0] }}</span>
      </p>
    </figcaption>
  </figure>
</template>

<style scoped>
.leaf {
  height: 2.75rem;
}

.edge {
  stroke: var(--border);
  stroke-width: 1px;
  vector-effect: non-scaling-stroke;
}

.edge-active {
  stroke: var(--accent);
  opacity: 0;
  transition: opacity 180ms ease-out;
}

.edge-active.on {
  opacity: 1;
}

.node {
  position: absolute;
  width: 7px;
  height: 7px;
  translate: -50% -50%;
  background: var(--background);
  border: 1px solid var(--muted-foreground);
  transition:
    background-color 180ms ease-out,
    border-color 180ms ease-out;
}

.node.path {
  background: var(--accent);
  border-color: var(--accent);
}

/* Sibling hashes the verifier needs: outlined, not filled. */
.node.proof {
  border-color: var(--accent);
  outline: 1px solid var(--accent);
  outline-offset: 2px;
}

.hash {
  position: absolute;
  bottom: 12px;
  left: 50%;
  translate: -50% 0;
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  line-height: 1;
  color: var(--muted-foreground);
}

.node:is(.path, .proof) .hash {
  color: var(--accent);
}

@media (min-width: 64rem) {
  .leaf {
    height: 3.25rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .edge-active,
  .node {
    transition: none;
  }
}
</style>
