param(
    [string]$BrowserPath = "",
    [switch]$KeepEvidence
)

$ErrorActionPreference = "Stop"

$root = Split-Path $PSScriptRoot -Parent
$temp = $null
$previousLocation = (Get-Location).Path

try {
    Set-Location $root

    if (!(Test-Path "store-preview.html")) {
        throw "STORE_PREVIEW_NOT_FOUND"
    }

    if (!$BrowserPath) {
        $candidates = @(
            "$env:ProgramFiles\Google\Chrome\Application\chrome.exe"
            ([Environment]::GetEnvironmentVariable("ProgramFiles(x86)") + "\Google\Chrome\Application\chrome.exe")
            "$env:LOCALAPPDATA\Google\Chrome\Application\chrome.exe"
            "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe"
            ([Environment]::GetEnvironmentVariable("ProgramFiles(x86)") + "\Microsoft\Edge\Application\msedge.exe")
        )

        $BrowserPath = $candidates |
            Where-Object { Test-Path -LiteralPath $_ } |
            Select-Object -First 1
    }

    if (!$BrowserPath -or !(Test-Path -LiteralPath $BrowserPath -PathType Leaf)) {
        throw "SUPPORTED_BROWSER_NOT_FOUND"
    }

    $temp = Join-Path ([System.IO.Path]::GetTempPath()) (
        "lumora-store-browser-" + [guid]::NewGuid().ToString("N")
    )

    New-Item -ItemType Directory -Path $temp | Out-Null

    [System.IO.File]::WriteAllText(
        (Join-Path $temp "package.json"),
        '{"name":"lumora-browser-qa","version":"1.0.0","private":true}',
        (New-Object System.Text.UTF8Encoding($false))
    )

    & npm.cmd install --prefix $temp --ignore-scripts --no-audit --no-fund playwright@1.65.2

    if ($LASTEXITCODE -ne 0) {
        throw "PLAYWRIGHT_INSTALL_FAILED"
    }

    & node "tests/store/customerJourney.browser.mjs" $temp $BrowserPath

    if ($LASTEXITCODE -ne 0) {
        throw "BROWSER_RUNNER_FAILED"
    }

    $resultPath = Join-Path $temp "evidence\results.json"

    if (!(Test-Path -LiteralPath $resultPath)) {
        throw "BROWSER_RESULTS_MISSING"
    }

    $result = Get-Content -LiteralPath $resultPath -Raw |
        ConvertFrom-Json

    if (
        $result.failed -ne 0 -or
        $result.passed -ne 32 -or
        $result.results.Count -ne 32
    ) {
        throw "BROWSER_ACCEPTANCE_FAILED"
    }

    Write-Host "BROWSER_ACCEPTANCE=32/32"

    if (!$KeepEvidence) {
        Remove-Item -LiteralPath $temp -Recurse -Force
        $temp = $null
    }

} finally {
    if ($temp -and (Test-Path -LiteralPath $temp)) {
        Write-Host "EVIDENCE_DIRECTORY=$temp\evidence"
    }

    Set-Location $previousLocation
}
