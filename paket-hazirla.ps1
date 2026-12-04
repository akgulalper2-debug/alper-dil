# ALPER RUSSIAN — alperakgul.com için site paketi hazırlar.
# Çalıştırma (PowerShell):  & "C:\Users\akgul\OneDrive\Belgeler\KISISEL_PROJELER\alper-russian\paket-hazirla.ps1"
# Sonuç: ..\alper-russian-site\dil\  (sunucuya yüklenecek klasör) ve ..\alper-russian-site\dil.zip
# Yalnızca uygulamanın çalışması için gereken dosyalar kopyalanır; PLAN/README/test raporu ve bu betik pakete girmez.
$ErrorActionPreference = 'Stop'
$src  = $PSScriptRoot
$root = Join-Path (Split-Path $src -Parent) 'alper-russian-site'
$dst  = Join-Path $root 'dil'

# Eski paketi yalnız kendi klasöründe sil (başka hiçbir yere dokunmaz)
if (Test-Path $dst) { Remove-Item -Recurse -Force $dst -Confirm:$false }
New-Item -ItemType Directory -Force $dst | Out-Null

foreach ($f in 'index.html', 'manifest.webmanifest', 'sw.js') { Copy-Item (Join-Path $src $f) $dst }
foreach ($d in 'css', 'js', 'icons') { Copy-Item -Recurse (Join-Path $src $d) (Join-Path $dst $d) }

# Apache/LiteSpeed sunucular için: manifest türü ve sw.js/index.html'in önbelleğe takılmaması.
# (WordPress'in kendi .htaccess dosyasına dokunulmaz; bu dosya yalnız /dil/ klasöründe geçerlidir.)
$ht = @'
# ALPER RUSSIAN — yalnız bu klasör için
<IfModule mod_mime.c>
  AddType application/manifest+json .webmanifest
  AddDefaultCharset utf-8
  AddCharset utf-8 .js .css .html .webmanifest
</IfModule>
<IfModule mod_headers.c>
  <FilesMatch "^(sw\.js|index\.html|manifest\.webmanifest)$">
    Header set Cache-Control "no-cache"
  </FilesMatch>
</IfModule>
'@
[IO.File]::WriteAllText((Join-Path $dst '.htaccess'), $ht.Replace("`r`n", "`n"), (New-Object Text.UTF8Encoding $false))

# sw.js'teki dosya listesi ile paket karşılaştırılır: eksik dosya varsa uyar
$sw = Get-Content (Join-Path $dst 'sw.js') -Raw -Encoding UTF8
$missing = [regex]::Matches($sw, "'\./([^']+)'") | ForEach-Object { $_.Groups[1].Value } | Where-Object { -not (Test-Path (Join-Path $dst $_)) }
if ($missing) { throw "sw.js listesinde olup pakette olmayan dosya: $($missing -join ', ')" }

$zip = Join-Path $root 'dil.zip'
if (Test-Path $zip) { Remove-Item -Force $zip -Confirm:$false }
Compress-Archive -Path $dst -DestinationPath $zip
$ver = [regex]::Match($sw, "CACHE_VERSION = '([^']+)'").Groups[1].Value
$n = (Get-ChildItem $dst -Recurse -File -Force).Count
"Paket hazır: $dst ($n dosya, sürüm $ver)"
"ZIP: $zip"
