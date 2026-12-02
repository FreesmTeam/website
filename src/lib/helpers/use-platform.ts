import { onMounted, ref } from "vue";
import { UAParser } from "ua-parser-js";
import { getPlatformName } from "@/lib/helpers/get-platform-name.ts";

export function usePlatform(): Ref<ReturnType<typeof getPlatformName> | undefined> {
  const platform = ref<ReturnType<typeof getPlatformName>>();

  onMounted(() => {
    platform.value = getPlatformName(UAParser(navigator.userAgent).os.name);
  });

  return platform;
}
