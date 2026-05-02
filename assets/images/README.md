Images workflow and how to fetch public-domain assets for this project

Folder: assets/images/

What I added:
- `images_manifest.json` — a manifest listing desired images per exhibit (placeholders).
- `download_images.ps1` — PowerShell script that downloads URLs from the manifest and optionally converts to WebP using ImageMagick.

How to use:
1. Open `images_manifest.json` and replace empty `url` fields with direct file URLs from Wikimedia Commons or Flickr CC (public domain / CC0 / CC-BY).
   - Example Wikimedia Commons search page:
     https://commons.wikimedia.org/w/index.php?search=Game+Boy
   - To get a direct image URL on Wikimedia Commons: open the file page and right-click the image → 'Open image in new tab' and copy that URL.
2. Run PowerShell in this folder and execute:
   ```powershell
   .\download_images.ps1
   ```
3. If ImageMagick is installed and on your PATH (`magick` command), the script will convert downloaded images to WebP and remove the originals.
4. After download, verify each file's license and add a full attribution string in the `attribution` field of `images_manifest.json`.

Recommended search queries (copy into Wikimedia Commons / Flickr CC):
- Timeline: "Spacewar PDP-1", "Pong arcade cabinet", "Atari 2600"
- Arcade & Console: "Pong arcade machine", "Atari 2600 console", "Game Boy DMG-01"
- Tech: "MOS 6502", "console PCB", "VGA card 1990s"
- Studio: "game design sketch", "level design sketch"
- Community: "fan art mosaic", "speedrun" (use licensed media)

License notes:
- Prefer public domain (PD) or CC0 assets. CC-BY is acceptable if you include the required attribution.
- Do NOT include copyrighted artwork without permission. For modern commercial titles, use official press kits with explicit reuse rights or user-submitted screenshots you control.

If you want, I can search Wikimedia Commons for candidate images (public domain/CC0) and fill the manifest with direct URLs — give me permission and I'll perform the web search and add results.
