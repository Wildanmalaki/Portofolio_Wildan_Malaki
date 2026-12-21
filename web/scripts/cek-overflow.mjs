import { spawn } from 'node:child_process'
import { createServer } from 'node:net'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { mkdir, writeFile } from 'node:fs/promises'
import { once } from 'node:events'
import { setTimeout as delay } from 'node:timers/promises'
import { chromium } from 'playwright'

const widths = [320, 360, 375, 390, 414, 430, 768, 1024, 1400]
const phase = process.argv[2] || 'audit'

if (!['before', 'after', 'audit'].includes(phase)) {
  throw new Error('Gunakan: npm run audit:overflow -- [before|after|audit]')
}

const scriptDirectory = dirname(fileURLToPath(import.meta.url))
const projectDirectory = resolve(scriptDirectory, '..')
const screenshotsDirectory = resolve(scriptDirectory, 'shots', phase)

async function reservePort() {
  const server = createServer()
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  const { port } = server.address()
  server.close()
  await once(server, 'close')
  return port
}

async function waitForPreview(url, process) {
  for (let attempt = 0; attempt < 50; attempt += 1) {
    if (process.exitCode !== null) {
      throw new Error(`npm run preview berhenti dengan kode ${process.exitCode}`)
    }

    try {
      const response = await fetch(url)
      if (response.ok) return
    } catch {
      await delay(200)
    }
  }

  throw new Error(`Preview tidak merespons di ${url}`)
}

async function runPowerShell(command) {
  return new Promise((resolve, reject) => {
    const shell = spawn(
      'powershell.exe',
      ['-NoProfile', '-NonInteractive', '-Command', command],
      { stdio: ['ignore', 'pipe', 'inherit'], windowsHide: true },
    )
    let output = ''
    shell.stdout.setEncoding('utf8')
    shell.stdout.on('data', (chunk) => {
      output += chunk
    })
    shell.once('error', reject)
    shell.once('close', (code) => {
      if (code === 0) resolve(output)
      else reject(new Error(`PowerShell berhenti dengan kode ${code}`))
    })
  })
}

async function stopPreview(previewProcess, port, previewStarted) {
  if (previewProcess && previewProcess.exitCode === null) {
    previewProcess.kill()
    await Promise.race([once(previewProcess, 'exit'), delay(5000)])
  }

  if (!isWindows || !previewStarted) return

  const listenerPids = await runPowerShell(
    `$ErrorActionPreference = 'Stop'; @(Get-NetTCPConnection -LocalPort ${port} -State Listen -ErrorAction SilentlyContinue | Select-Object -ExpandProperty OwningProcess -Unique) -join ' '`,
  )

  for (const listenerPid of listenerPids.trim().split(/\s+/).map(Number)) {
    if (Number.isInteger(listenerPid) && listenerPid > 0) {
      await runPowerShell(`Stop-Process -Id ${listenerPid} -Force -ErrorAction SilentlyContinue`)
    }
  }
}

const port = await reservePort()
const previewUrl = `http://127.0.0.1:${port}/`
const isWindows = process.platform === 'win32'
const previewCommand = isWindows ? process.env.ComSpec || 'cmd.exe' : 'npm'
const previewArguments = isWindows
  ? [
      '/d',
      '/c',
      `npm run preview -- --host 127.0.0.1 --port ${port} --strictPort --bypass-lock`,
    ]
  : [
      'run',
      'preview',
      '--',
      '--host',
      '127.0.0.1',
      '--port',
      String(port),
      '--strictPort',
      '--bypass-lock',
    ]
const previewProcess = spawn(
  previewCommand,
  previewArguments,
  {
    cwd: projectDirectory,
    stdio: 'ignore',
    windowsHide: true,
  },
)

let browser
let previewStarted = false

try {
  await mkdir(screenshotsDirectory, { recursive: true })
  await waitForPreview(previewUrl, previewProcess)
  previewStarted = true
  browser = await chromium.launch({ headless: true })
  const page = await browser.newPage({ viewport: { width: 320, height: 900 } })
  await page.goto(previewUrl, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  await page.evaluate(async () => {
    const images = [...document.images]
    await Promise.all(
      images.map((image) => {
        image.loading = 'eager'
        if (image.complete) {
          if (image.naturalWidth === 0) {
            throw new Error(`Gagal memuat gambar ${image.currentSrc || image.src}`)
          }
          return Promise.resolve()
        }

        return new Promise((resolve, reject) => {
          image.addEventListener('load', resolve, { once: true })
          image.addEventListener(
            'error',
            () => reject(new Error(`Gagal memuat gambar ${image.currentSrc || image.src}`)),
            { once: true },
          )
        })
      }),
    )
  })

  const results = []

  for (const width of widths) {
    await page.setViewportSize({ width, height: 900 })
    await page.waitForTimeout(100)

    const result = await page.evaluate(() => {
      const viewportWidth = window.innerWidth
      const clippedSelectors = '.ticker, .phone-frame, .browser-frame'
      const elements = [...document.body.querySelectorAll('*')]
        .filter((element) => {
          if (element.closest(clippedSelectors)) return false

          const style = window.getComputedStyle(element)
          if (style.display === 'none' || style.visibility === 'hidden') return false

          const rect = element.getBoundingClientRect()
          return rect.width > 0 && (rect.left < -1 || rect.right > viewportWidth + 1)
        })
        .map((element) => {
          const rect = element.getBoundingClientRect()
          const text = element.textContent.trim().replace(/\s+/g, ' ').slice(0, 60)
          const classes =
            typeof element.className === 'string' ? element.className.trim() : ''

          return {
            element: `${element.tagName.toLowerCase()}${classes ? `.${classes.replace(/\s+/g, '.')}` : ''}`,
            left: Math.round(rect.left),
            right: Math.round(rect.right),
            text,
          }
        })

      return {
        viewportWidth,
        scrollWidth: document.documentElement.scrollWidth,
        horizontalScroll: document.documentElement.scrollWidth > viewportWidth,
        overflowingElements: elements,
      }
    })

    const screenshotPath = resolve(screenshotsDirectory, `${width}.png`)
    await page.screenshot({ path: screenshotPath, fullPage: true, animations: 'disabled' })
    results.push({ ...result, screenshot: screenshotPath })
  }

  const reportPath = resolve(screenshotsDirectory, 'overflow-report.json')
  await writeFile(reportPath, `${JSON.stringify(results, null, 2)}\n`)

  console.log(`Audit ${phase}: ${previewUrl}`)
  console.log('Lebar | scrollWidth | scroll horizontal | elemen di luar layar')
  for (const result of results) {
    console.log(
      `${result.viewportWidth}px | ${result.scrollWidth}px | ${result.horizontalScroll ? 'YA' : 'tidak'} | ${result.overflowingElements.length}`,
    )
    for (const element of result.overflowingElements) {
      console.log(`  ${element.element} (${element.left}..${element.right}px) ${element.text}`)
    }
  }
  console.log(`Laporan: ${reportPath}`)
} finally {
  if (browser) await browser.close()
  await stopPreview(previewProcess, port, previewStarted)
}
