# Keystone Digital Holdings style guide

## Color and type

| Role | Token | Color |
| --- | --- | --- |
| Page navy | `--navy` | `#0E1420` |
| Raised surfaces | `--raised` | `#151E2D` |
| Decorative rules | `--rule` | `#263447` |
| Slate brand mark | `--slate` | `#6D8594` |
| Secondary text | `--mist` | `#ADBCCB` |
| Primary text | `--white` | `#F5F7FA` |
| Signal, links and focus | `--cyan` | `#27B4E8` |

Cyan contrast is 7.70:1 on page navy and 6.99:1 on raised navy. Use navy text on cyan buttons. Reserve slate for the KH mark and decorative traces. Use Mist for secondary text.

Headlines use Manrope ExtraBold with tight tracking. Body copy uses Inter at 16–19 px with a line height around 1.65. Section and clearance labels use system monospace. The Manrope and Inter Latin variable fonts and their OFL licenses are in `assets/`.

## Layout and components

- Center the page in a container up to 1200 px wide. Use 21 px side gutters on small screens and 36–56 px on wider screens.
- Use 58 px section spacing on small screens and up to 94 px on desktop. Use 12–17 px between related controls and cards.
- Use the outlined node and the one-pixel circuit trace to connect related content. Reserve the one-time line animation for the homepage hero and respect reduced motion.
- Keep the primary and secondary buttons visually distinct, with readable text labels and visible cyan focus. Use concise outcome copy and a buyer line in product cards.
- Present the Synchronicity tier as the shared decision authority underneath the SyncPass and PoliSync tier. Use the clearance graphic to illustrate possible decisions.
- Use the SVGs under `assets/brand/` for wordmarks and the KH lockup. Use the navy set on dark surfaces. For export to white backgrounds, the white set uses dark lettering and a darker cyan for legibility. The product glyphs are provisional pending the reference sheet.

## Maintenance

GitHub Pages serves the repository root as plain HTML. Test from the repository root with a local static server. Maintain shared navigation and footer in all eight site pages, including `/get/` with its relative paths and `404.html` with root-relative paths. The contact form prepares an email draft through the visitor’s mail client.
