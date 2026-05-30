$ErrorActionPreference = "Stop"

$root = Split-Path -Parent $PSScriptRoot
$imageDir = Join-Path $root "public/images"
New-Item -ItemType Directory -Force -Path $imageDir | Out-Null

$assets = @(
  "bathroom.jpg",
  "ea-logga-transparant.png",
  "eabyggdetalj.jpeg",
  "eabyggdetalj-loggo-transparent.png",
  "house.jpg",
  "house-construction.jpg",
  "livingroom.jpg",
  "cert.png"
)

foreach ($asset in $assets) {
  $url = "https://eabyggdetalj.se/images/$asset"
  $out = Join-Path $imageDir $asset
  curl.exe -L --fail --silent --show-error --output $out $url
  if ((Get-Item $out).Length -lt 1024) {
    throw "Downloaded asset is too small: $asset"
  }
}

Write-Host "Downloaded $($assets.Count) assets to $imageDir"
