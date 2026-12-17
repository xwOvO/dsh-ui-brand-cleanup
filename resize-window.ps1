param(
  [int]$Width = 1000,
  [int]$Height = 600,
  [int]$ParentPid = 0,
  [string]$ProcessName = 'DeepSeek Harness',
  [int]$WaitSeconds = 90,
  [string]$LogPath = ''
)

# Resize the Electron main window once, without activating or re-ordering it.
$ErrorActionPreference = 'SilentlyContinue'
function Write-Diag([string]$message) {
  if ($LogPath -ne '') {
    Add-Content -LiteralPath $LogPath -Value ("{0} [ps {1}] {2}" -f [DateTime]::UtcNow.ToString('o'), $PID, $message) -Encoding UTF8 -ErrorAction SilentlyContinue
  }
}
Write-Diag ("start width={0} height={1} parentPid={2} processName={3}" -f $Width, $Height, $ParentPid, $ProcessName)
Add-Type @"
using System;
using System.Runtime.InteropServices;
public static class DshWindowSize {
  [StructLayout(LayoutKind.Sequential)]
  public struct RECT { public int Left, Top, Right, Bottom; }
  [DllImport("user32.dll")]
  public static extern bool GetWindowRect(IntPtr hWnd, out RECT rect);
  [DllImport("user32.dll")]
  public static extern bool SetWindowPos(IntPtr hWnd, IntPtr after, int x, int y, int cx, int cy, uint flags);
  [DllImport("user32.dll")]
  public static extern bool IsWindowVisible(IntPtr hWnd);
  [DllImport("user32.dll")]
  public static extern bool IsZoomed(IntPtr hWnd);
  [DllImport("user32.dll")]
  public static extern bool IsIconic(IntPtr hWnd);
  [DllImport("user32.dll")]
  public static extern bool SystemParametersInfo(uint action, uint param, out RECT rect, uint winIni);
}
"@

$SWP_NOZORDER = 0x0004
$SWP_NOACTIVATE = 0x0010
$SPI_GETWORKAREA = 0x0030
$deadline = [DateTime]::UtcNow.AddSeconds($WaitSeconds)
$hwnd = [IntPtr]::Zero
$foundAt = $null

while ([DateTime]::UtcNow -lt $deadline) {
  $targets = @()
  if ($ParentPid -gt 0) {
    $target = Get-Process -Id $ParentPid -ErrorAction SilentlyContinue
    if ($null -ne $target) { $targets = @($target) }
    else { Write-Diag ("parent pid {0} not found" -f $ParentPid) }
  } else {
    $targets = @(Get-Process -Name $ProcessName -ErrorAction SilentlyContinue)
  }
  foreach ($proc in $targets) {
    $candidate = $proc.MainWindowHandle
    if ($candidate -eq [IntPtr]::Zero) { continue }
    if (-not [DshWindowSize]::IsWindowVisible($candidate)) { continue }
    if ([DshWindowSize]::IsIconic($candidate) -or [DshWindowSize]::IsZoomed($candidate)) { continue }
    $current = New-Object DshWindowSize+RECT
    if (-not [DshWindowSize]::GetWindowRect($candidate, [ref]$current)) { continue }
    # Skip small helper/welcome dialogs and only handle the product window.
    if (($current.Right - $current.Left) -lt 800 -or ($current.Bottom - $current.Top) -lt 500) { continue }
    $hwnd = $candidate
    $foundAt = [DateTime]::UtcNow
    break
  }
  if ($hwnd -ne [IntPtr]::Zero) { break }
  Start-Sleep -Milliseconds 250
}

if ($hwnd -eq [IntPtr]::Zero) {
  Write-Diag ("no resizable product window found within {0}s" -f $WaitSeconds)
  exit 2
}
$before = New-Object DshWindowSize+RECT
[DshWindowSize]::GetWindowRect($hwnd, [ref]$before) | Out-Null
Write-Diag ("found window {0}; before={1},{2},{3},{4}" -f $foundAt.ToUniversalTime().ToString('o'), $before.Left, $before.Top, $before.Right, $before.Bottom)

$work = New-Object DshWindowSize+RECT
$x = 0
$y = 0
if ([DshWindowSize]::SystemParametersInfo($SPI_GETWORKAREA, 0, [ref]$work, 0)) {
  $x = $work.Left + [int][Math]::Round((($work.Right - $work.Left) - $Width) / 2)
  $y = $work.Top + [int][Math]::Round((($work.Bottom - $work.Top) - $Height) / 2)
}
$ok = [DshWindowSize]::SetWindowPos($hwnd, [IntPtr]::Zero, $x, $y, $Width, $Height, $SWP_NOZORDER -bor $SWP_NOACTIVATE)
$after = New-Object DshWindowSize+RECT
[DshWindowSize]::GetWindowRect($hwnd, [ref]$after) | Out-Null
Write-Diag ("SetWindowPos={0} target={1},{2},{3}x{4}; after={5},{6},{7},{8}" -f $ok, $x, $y, $Width, $Height, $after.Left, $after.Top, $after.Right, $after.Bottom)
