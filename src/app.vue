<script setup lang="ts">
// Broken windows theory

import { useIntervalFn } from "@vueuse/core";
import Layout from "@/components/layout/Layout.vue";
import SwipePager from "@/components/layout/SwipePager.vue";
import {
  AccentAnimationKey,
  MobileSwipesKey,
  TranslationsContextKey,
} from "@/constants/application";
import { localePath, Locales, resolveLocale } from "@/constants/locales";
import { RoutesArray } from "@/constants/routes";
import { useAccentAnimation } from "@/lib/stores/misc/accent-animations";
import { useMobileSwipes } from "@/lib/stores/misc/mobile-swipes";

const route = useRoute();
const sitePath = useSitePath();
const catalogs = useTranslationCatalogs();
const translations = computed(() => catalogs.value[resolveLocale(route.meta.locale)]);

provide(TranslationsContextKey, translations);

useHead({ "link": [{ "rel": "icon", "href": sitePath("/favicon.ico") }] });
useHead(() => {
  if (!translations.value) return {};

  const { Info, Messages } = translations.value;
  const page = route.meta.basePath === "/successful-login"
    ? ({
      "Key" : "SuccessfulLogin",
      "Name": "routes.successful-login.name",
      "Path": "/successful-login",
    } as const)
    : RoutesArray.find(entry => entry.Path === route.meta.basePath);
  const title = page?.Path === "/"
    ? "Freesm Launcher"
    : `${page ? Messages[page.Name] : Messages["pages.not-found.subtitle"]} - Freesm Launcher`;
  const descriptions: Record<string, string> = {
    "/"                : Messages["pages.home.hero.description"],
    "/faq"             : Messages["pages.faq.description"],
    "/downloads"       : Messages["pages.downloads.description"].replace("%s", "Freesm Launcher"),
    "/themes"          : Messages["pages.themes.description"],
    "/successful-login": Messages["pages.successful-login.description"],
  };
  const description = page ? descriptions[page.Path] : Messages["pages.not-found.description"];

  return {
    title,
    "link": page ? Locales.map(code => ({
      "rel"     : "alternate",
      "hreflang": code,
      "href"    : sitePath(localePath(page.Path, code)),
    })) : [],
    "htmlAttrs": { "lang": Info.Code },
    "bodyAttrs": { "data-rtl": Info.RTL ? "yes" : undefined },
    "meta"     : [
      { "name": "description", "content": description },
      { "property": "og:title", "content": title },
      { "property": "og:description", "content": description },
    ],
  };
});

const accent = useAccentAnimation();
const swipes = useMobileSwipes();
const colors = ["#cba6f7", "#89b4fa", "#89dceb", "#f5c2e7", "#b4befe"];

let colorIndex = 0;

const { pause, resume } = useIntervalFn(() => {
  colorIndex = (colorIndex + 1) % colors.length;
  document.documentElement.style.setProperty("--animated-accent", colors[colorIndex]!);
}, 2050, { "immediate": false });

onMounted(() => {
  accent.enabled = localStorage.getItem(AccentAnimationKey) === "true";
  swipes.enabled = localStorage.getItem(MobileSwipesKey) === "true";

  watch(
    () => accent.enabled,
    enabled => (enabled ? resume() : pause()),
    { "immediate": true },
  );
});
</script>

<template>
  <Layout>
    <SwipePager />
  </Layout>
</template>
