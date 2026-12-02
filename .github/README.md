# Dynamic Images for Umbraco

[![Downloads](https://img.shields.io/nuget/dt/Umbraco.Community.DynamicImages?color=cc9900)](https://www.nuget.org/packages/Umbraco.Community.DynamicImages/)
[![NuGet](https://img.shields.io/nuget/vpre/Umbraco.Community.DynamicImages?color=0273B3)](https://www.nuget.org/packages/Umbraco.Community.DynamicImages)
[![GitHub license](https://img.shields.io/github/license/prjseal/Umbraco.Community.DynamicImages?color=8AB803)](../LICENSE)

Generate Open Graph / social share images from your content automatically, and design them in the
backoffice instead of writing configuration by hand.

When an editor publishes a page, Dynamic Images composites your text, images and category badges
over a base image, saves the result to the media library, and sets it on the page's media picker -
all within the publish that is already running. What gets drawn is a **template**: a canvas and a
stack of layers you build by dragging properties onto an artboard.

<img alt="The Dynamic Images designer" src="../docs/screenshots/02-designer.png">

## Installation

Add the package to an existing Umbraco website (17.8.2 or later) from NuGet:

```
dotnet add package Umbraco.Community.DynamicImages
```

On first start the package creates its tables, installs a media type for font files, and a
relation type that marks the images it generates.

The **Administrators** group is given the section on install. To give it to anyone else, grant it
to their group: **Users → User Groups → (your group) → Sections → Dynamic Images**.

## Getting started

1. **Add a font.** Dynamic Images → the **Fonts** tree's ⋯ → *Create…*. Text layers cannot render
   without one.
2. **Create a template.** Dynamic Images → the **Templates** tree's ⋯ → *Create…* → **Template**.
3. **In Settings**, choose the document types it applies to and the media picker property the
   generated image should be written to.
4. **In Design**, pick a base image, then drag properties from the left onto the canvas.
5. **In Preview & test**, pick a real page and check the render.
6. Publish a page of that type. The image is generated and attached.

<img alt="The templates overview" src="../docs/screenshots/01-overview.png">
<img alt="Preview and test" src="../docs/screenshots/03-preview.png">
<img alt="Fonts" src="../docs/screenshots/04-fonts.png">

## Documentation

Full documentation - organising templates and fonts, the designer, layer types, anchored and
relative positioning, shapes and gradients, badge layout, text bindings, overflow handling, web
fonts, permissions, configuration, Umbraco Cloud notes and uSync - is in
[the package README](../src/DynamicImages/README.md), which is also what ships on NuGet.

Release notes are in [the changelog](../src/DynamicImages/CHANGELOG.md).

## Repository layout

| Path | What it is |
|---|---|
| `src/DynamicImages` | The package itself |
| `src/DynamicImages/Client` | The backoffice client (Lit + Vite). The built bundle is committed under `wwwroot/App_Plugins` |
| `src/DynamicImages/Client/e2e` | Playwright end-to-end specs, run against a booted test site |
| `src/DynamicImages.uSync` | The optional uSync companion package - see [its README](../src/DynamicImages.uSync/README.md) |
| `src/DynamicImages.TestSite.Clean` | An Umbraco 17 site built on the [Clean Starter Kit](https://github.com/prjseal/Clean) (7.x) - see [its README](../src/DynamicImages.TestSite.Clean/README.md) |
| `test/DynamicImages.Tests` | .NET tests for the renderer, text fitting, layout, the services, trees and uSync serializers |

## Building

```
dotnet build src/DynamicImages.sln
dotnet test src/DynamicImages.sln
```

To rebuild the backoffice client:

```
cd src/DynamicImages/Client
npm ci
npm run typecheck
npm test               # fast unit tests (node)
npm run test:browser   # layout tests in real Chromium
npm run build          # writes ../wwwroot/App_Plugins/DynamicImages
```

That build output is committed, so commit it alongside the source change that produced it - CI
fails if the committed bundle doesn't match its source.

The end-to-end suite (`npm run test:e2e`) boots the test site and drives the backoffice, so it
takes minutes rather than seconds; it isn't part of `npm test` or CI's checks.
[CLAUDE.md](../CLAUDE.md#end-to-end-tests) has the details, including running it against a site
you already have running.

## Contributing

Contributions to this package are most welcome! Please read the
[Contributing Guidelines](CONTRIBUTING.md).

## Acknowledgments

Built by [Paul Seal](https://github.com/prjseal). Image compositing by
[SixLabors.ImageSharp.Drawing](https://github.com/SixLabors/ImageSharp.Drawing).
