/**
 * Host half: the Client owns presentation and window sizing. This entry adds
 * one small read-only lookup used by the composer's Git branch chip.
 */

import { execFile } from 'node:child_process'
import { isAbsolute } from 'node:path'

/** The web server route that serves the branch of one absolute directory. */
const GIT_BRANCH_PATH = '/ui-brand-cleanup/git-branch'
const GIT_BRANCH_QUERY_LIMIT = 4096
const GIT_BRANCH_TIMEOUT_MS = 2500
const GIT_BRANCH_OUTPUT_LIMIT = 16 * 1024

/** The web server is mandatory for the read-only branch lookup route. */
export const inject = ['webServer']

function sendJson(res, status, payload) {
  res.statusCode = status
  res.setHeader('content-type', 'application/json; charset=utf-8')
  res.setHeader('cache-control', 'no-store')
  res.end(JSON.stringify(payload))
}

/**
 * Ask Git for the checked-out branch of a directory. A non-repository, a
 * missing directory, a detached HEAD and every Git failure simply mean there
 * is no branch to display. Only stdout is read; no caller text reaches a shell.
 */
function readGitBranch(cwd) {
  return new Promise((resolve) => {
    execFile(
      'git',
      ['-C', cwd, 'symbolic-ref', '--quiet', '--short', 'HEAD'],
      {
        encoding: 'utf8',
        timeout: GIT_BRANCH_TIMEOUT_MS,
        maxBuffer: GIT_BRANCH_OUTPUT_LIMIT,
        windowsHide: true,
        env: { ...process.env, GIT_OPTIONAL_LOCKS: '0', LC_ALL: 'C' },
      },
      (error, stdout) => {
        if (error) {
          resolve(null)
          return
        }
        const branch = String(stdout).replace(/\r?\n$/, '')
        if (branch === '' || branch.length > 256 || /[\0\r\n]/.test(branch)) {
          resolve(null)
          return
        }
        resolve(branch)
      },
    )
  })
}

/** Register the composer branch lookup owned by this theme plugin. */
export function apply(ctx) {
  ctx.effect(
    () => ctx.webServer.register({
      kind: 'exact',
      auth: 'required',
      path: GIT_BRANCH_PATH,
      handler: async (req, res, peer) => {
        if (peer?.principal?.kind !== 'owner') {
          sendJson(res, 403, { branch: null })
          return
        }
        if (req.method !== 'GET') {
          res.statusCode = 405
          res.setHeader('allow', 'GET')
          res.end()
          return
        }
        let cwd = null
        try {
          cwd = new URL(String(req.url), 'http://localhost').searchParams.get('cwd')
        } catch {
          cwd = null
        }
        if (
          typeof cwd !== 'string'
          || cwd.length === 0
          || cwd.length > GIT_BRANCH_QUERY_LIMIT
          || cwd.includes('\0')
          || !isAbsolute(cwd)
        ) {
          sendJson(res, 400, { branch: null })
          return
        }
        sendJson(res, 200, { branch: await readGitBranch(cwd) })
      },
    }),
    'ui-brand-cleanup: git branch lookup route',
  )
}
