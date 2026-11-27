# Xtream TV (EN)

English-language version of the TizenBrew module [`tizenbrew-xtreamtv`](https://www.npmjs.com/package/tizenbrew-xtreamtv) v1.0.5 (MIT), originally in Brazilian Portuguese.

This version includes translated on-screen text, expanded Samsung remote-key handling, and playback diagnostics/retry behavior. Version `1.0.5-en.3` also prevents API-error diagnostics from retaining request query strings and removes query strings from previously saved diagnostic entries when the app starts.

## Install in TizenBrew

Add the module in TizenBrew's module manager:

- From GitHub: `gh/<your-github-user>/<this-repo>`
- From npm (if published): `npm/xtreamtv-en`

For GitHub installation, the repository must be public and `package.json` must be at its root.

## Credentials and diagnostics

The app stores provider credentials in the TV app's local storage using the same keys as the original module. A login saved in one version can therefore be available to the other on the same TV. Use a trusted network and HTTPS when your provider supports it. Choose **Settings > Sign Out** before transferring or disposing of the TV.

Diagnostic entries are also stored in the TV app's local storage and may include TV/browser runtime details. API-error entries retain the request endpoint but not its query string, where the provider username and password are sent. Previously saved diagnostic URLs are sanitized when this version starts. The module does not upload diagnostic entries.

## Source and build

The original editable source and build configuration were not present in the supplied archives or the upstream npm package. `src/app.js` is a recovered, readable copy of the supplied compiled app bundle; it is not represented as the upstream original source. `npm run build` reproducibly stages that recovered app and its supplied assets into `dist/`. Run `npm test` to verify the source/distribution match and the diagnostic URL sanitization behavior. A future source-level rewrite should replace this recovery once the original project is available.

## Credits and license

Original module: `tizenbrew-xtreamtv` (MIT). Translation and changes are MIT-licensed; see [LICENSE](LICENSE).
