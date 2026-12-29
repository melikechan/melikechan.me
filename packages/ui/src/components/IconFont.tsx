// Every icon used in the apps and packages. Only these are downloaded.
const ICONS = [
  "check",
  "chevron_left",
  "chevron_right",
  "close",
  "computer",
  "content_copy",
  "dark_mode",
  "light_mode",
  "pause",
  "play_arrow",
  "radio_button_checked",
  "zoom_in",
  "zoom_out",
];

export function IconFont() {
  // Google requires the names in alphabetical order.
  const names = ICONS.toSorted().join(",");

  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link
        rel="preconnect"
        href="https://fonts.gstatic.com"
        crossOrigin="anonymous"
      />
      <link
        rel="stylesheet"
        href={`https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined&icon_names=${names}&display=swap`}
      />
    </>
  );
}
