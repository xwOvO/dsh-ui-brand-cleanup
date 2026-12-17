/** Host half: gives the Desktop window a compact default size; the Client module owns presentation. */
import { spawn } from 'node:child_process'
import { appendFileSync, existsSync, statSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

/**
 * Default window size: 960 x 608 outer, the app's minimum allowed height
 * (BrowserWindow minHeight 600 plus the window chrome) without bypassing it.
 */
const WINDOW_WIDTH = 960
const WINDOW_HEIGHT = 608

const scriptPath = join(dirname(fileURLToPath(import.meta.url)), 'resize-window.ps1')
const logPath = join(dirname(scriptPath), 'window-resize.log')

function appendLog(line) {
  try {
    // Keep the diagnostic log small: start a new one when it exceeds 64 KiB.
    if (existsSync(logPath) && statSync(logPath).size > 65536) {
      writeFileSync(logPath, '', 'utf8')
    }
    appendFileSync(logPath, `${new Date().toISOString()} [host ${process.pid}, ppid ${process.ppid}] ${line}\n`, 'utf8')
  } catch {
    // Diagnostics must never break plugin activation.
  }
}

export function apply(ctx) {
  if (process.platform !== 'win32') {
    appendLog(`skip window sizing on ${process.platform}`)
    return
  }
  try {
    // The Host process is forked by the Electron main process, which owns the product window.
    const parentPid = Number.isInteger(process.ppid) && process.ppid > 0 ? process.ppid : 0
    const systemRoot = process.env.SystemRoot || process.env.windir || 'C:\\Windows'
    const absolutePowerShell = join(systemRoot, 'System32', 'WindowsPowerShell', 'v1.0', 'powershell.exe')
    const powershell = existsSync(absolutePowerShell) ? absolutePowerShell : 'powershell.exe'
    appendLog(`apply: powershell=${powershell} parentPid=${parentPid} width=${WINDOW_WIDTH} height=${WINDOW_HEIGHT}`)
    const child = spawn(powershell, [
      '-NoLogo', '-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass', '-WindowStyle', 'Hidden',
      '-File', scriptPath,
      '-Width', String(WINDOW_WIDTH),
      '-Height', String(WINDOW_HEIGHT),
      '-ParentPid', String(parentPid),
      '-WaitSeconds', '90',
      '-LogPath', logPath,
    ], {
      windowsHide: true,
      stdio: ['ignore', 'pipe', 'pipe'],
    })
    child.stdout?.on('data', (chunk) => appendLog(`ps-out: ${String(chunk).trim()}`))
    child.stderr?.on('data', (chunk) => appendLog(`ps-err: ${String(chunk).trim()}`))
    child.on('spawn', () => appendLog(`spawned resize helper pid=${child.pid}`))
    child.on('error', (error) => appendLog(`spawn error: ${error && error.stack ? error.stack : String(error)}`))
    child.on('exit', (code, signal) => appendLog(`resize helper exit code=${code} signal=${signal}`))
    child.unref()
    // Track the short-lived helper so plugin disposal can cancel a pending wait.
    ctx?.effect?.(() => () => {
      try { if (child.exitCode === null) child.kill() } catch {}
    }, 'ui-brand-cleanup: window resize helper')
  } catch (error) {
    appendLog(`apply error: ${error && error.stack ? error.stack : String(error)}`)
    // Window sizing is best effort: the interface still works at the app's own default size.
  }
}
