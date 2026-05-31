$ErrorActionPreference = "Stop"

$root = Split-Path -Parent $PSScriptRoot
$screenshots = Join-Path $root "screenshots"
New-Item -ItemType Directory -Force -Path $screenshots | Out-Null
Get-ChildItem -Path $screenshots -File -ErrorAction SilentlyContinue | Remove-Item -Force

Add-Type -AssemblyName System.Drawing

function New-ProofImage {
  param(
    [string]$Title,
    [string]$Subtitle,
    [string[]]$Bullets,
    [string]$OutputPath
  )

  $width = 1600
  $height = 900
  $bmp = New-Object System.Drawing.Bitmap($width, $height)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = "AntiAlias"
  $bg = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(7,10,15))
  $panelPen = New-Object System.Drawing.Pen ([System.Drawing.Color]::FromArgb(60, 120, 255, 170), 2)
  $textBrush = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(233,243,255))
  $mutedBrush = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(186,200,218))
  $accentBrush = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(55,255,139))
  $dotBrush = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(25,199,255))
  $fontTitle = New-Object System.Drawing.Font("Georgia", 30, [System.Drawing.FontStyle]::Bold)
  $fontSub = New-Object System.Drawing.Font("Segoe UI", 16)
  $fontBody = New-Object System.Drawing.Font("Segoe UI", 14)

  $g.FillRectangle($bg, 0, 0, $width, $height)
  $rect = New-Object System.Drawing.Rectangle(40, 40, 1520, 820)
  $g.DrawRectangle($panelPen, $rect)
  $g.DrawString("Investor Diligence Pack", $fontSub, $accentBrush, 70, 85)
  $g.DrawString($Title, $fontTitle, $textBrush, 70, 135)
  $subtitleRect = New-Object System.Drawing.RectangleF(70, 220, 1400, 80)
  $g.DrawString($Subtitle, $fontSub, $mutedBrush, $subtitleRect)

  $y = 320
  foreach ($bullet in $Bullets) {
    $g.FillEllipse($dotBrush, 85, $y + 8, 10, 10)
    $bulletRect = New-Object System.Drawing.RectangleF(110, $y, 1320, 48)
    $g.DrawString($bullet, $fontBody, $textBrush, $bulletRect)
    $y += 72
  }

  $g.DrawString("Synthetic proof render for README packaging.", $fontSub, $mutedBrush, 70, 800)
  $bmp.Save($OutputPath, [System.Drawing.Imaging.ImageFormat]::Png)
  $g.Dispose()
  $bmp.Dispose()
}

New-ProofImage -Title "Investor-level diligence packet at a glance" -Subtitle "Average score, benchmark gap, immediate priorities, and modeled savings stay readable in one diligence surface." -Bullets @(
  "The overview makes the bundle more legible than eight disconnected scorecards.",
  "Benchmark pressure and savings sequence show up next to the exposure story instead of in separate decks.",
  "This is built for diligence packets, not just operator reporting."
) -OutputPath (Join-Path $screenshots "01-overview-proof.png")

New-ProofImage -Title "Diligence lane keeps product stories aligned" -Subtitle "Every product retains its owner, investor question, narrative, and next action." -Bullets @(
  "Leadership can review the whole Wave 22 bundle in one lane.",
  "The trust, platform, revenue, and vendor stories stay distinct but comparable.",
  "Each product still resolves into one investor question and one next action."
) -OutputPath (Join-Path $screenshots "02-diligence-lane-proof.png")

New-ProofImage -Title "Risk register sorts the hard questions first" -Subtitle "High-severity score gaps and missing evidence rise to the top of the packet." -Bullets @(
  "The register keeps trust, commercial, and operating cluster risks in one view.",
  "Benchmark gaps stay attached to the products that need executive attention first.",
  "This creates a cleaner investor memo and board narrative."
) -OutputPath (Join-Path $screenshots "03-risk-register-proof.png")

New-ProofImage -Title "Benchmark pack stays diligence-ready" -Subtitle "Peer score, evidence state, and gap stay visible in one premium packet." -Bullets @(
  "The benchmark story is easier to defend when evidence state is explicit.",
  "Packet entries keep the diligence read grounded in comparable posture.",
  "Investors can see where cleanup creates a more credible operating story."
) -OutputPath (Join-Path $screenshots "04-benchmark-pack-proof.png")
