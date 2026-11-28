# Optional: fetch licensed illustrative visuals. Run from the project root.
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$dest = Join-Path $root 'public\estate-art'
$items = @(
    @{Name='villa'; Id='WaC-JFfF21M'},
    @{Name='tower'; Id='7-RQG77comI'},
    @{Name='office'; Id='FuV1hSe2FQs'}
)
Add-Type -AssemblyName System.Drawing
foreach ($item in $items) {
    $tmp = Join-Path $dest ($item.Name + '.download')
    try {
        $url = 'https://unsplash.com/photos/' + $item.Id + '/download?force=true&w=1800'
        Invoke-WebRequest -Uri $url -UseBasicParsing -OutFile $tmp -TimeoutSec 45
        $image = [System.Drawing.Image]::FromFile($tmp)
        try {
            $target = Join-Path $dest ($item.Name + '.jpg')
            $image.Save($target, [System.Drawing.Imaging.ImageFormat]::Jpeg)
        } finally { $image.Dispose() }
        Write-Host ('Installed ' + $item.Name + '.jpg') -ForegroundColor Green
    } catch { Write-Warning ('Could not install ' + $item.Name + ': ' + $_.Exception.Message) }
    finally { if (Test-Path $tmp) { Remove-Item $tmp -Force } }
}
Get-ChildItem $dest -Filter '*.jpg' | Select-Object Name,Length
