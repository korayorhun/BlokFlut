<#
.SYNOPSIS
  Opens a BlokFlut page in headless Edge (or Chrome) and prints the result.

.DESCRIPTION
  Start the local server first (service workers and fetch need http, not file://):
    python -I -m http.server 8765 --bind 127.0.0.1 --directory <repo root>

  Default: dumps the DOM once the page settles and prints the text of <pre id="out">.
  The test page writes its report there; the exit code is 1 unless the report says "RESULT: PASS".

  -Screenshot <png>  saves a screenshot instead (window size from -Size).
  -Dark              asks the page for the dark color scheme.

  A throwaway browser profile is used, so the user's own browser profile is never touched.
#>
param(
  [string]$Url = 'http://127.0.0.1:8765/tests/',
  [string]$Screenshot,
  [string]$Size = '1400,900',
  [switch]$Dark,
  [int]$Budget = 8000,
  [int]$TimeoutSec = 90
)
$ErrorActionPreference = 'Stop'

$candidates = @(
  "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe",
  "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe",
  "$env:ProgramFiles\Google\Chrome\Application\chrome.exe",
  "${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe"
)
$browser = $candidates | Where-Object { $_ -and (Test-Path $_) } | Select-Object -First 1
if (-not $browser) { throw 'Edge or Chrome was not found.' }

$profileDir = Join-Path $env:TEMP ('blokflut-headless-' + [guid]::NewGuid().ToString('N'))
$outFile = "$profileDir.out.txt"
$errFile = "$profileDir.err.txt"

$browserArgs = @(
  '--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check',
  '--disable-extensions', '--hide-scrollbars', '--mute-audio',
  '--autoplay-policy=no-user-gesture-required',
  "--user-data-dir=`"$profileDir`"",
  "--virtual-time-budget=$Budget",
  "--window-size=$Size"
)
if ($Dark) { $browserArgs += @('--force-dark-mode', '--blink-settings=preferredColorScheme=0') }
if ($Screenshot) {
  $shot = [IO.Path]::GetFullPath($Screenshot)
  New-Item -ItemType Directory -Force (Split-Path $shot) | Out-Null
  $browserArgs += "--screenshot=`"$shot`""
} else {
  $browserArgs += '--dump-dom'
}
$browserArgs += "`"$Url`""

$proc = Start-Process -FilePath $browser -ArgumentList $browserArgs -PassThru -NoNewWindow `
  -RedirectStandardOutput $outFile -RedirectStandardError $errFile
if (-not $proc.WaitForExit($TimeoutSec * 1000)) {
  try { $proc.Kill($true) } catch { }
  throw "Browser did not finish within $TimeoutSec s."
}

try {
  if ($Screenshot) {
    if (-not (Test-Path $shot)) { throw "Screenshot was not written: $shot" }
    "Screenshot: $shot"
    exit 0
  }
  $dom = Get-Content -Raw -Encoding UTF8 $outFile
  $m = [regex]::Match($dom, '<pre id="out"[^>]*>([\s\S]*?)</pre>')
  if (-not $m.Success) {
    'No <pre id="out"> in the page. First 2000 characters of the DOM:'
    $dom.Substring(0, [Math]::Min(2000, $dom.Length))
    exit 1
  }
  $text = [System.Net.WebUtility]::HtmlDecode($m.Groups[1].Value)
  $text
  if ($text -match 'RESULT: PASS') { exit 0 }
  # A FAIL report, or a page that never finished (raise -Budget if a slow machine stops it early).
  exit 1
} finally {
  Start-Sleep -Milliseconds 300
  Remove-Item -Recurse -Force $profileDir, $outFile, $errFile -ErrorAction SilentlyContinue
}
