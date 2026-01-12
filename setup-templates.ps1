# PowerShell script to copy templates to public folder for web access
# Run this script to enable the Template Browser feature

Write-Host "Setting up templates for web access..." -ForegroundColor Cyan

# Create public/templates directory if it doesn't exist
if (-not (Test-Path "public\templates")) {
    New-Item -ItemType Directory -Force -Path "public\templates" | Out-Null
    Write-Host "Created public/templates directory" -ForegroundColor Green
}

# Copy all template JSON files (excluding markdown files)
$templateFiles = Get-ChildItem -Path "templates" -Filter "*.json"
$count = 0

foreach ($file in $templateFiles) {
    Copy-Item -Path $file.FullName -Destination "public\templates\$($file.Name)" -Force
    $count++
    Write-Host "  Copied: $($file.Name)" -ForegroundColor Gray
}

Write-Host ""
Write-Host "✅ Copied $count template files to public/templates/" -ForegroundColor Green
Write-Host ""
Write-Host "⚠️  IMPORTANT: If your dev server is running, restart it to pick up the new files!" -ForegroundColor Yellow
Write-Host ""
Write-Host "To use:" -ForegroundColor Cyan
Write-Host "1. Restart dev server (if running): npm run dev" -ForegroundColor White
Write-Host "2. Open the app in browser" -ForegroundColor White
Write-Host "3. Click Settings (⚙️)" -ForegroundColor White
Write-Host "4. Scroll to 'Premium Templates (50)'" -ForegroundColor White
Write-Host "5. Browse, search, and load templates!" -ForegroundColor White
Write-Host ""

