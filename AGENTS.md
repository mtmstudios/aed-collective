<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep public CTA fill, border, text, and hover tokens separate from area-highlight tokens so button changes cannot recolor editorial sections; override CTA tokens through the existing area theme and use the shared Button area/areaOutline variants for public form actions without changing internal tool variants.
- Keep neuland cooperation partners in a dedicated data module, separate from the aed partner list, so neuland edits cannot alter the home page.
- Use the shared portrait-based selector for both public 2027 jury views; retain the complete roster so adding a portrait restores visibility without re-entering member data.
- Register CDN portrait replacements in the image manifest using their asset URL as the rights key, so the existing public credit loader resolves them without changing older photographs' rights.
- Register CDN event photos in the image manifest with the event category and asset URL as rights key, so uploaded program photos appear in the existing image directory.
- Keep aed STUDIO content at its dedicated route and home section, separate from program events and filters, so its navigation stays independent.
