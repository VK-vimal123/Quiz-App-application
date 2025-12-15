param([int]$Port = 8000)

Write-Host "Serving $(Get-Location) on http://localhost:$Port"
Start-Process "http://localhost:$Port"
py -3 -m http.server $Port
