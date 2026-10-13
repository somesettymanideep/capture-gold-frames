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

- Use the shared PageHero for service-detail banners as well as other standard page banners so their image framing, spacing, and typography remain consistent.
- Derive service-detail photo sets from the shared service and uploaded-gallery configuration; use the real portfolio as a fallback when a matching service upload is unavailable, so sample imagery cannot reappear in detail views.

- Contact/consultation form submissions are saved server-side to the `contact_submissions` table via `submitEnquiry` before the WhatsApp handoff, so no enquiry is lost if messaging fails.
- Licensed React Bits registries must reference REACTBITS_LICENSE_KEY through environment substitution; never commit credentials or import a block before the authenticated CLI installation succeeds.
