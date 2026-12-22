<script setup lang="ts">
import { Contrast } from "lucide-vue-next";
import { menu } from "@/store/static";

const route = useRoute();

function toggleTheme() {
  const root = document.documentElement;
  const apply = () => {
    const dark = root.classList.toggle("dark");
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {
      // Storage can be blocked; the choice then lasts for this page only.
    }
  };
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (still || !document.startViewTransition) apply();
  else document.startViewTransition(apply);
}
</script>

<template>
  <header class="z-40 border-b bg-background md:sticky md:top-0">
    <div
      class="frame flex flex-wrap items-center justify-between md:h-14 md:flex-nowrap"
    >
      <NuxtLink
        to="/"
        class="flex h-12 items-center font-medium tracking-tight transition-colors hover:text-accent"
      >
        Ilya Shabanov
      </NuxtLink>

      <nav
        aria-label="Main"
        class="order-last -mx-5 w-[calc(100%+2.5rem)] border-t px-5 md:order-none md:mx-0 md:ml-auto md:w-auto md:border-0 md:px-0"
      >
        <ul class="flex justify-between md:gap-8">
          <li v-for="item in menu" :key="item.text">
            <NuxtLink
              :to="item.link"
              :aria-current="
                item.link === '/blog' && route.path.startsWith('/blog')
                  ? 'page'
                  : undefined
              "
              class="nav-link flex h-11 items-center text-[0.8125rem] text-muted-foreground transition-colors hover:text-foreground aria-[current=page]:text-foreground md:h-14 md:text-sm"
            >
              {{ item.text }}
            </NuxtLink>
          </li>
        </ul>
      </nav>

      <button
        type="button"
        aria-label="Switch between light and dark theme"
        class="-mr-3 flex size-11 cursor-pointer items-center justify-center text-muted-foreground transition-colors hover:text-foreground md:ml-5"
        @click="toggleTheme"
      >
        <Contrast class="size-4" aria-hidden="true" />
      </button>
    </div>
  </header>
</template>

<style scoped>
/* The active or hovered item thickens the header's own rule. */
.nav-link {
  position: relative;
}

.nav-link::after {
  content: "";
  position: absolute;
  inset: auto 0 -1px;
  height: 1px;
  background: var(--accent);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 200ms ease-out;
}

.nav-link:hover::after,
.nav-link[aria-current="page"]::after {
  transform: none;
}

@media (prefers-reduced-motion: reduce) {
  .nav-link::after {
    transition: none;
  }
}
</style>
