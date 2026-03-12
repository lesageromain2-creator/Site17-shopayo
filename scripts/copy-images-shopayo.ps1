# Copie BANQUE IMAGES\shopayo -> public\images (mapping explicite Shopayado)
# Site 17 — Le Shopayado. Lancer depuis : Site 17\frontend\scripts (ou depuis la racine du workspace).

$ScriptPath = if ($PSCommandPath) { $PSCommandPath } else { $MyInvocation.MyCommand.Path }
$ScriptDir = [System.IO.Path]::GetDirectoryName($ScriptPath)
# Remonter jusqu'au dossier "Site 17"
$dir = $ScriptDir
while ($dir -and [System.IO.Path]::GetFileName($dir) -ne "Site 17") { $dir = [System.IO.Path]::GetDirectoryName($dir) }
if (-not $dir) { Write-Error "Dossier Site 17 introuvable."; exit 1 }
$Site17Root = $dir
$WorkspaceRoot = [System.IO.Path]::GetDirectoryName($Site17Root)
$FrontendRoot = Join-Path $Site17Root "frontend"
$Shopayo = Join-Path (Join-Path $WorkspaceRoot "BANQUE IMAGES") "shopayo"
$Carousel = Join-Path $Shopayo "carroussel"
$Target = Join-Path (Join-Path $FrontendRoot "public") "images"
$TargetCarousel = Join-Path $Target "carousel"

if (-not (Test-Path $Target)) { New-Item -ItemType Directory -Path $Target -Force | Out-Null }
if (-not (Test-Path $TargetCarousel)) { New-Item -ItemType Directory -Path $TargetCarousel -Force | Out-Null }

# Mapping explicite : fichier source dans shopayo -> nom de destination (hero, about, gallery-1..6)
$mapping = @(
    @{ src = "presentation .png"; dest = "hero.png" },
    @{ src = "proprietaire.png"; dest = "about.png" },
    @{ src = "dessin.png"; dest = "gallery-1.png" },
    @{ src = "dessin2.png"; dest = "gallery-2.png" },
    @{ src = "dessin3.png"; dest = "gallery-3.png" },
    @{ src = "dessin4.png"; dest = "gallery-4.png" },
    @{ src = "boutique.png"; dest = "gallery-5.png" },
    @{ pattern = "Capture*124951.png"; dest = "gallery-6.png" }
)

foreach ($m in $mapping) {
    $srcPath = $null
    if ($m.src) {
        $srcPath = Join-Path $Shopayo $m.src
    } elseif ($m.pattern) {
        $found = Get-ChildItem -Path $Shopayo -File -ErrorAction SilentlyContinue | Where-Object { $_.Name -like $m.pattern } | Select-Object -First 1
        if ($found) { $srcPath = $found.FullName }
    }
    if ($srcPath -and (Test-Path $srcPath)) {
        $destPath = Join-Path $Target $m.dest
        Copy-Item -Path $srcPath -Destination $destPath -Force
        Write-Host "Copie: $([System.IO.Path]::GetFileName($srcPath)) -> $($m.dest)"
    } else {
        $name = if ($m.src) { $m.src } else { $m.pattern }
        Write-Host "Absent: $name" -ForegroundColor Yellow
    }
}

# Logos carousel depuis shopayo\carroussel
if (Test-Path $Carousel) {
    Get-ChildItem -Path $Carousel -File -ErrorAction SilentlyContinue | ForEach-Object {
        Copy-Item -Path $_.FullName -Destination (Join-Path $TargetCarousel $_.Name) -Force
        Write-Host "Carousel: $($_.Name)"
    }
}

Write-Host "Termine. Images: $Target" -ForegroundColor Green
