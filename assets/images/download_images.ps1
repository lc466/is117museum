<#
PowerShell script to download images listed in `images_manifest.json` into this folder

Usage:
  1. Fill in `images_manifest.json` with public-domain / CC0 / CC-BY URLs (Wikimedia Commons or Flickr CC).
  2. Run this script in PowerShell (Windows):
       .\download_images.ps1
  3. If ImageMagick (`magick`) is installed, the script will convert images to WebP.

Notes:
 - This script does NOT search the web. Add direct file URLs to the manifest.
 - Ensure you verify licensing and include attribution in `images_manifest.json`.
#>

$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Definition
$manifestPath = Join-Path $scriptDir 'images_manifest.json'
$outDir = $scriptDir

if (-not (Test-Path $manifestPath)) {
    Write-Error "Manifest not found: $manifestPath"
    exit 1
}

$json = Get-Content $manifestPath -Raw | ConvertFrom-Json

if (-not $json.images) {
    Write-Error "No images array found in manifest."
    exit 1
}

Write-Host "Downloading images to: $outDir`n"

foreach ($group in $json.images) {
    $exhibit = $group.exhibit
    foreach ($item in $group.items) {
        if ([string]::IsNullOrWhiteSpace($item.url)) {
            Write-Host "Skipping (no URL): $($item.filename) — add a URL in images_manifest.json" -ForegroundColor Yellow
            continue
        }
        $target = Join-Path $outDir $item.filename
        try {
            Write-Host "Downloading $($item.url) -> $target"
            Invoke-WebRequest -Uri $item.url -OutFile $target -UseBasicParsing -ErrorAction Stop
        }
        catch {
            Write-Warning "Failed to download $($item.url): $($_.Exception.Message)"
            continue
        }
        # attempt conversion to webp if ImageMagick is available
        if (Get-Command magick -ErrorAction SilentlyContinue) {
            $webpTarget = [System.IO.Path]::ChangeExtension($target, '.webp')
            Write-Host "Converting to WebP: $webpTarget"
            & magick $target $webpTarget
            if (Test-Path $webpTarget) {
                Remove-Item $target -ErrorAction SilentlyContinue
            }
        }
    }
}

Write-Host "Done. Verify licensing and update attribution in images_manifest.json." -ForegroundColor Green
