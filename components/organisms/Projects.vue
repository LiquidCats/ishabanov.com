<script setup lang="ts">
import { projects } from "@/data/projects";
import SectionHeading from "@/components/molecules/SectionHeading.vue";
</script>

<template>
  <section id="projects" class="frame">
    <div class="section">
      <SectionHeading>Projects</SectionHeading>
      <div>
        <ul>
          <li
            v-for="project in projects"
            :key="project.name"
            class="group relative grid gap-x-8 gap-y-3 border-t py-7 first:border-t-0 first:pt-0 lg:grid-cols-9"
          >
            <div class="flex items-baseline justify-between gap-4 lg:col-span-3 lg:block">
              <h3 class="font-mono text-xl tracking-tight">
                <a
                  :href="project.repository"
                  rel="noopener"
                  class="transition-colors group-hover:text-accent after:absolute after:inset-0"
                  >{{ project.name }}<span class="sr-only"> on GitHub</span></a
                >
              </h3>
              <p v-if="project.status" class="meta lg:mt-2">
                {{ project.status }}
              </p>
            </div>
            <div class="max-w-[44rem] lg:col-span-6">
              <p class="text-lg leading-relaxed">{{ project.description }}</p>
              <ol
                v-if="project.flow"
                aria-label="How it fits together"
                class="flow mt-6 mb-5 flex flex-col text-sm sm:flex-row"
              >
                <li v-for="stage in project.flow" :key="stage">
                  <span
                    class="block border px-3 py-1.5 whitespace-nowrap"
                    :class="{ 'border-accent text-accent': stage === project.name }"
                    >{{ stage }}</span
                  >
                </li>
              </ol>
              <p class="meta mt-3">{{ project.technologies.join(", ") }}</p>
            </div>
          </li>
        </ul>
        <p class="mt-6 border-t pt-7 text-muted-foreground">
          More at
          <a
            class="link text-foreground"
            rel="noopener"
            href="https://github.com/LiquidCats?tab=repositories"
            >GitHub</a
          >
          and
          <a class="link text-foreground" rel="noopener" href="https://liquid-cats.com"
            >liquid-cats.com</a
          >.
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* A hairline joins each stage to the next: down on phones, across from sm up. */
.flow > li + li::before {
  content: "";
  display: block;
  width: 1px;
  height: 0.875rem;
  margin-left: 1rem;
  background: var(--muted-foreground);
}

@media (min-width: 40rem) {
  .flow > li {
    display: flex;
    align-items: center;
  }

  .flow > li + li {
    flex: 1 1 0;
  }

  .flow > li + li::before {
    flex: 1;
    width: auto;
    min-width: 0.75rem;
    height: 1px;
    margin-left: 0;
  }
}
</style>
