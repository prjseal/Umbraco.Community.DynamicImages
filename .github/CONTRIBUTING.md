# Contributing Guidelines

Contributions to this package are most welcome!

There is a test site in the solution to make working with this repository easier:
`src/DynamicImages.TestSite.Clean`, an Umbraco site built on the Clean Starter Kit. On its first
boot it installs unattended and imports its content, media and an "Article OG image" template
through uSync, which takes a few minutes. Its [README](../src/DynamicImages.TestSite.Clean/README.md)
has the details.

To log in, copy `appsettings.Local.json.example` to `appsettings.Local.json` in the test site
before the first boot. The backoffice login is the unattended admin it defines
(`test@example.com` / `CHANGE-ME-local-only-1234` unless you change it). Those values are
throwaway and only for local use. `appsettings.Local.json` is git-ignored and only read in a
Debug build; a Release build reads `Umbraco__CMS__Unattended__*` environment variables instead.

Before opening a pull request, run the checks in [the README](README.md#building). If you
changed the backoffice client, commit the rebuilt bundle with it.
