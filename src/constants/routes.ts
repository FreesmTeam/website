/* eslint-disable max-lines */
import { RuntimeDownloadLink } from "@/constants/downloads.ts";
import Compass from "@/components/icons/Compass.vue";
import Book from "@/components/icons/Book.vue";
import Downloading from "@/components/icons/Downloading.vue";
import Blocks from "@/components/icons/Blocks.vue";
import type { TranslationsKeyType } from "@/types/translations-key.type.ts";
import { getPlatformName } from "@/lib/helpers/get-platform-name.ts";
import type { GithubReleaseLinkType } from "@/types/github-release-link.type.ts";

export const Routes = {
  "Home": {
    "Key" : "Home",
    "Name": "routes.home.name",
    "Icon": Compass,
    "Path": "/",
  },
  "Downloads": {
    "Key" : "Downloads",
    "Name": "routes.downloads.name",
    "Icon": Downloading,
    "Path": "/downloads",
  },
  "FAQ": {
    "Key" : "FAQ",
    "Name": "routes.faq.name",
    "Icon": Book,
    "Path": "/faq",
  },
  "Themes": {
    "Key" : "Themes",
    "Name": "routes.themes.name",
    "Icon": Blocks,
    "Path": "/themes",
  },
} as const;
export const RoutesArray: Array<{
  "Key" : string;
  "Name": TranslationsKeyType;
  "Icon": typeof Routes["Home"]["Icon"];
  "Path": `/${string}`;
}> = Object.values(Routes);
export const Redirects: {
  "left": Record<
    typeof Routes[keyof typeof Routes]["Path"],
    typeof Routes[keyof typeof Routes]["Path"]
  >;
  "right": Record<
    typeof Routes[keyof typeof Routes]["Path"],
    typeof Routes[keyof typeof Routes]["Path"]
  >;
} = {
  "left": {
    "/"         : "/downloads",
    "/downloads": "/faq",
    "/faq"      : "/themes",
    "/themes"   : "/",
  },
  "right": {
    "/downloads": "/",
    "/faq"      : "/downloads",
    "/themes"   : "/faq",
    "/"         : "/themes",
  },
};
export const Socials = {
  "Github": {
    "Home"      : "https://github.com/FreesmTeam/FreesmLauncher",
    "Issues"    : "https://github.com/FreesmTeam/FreesmLauncher/issues",
    "Contribute": "https://github.com/FreesmTeam/FreesmLauncher/blob/develop/docs/CONTRIBUTING.md",
    "Website"   : "https://github.com/FreesmTeam/website",
  },
  "Discord": {
    "Group": "https://discord.com/invite/6jjw4gjy4w",
  },
  "Telegram": {
    "Group": "https://t.me/freesmteam",
    "Chat" : "https://t.me/+DL82hkeJAq9kMTMy",
  },
};
export const TeamSocials: {
  "Maintainers": {
    "Key" : TranslationsKeyType;
    "List": Array<{
      "Name"       : string;
      "Link"       : string;
      "Badge"      : string;
      "Image"      : string;
      "Description": TranslationsKeyType;
    }>;
  };
  "Contributors": {
    "Key" : TranslationsKeyType;
    "List": Array<{
      "Link" : string;
      "Image": string;
    }>;
  };
  "Special": {
    "Key"    : TranslationsKeyType;
    "Entries": Array<{
      "Link"  : string;
      "Image" : string;
      "Label" : string;
      "Height": number;
    }>;
  };
} = {
  "Maintainers": {
    "Key" : "pages.home.team.maintainers.title",
    "List": [
      {
        "Name"       : "so5iso4ka",
        "Link"       : "https://github.com/so5iso4ka/",
        "Badge"      : "main developer",
        "Image"      : "https://avatars.githubusercontent.com/u/170882094?v=4",
        "Description": "pages.home.team.maintainers.list.so5iso4ka.description",
      },
      {
        "Name"       : "s0me1newithhand7s",
        "Link"       : "https://github.com/s0me1newithhand7s",
        "Badge"      : "creator",
        "Image"      : "https://avatars.githubusercontent.com/u/117505144?v=4",
        "Description": "pages.home.team.maintainers.list.s0me1newithhand7s.description",
      },
      {
        "Name"       : "windstone",
        "Link"       : "https://github.com/notwindstone/",
        "Badge"      : "creator",
        "Image"      : "https://avatars.githubusercontent.com/u/91563727?v=4",
        "Description": "pages.home.team.maintainers.list.windstone.description",
      },
    ],
  },
  "Contributors": {
    "Key" : "pages.home.team.contributors.title",
    "List": [
      {
        "Link" : "https://github.com/fractal-l",
        "Image": "https://avatars.githubusercontent.com/u/99148867?v=4",
      },
      {
        "Link" : "https://github.com/m3oweezed",
        "Image": "https://avatars.githubusercontent.com/u/76707795?v=4",
      },
      {
        "Link" : "https://github.com/HowXu",
        "Image": "https://avatars.githubusercontent.com/u/91002552?v=4",
      },
      {
        "Link" : "https://github.com/LunisCandle",
        "Image": "https://avatars.githubusercontent.com/u/93695520?v=4",
      },
      {
        "Link" : "https://github.com/erialsan",
        "Image": "https://avatars.githubusercontent.com/u/151856104?v=4",
      },
      {
        "Link" : "https://github.com/MiguVT",
        "Image": "https://avatars.githubusercontent.com/u/71216796?v=4",
      },
      {
        "Link" : "https://github.com/qEniuu",
        "Image": "https://avatars.githubusercontent.com/u/95589434?v=4",
      },
      {
        "Link" : "https://github.com/Impqxr",
        "Image": "https://avatars.githubusercontent.com/u/70816395?v=4",
      },
      {
        "Link" : "https://github.com/Octol1ttle",
        "Image": "https://avatars.githubusercontent.com/u/61277953?v=4",
      },
      {
        "Link" : "https://github.com/dkhex",
        "Image": "https://avatars.githubusercontent.com/u/33725237?v=4",
      },
      {
        "Link" : "https://github.com/viceversa03",
        "Image": "https://avatars.githubusercontent.com/u/109146971?v=4",
      },
      {
        "Link" : "https://github.com/Azarakash",
        "Image": "https://avatars.githubusercontent.com/u/228034665?v=4",
      },
      {
        "Link" : "https://github.com/mqsla",
        "Image": "https://avatars.githubusercontent.com/u/85938576?v=4",
      },
      {
        "Link" : "https://github.com/FoxyChipher",
        "Image": "https://avatars.githubusercontent.com/u/75834304?v=4",
      },
      {
        "Link" : "https://github.com/SophrTemin",
        "Image": "/deleted-avatar.webp",
      },
      {
        "Link" : "https://github.com/ventureoo",
        "Image": "https://avatars.githubusercontent.com/u/92667539?v=4",
      },
      {
        "Link" : "https://makura.su",
        "Image": "https://libravatar.org/avatar/00d5ea6fa6289f327137b6077d363930",
      },
      {
        "Link" : "https://github.com/CiccioBro17",
        "Image": "https://avatars.githubusercontent.com/u/203853964?v=4",
      },
      {
        "Link" : "https://github.com/Rzfan03",
        "Image": "https://avatars.githubusercontent.com/u/177092123?v=4",
      },
      {
        "Link" : "https://github.com/wongcallum",
        "Image": "https://avatars.githubusercontent.com/u/79430821?v=4",
      },
      {
        "Link" : "https://github.com/Prince527GitHub",
        "Image": "https://avatars.githubusercontent.com/u/75485262?v=4",
      },
      {
        "Link" : "https://github.com/iWisp360",
        "Image": "https://avatars.githubusercontent.com/u/114373500?v=4",
      },
      {
        "Link" : "https://t.me/chaoticbraincat",
        "Image": "/brainfluid.webp",
      },
      {
        "Link" : "https://notmtvk.pro",
        "Image": "/matveyka.webp",
      },
      {
        "Link" : "https://github.com/sn1pp",
        "Image": "https://avatars.githubusercontent.com/u/79652963?v=4",
      },
      {
        "Link" : "https://www.chess.com/member/fonaxchess",
        "Image": "/fonaxx.webp",
      },
      {
        "Link" : "https://github.com/Lamplions",
        "Image": "https://avatars.githubusercontent.com/u/161035224?v=4",
      },
    ],
  },
  "Special": {
    "Key"    : "pages.home.team.special.title",
    "Entries": [
      {
        "Link"  : "https://pineconemc.ru",
        "Image" : "https://pineconemc.ru/assets/svg/logo-darkmode.svg",
        "Label" : "PineconeMC",
        "Height": 48,
      },
      {
        "Link" : "https://github.com/Noctilune/ShatteredPrism",
        "Image": "https://raw.githubusercontent.com/Noctilune/ShatteredPrism/develop/program_info/shatteredprism-header.svg",
        "Label": "ShatteredPrism",

        /*
         * The empty spacing is bigger in ShatteredPrism logo than the ElyPrismLauncher one,
         * so we use another value
         */
        "Height": 64,
      },
    ],
  },
};

export const ExternalLinks = [
  {
    "Key" : "Discord",
    // Somehow this icon is not loaded by UnoCSS...
    "Icon": "i-simple-icons-discord",
    "Link": Socials.Discord.Group,
  },
  {
    "Key" : "Telegram",
    // Somehow this icon is not loaded by UnoCSS...
    "Icon": "i-mdi-telegram",
    "Link": Socials.Telegram.Group,
  },
] as const;

export const DownloadLinks: Array<{
  "Title": ReturnType<typeof getPlatformName>;
  "Links": Array<{
    "Icon" : string;
    "Name" : string;
    "Link" : GithubReleaseLinkType | `https://${string}`;
    "Extra": string;
  }>;
}> = [
  {
    "Title": "Windows",
    "Links": [
      {
        "Icon" : "i-mdi-microsoft-windows",
        "Name" : "Setup MSVC",
        "Link" : RuntimeDownloadLink.SetupMSVCX86,
        "Extra": ".exe, x86_64",
      },
      {
        "Icon" : "i-mdi-microsoft-windows",
        "Name" : "Setup MinGW",
        "Link" : RuntimeDownloadLink.SetupMinGW,
        "Extra": ".exe, x86_64",
      },
      {
        "Icon" : "i-simple-icons-arm",
        "Name" : "Setup MSVC",
        "Link" : RuntimeDownloadLink.SetupMSVCARM,
        "Extra": ".exe, aarch64",
      },
      {
        "Icon" : "i-mdi-microsoft-windows",
        "Name" : "Portable MSVC",
        "Link" : RuntimeDownloadLink.PortableMSVCX86,
        "Extra": ".zip, x86_64",
      },
      {
        "Icon" : "i-mdi-microsoft-windows",
        "Name" : "Portable MinGW",
        "Link" : RuntimeDownloadLink.PortableMinGW,
        "Extra": ".zip, x86_64",
      },
      {
        "Icon" : "i-simple-icons-arm",
        "Name" : "Portable MSVC",
        "Link" : RuntimeDownloadLink.PortableMSVCARM,
        "Extra": ".zip, aarch64",
      },
    ],
  },
  {
    "Title": "Linux",
    "Links": [
      {
        "Icon" : "i-simple-icons-nixos",
        "Name" : "Nix",
        "Link" : "https://github.com/FreesmTeam/FreesmLauncher/blob/develop/flake.nix",
        "Extra": "Flake",
      },
      {
        "Icon" : "i-simple-icons-archlinux",
        "Name" : "Arch",
        "Link" : "https://aur.archlinux.org/packages/freesmlauncher",
        "Extra": "AUR",
      },
      {
        "Icon" : "i-simple-icons-archlinux",
        "Name" : "Arch (bin)",
        "Link" : "https://aur.archlinux.org/packages/freesmlauncher-bin",
        "Extra": "AUR",
      },
      {
        "Icon" : "i-simple-icons-debian",
        "Name" : "Debian",
        "Link" : "https://github.com/FreesmTeam/freesm-deb-pkgbuild",
        "Extra": ".deb",
      },
      {
        "Icon" : "i-simple-icons-flatpak",
        "Name" : "Flatpak",
        "Link" : "https://github.com/FreesmTeam/flatpak",
        "Extra": ".flatpakrepo",
      },
      {
        "Icon" : "i-simple-icons-linux",
        "Name" : "Portable Qt5",
        "Link" : "https://github.com/FreesmTeam/FreesmLauncher/releases/download/sequoia-1.4.4/FreesmLauncher-Linux-Qt5-Portable-sequoia-1.4.4.tar.gz",
        "Extra": ".tar.gz (Freesm 1.4.4)",
      },
      {
        "Icon" : "i-simple-icons-linux",
        "Name" : "Portable Qt6",
        "Link" : RuntimeDownloadLink.Qt6Linux,
        "Extra": ".tar.gz",
      },
      {
        "Icon" : "i-simple-icons-linux",
        "Name" : "Portable",
        "Link" : RuntimeDownloadLink.AppImage,
        "Extra": ".AppImage",
      },
      {
        "Icon" : "i-simple-icons-gentoo",
        "Name" : "Gentoo",
        "Link" : "https://github.com/FreesmTeam/freesmlauncher-overlay",
        "Extra": "EBuild Overlay (unmaintained)",
      },
    ],
  },
  {
    "Title": "macOS",
    "Links": [
      {
        "Icon" : "i-simple-icons-apple",
        "Name" : "Portable",
        "Link" : RuntimeDownloadLink.macOS,
        "Extra": ".zip",
      },
    ],
  },
];

export const FooterLinks = [
  {
    "title": "footer.about.title",
    "links": [
      {
        "name": "footer.about.link.contribute",
        "link": Socials.Github.Contribute,
      },
      {
        "name": "footer.about.link.faq",
        "link": Routes.FAQ.Path,
      },
      {
        "name": "footer.about.link.download",
        "link": Routes.Downloads.Path,
      },
    ],
  },
  {
    "title": "footer.community.title",
    "links": [
      {
        "name": "footer.community.link.telegram-channel",
        "link": Socials.Telegram.Group,
      },
      {
        "name": "footer.community.link.telegram-chat",
        "link": Socials.Telegram.Chat,
      },
      {
        "name": "footer.community.link.discord",
        "link": Socials.Discord.Group,
      },
    ],
  },
  {
    "title": "footer.project.title",
    "links": [
      {
        "name": "footer.project.source-code",
        "link": Socials.Github.Home,
      },
      {
        "name": "footer.project.github-issues",
        "link": Socials.Github.Issues,
      },
      {
        "name": "footer.project.website",
        "link": Socials.Github.Website,
      },
    ],
  },
] as const;
