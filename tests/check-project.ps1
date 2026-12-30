$ErrorActionPreference = "Stop"

$requiredFiles = @(
  "index.html",
  "css/style.css",
  "js/app.js",
  "README.md"
)

foreach ($file in $requiredFiles) {
  if (-not (Test-Path $file)) {
    Write-Error "Fichier manquant : $file"
    exit 1
  }
  Write-Output "OK : $file present"
}

$html = Get-Content "index.html" -Raw
if ($html -notmatch "TaskFlow") {
  Write-Error "Le titre TaskFlow est absent de index.html"
  exit 1
}
Write-Output "OK : TaskFlow present dans index.html"

$js = Get-Content "js/app.js" -Raw
if ($js -notmatch "addEventListener") {
  Write-Error "La logique JavaScript semble absente"
  exit 1
}
Write-Output "OK : logique JS detectee"

Write-Output "Tous les tests TaskFlow sont passes."
exit 0
