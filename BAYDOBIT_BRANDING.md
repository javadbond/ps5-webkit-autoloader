# BuydoBit branding notes

This source tree is a branded derivative of `itsPLK/ps5-webkit-autoloader` v0.9.0.

## What is branded
- PC setup/installer page served by the Windows host.
- Cached PS5 Autoloader page shown after the homescreen shortcut is opened.
- PS5 homescreen title and icon.
- Windows/Linux PC host output name and icon.

## Install behavior
The original title ID `WKAL00001` is intentionally retained. Installing this branded build over an existing upstream WebKit Autoloader installation updates the same homescreen shortcut instead of creating a second shortcut. The cached page is still stored on the PS5, so each console needs the one-time setup from the BuydoBit PC host; after that, the shortcut runs from its local cache.

## Build requirements
The source ZIP provided for customization does not include initialized Git submodules. To build the ELF and PC host, use a Git clone with recursive submodules, or initialize the submodules in a complete checkout (`git submodule update --init --recursive`). The upstream PS5 SDK Docker image/toolchain is also required for the installer ELF. GitHub Actions builds the Windows `.exe` from the generated host Python script.

## Attribution and license
The exploit/runtime implementation and payload flow are retained from the upstream project. Preserve `LICENSE` and upstream credits when redistributing this derivative. The project is GPL-3.0.

## Store text customization

The main PS5 page stores its presentation copy in `frontend/autoloader/app.js`; its layout is in `frontend/autoloader/style.css`. The first-time User's Guide installer copy is in `frontend/installer-page/index.html`. Current sample copy includes `REPAIR · SELL · SERVICES`, the Persian service description, `031-32216300`, and `www.BuydoBit.com`. Keep Persian elements RTL (`dir=rtl`, `lang=fa`) and web/phone details LTR (`dir=ltr`). Rebuild both the installer and PC host after editing so the host embeds the new page and matching installer.
