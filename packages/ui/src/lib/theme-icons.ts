// The main site serves these files, so other apps pass its origin.
export function getThemeIcons(origin = "") {
  return [
    { url: `${origin}/icon.png`, sizes: "48x48" },
    {
      url: `${origin}/icon-light.svg`,
      media: "(prefers-color-scheme: light)",
    },
    {
      url: `${origin}/icon-dark.svg`,
      media: "(prefers-color-scheme: dark)",
    },
  ];
}
