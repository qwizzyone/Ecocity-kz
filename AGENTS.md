<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Application structure
- Keep the shared navigation and footer in the root shell and each main page in its own file route so all sections remain independently accessible.
- Keep educational fixtures and their explicit source label in a shared browser-safe module; no screen may present fixtures as live environmental measurements.
- Read current and forecast air quality from Open-Meteo / CAMS through the shared air-quality module; never fall back to educational fixtures, because model estimates and unavailable readings must not be confused.
- Keep a shared TanStack Query snapshot for every screen and refresh action so data and timestamps remain consistent.
- Serve EcoAssistant through a bounded, same-origin streaming app route with server-supplied air-quality context and enforced topic refusals; never accept caller-supplied system instructions or model selection.
- Share chat state in the root provider so the floating widget and dedicated page retain one conversation and cannot submit overlapping requests.
- Define visual roles and responsive layouts in the global design system and use shared UI button variants to keep pages consistent.
- Keep city context, pollutant definitions, educational articles and source links in browser-safe content modules shared by the catalog, charts and AI assistant to avoid conflicting information.
- Store downloaded photos as CDN asset pointers and retain their source-page references; no downloaded binary belongs in the repository.
