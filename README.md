# Ciné Roulette v4.0 — Multi-user preview

## 1. Backup before deployment
On every device using v3.3, Settings > Export personal data. Keep each JSON separately. Keep the existing GitHub commit as rollback. Do not clear browser storage. Use the same production domain to retain local data.

## 2. Supabase
Create a project at https://supabase.com/dashboard. Open SQL Editor, New query, paste schema.sql and Run once on a new project. Authentication > Providers > Email: enable email/password. Keep email confirmation enabled; configure SMTP for production email delivery (default email delivery may be restricted). Authentication > URL Configuration: Site URL https://cine-roulette-1.vercel.app and add https://cine-roulette-1.vercel.app/ to redirect URLs. No Google provider needed.

## 3. Vercel
Existing project > Settings > Environment Variables, Production:
- SUPABASE_URL: project URL from Supabase Connect / project settings.
- SUPABASE_ANON_KEY: public anon key (or publishable key), never service_role.
- TMDB_TOKEN: TMDB API Read Access Token (Bearer token, without the word Bearer).
Upload contents of this ZIP to existing GitHub repo root, including api/ directory. Framework preset Other, no build command, root directory same as previous. Redeploy after setting variables. Node runtime 20+ required. No secrets in GitHub. Check /api/config returns only public URL/key. /api/tmdb is a constrained public proxy; monitor quota, add rate limiting before broad promotion.

## 4. Create owner
Open production site, Sign in / Register, register email and password, confirm email, sign in. Supabase Authentication > Users: copy your user UUID. SQL Editor run:
```sql
insert into public.owners(id) values ('YOUR-USER-UUID');
```
Replace placeholder with actual UUID. Sign out/in. Owner dashboard appears under Settings. Other registered users are Members. Roles enforced via RLS; only SQL administrator can grant/revoke owner. Account listing is read-only. Public catalog publishing replaces catalog snapshot with your current collection; existing local collections retain their movies. It is not a global forced-delete feature.

## 5. Migration and sync
Sign in on each old browser, accept merge prompt or Settings > Merge legacy data. Legacy watched/saved are unioned, ratings prompt on conflict, roll history merges by maximum occurrence count per film (old history has no event IDs/timestamps; exact cross-device dedup is impossible). Keep backup files. New watches have dates; older watches do not. Sync now or wait for periodic sync (15s). Concurrent edits use optimistic revision checking; on conflict export backup, reload, merge manually; do not assume automatic conflict resolution. Draft recovery offered on login. Guest data stays separate. Personal dashboard is Statistics. Owner dashboard is Settings. Analytics is opt-in, counts browser IDs not people, excludes owner, 30-day aggregates; direct event ingestion is not bot-proof. No cross-device guest identity. Delete account removes member account and personal row, not previously collected pseudonymous aggregate events. For retention periodically run DELETE FROM public.events WHERE created_at < now() - interval '90 days'; schedule separately if desired. Privacy notice must be reviewed before public launch.

## 6. Acceptance tests (manual, not executed against live service)
1. Guest on incognito: roll, sound, poster, save, watched; another browser remains independent.
2. Register member, confirm email, sign in; save and sync; sign in same account on second device; verify status/history. Sign out; guest data restored.
3. Two members: verify no cross-account personal data via Supabase REST with each JWT. Member cannot insert owners, publish catalog or call analytics/list_accounts. Guest cannot read personal data. Owner can publish and read aggregates.
4. Import each legacy backup; verify 130 default films and duplicate handling; check ratings and history. Test simultaneous writes; conflict notice and export recovery.
5. Enable analytics in guest settings, roll; owner refreshes analytics. Disable consent; no new events. Check account deletion with disposable member.
6. Check mobile/desktop layout, reduced motion, sound toggle, TMDB errors, offline and reconnect. Check no secret token in browser/network responses. Verify password reset email and redirect.

## Limitations
This is a source preview, not a production-certified release. JavaScript syntax and local helper tests only; Supabase SQL, live auth, RLS, browser UI and Vercel deployment require manual verification. Personal stats are basic counts, average rating, directors and dated monthly activity; no full genre/country or viewing-time dashboard. Admin stats are basic event counts/daily/film lists and read-only account listing, not a full user administration suite. No automatic conflict merge or background offline sync. Public catalog changes do not forcibly remove movies from existing collections. Do not deploy over production until staging tests pass.
