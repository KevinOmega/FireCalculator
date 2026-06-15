// Reemplaza electron-store (ESM-only) con una implementación CommonJS simple
const fs = require('fs')
const path = require('path')
const { app } = require('electron')

class SimpleStore {
  constructor(options = {}) {
    this.name = options.name || 'data'
    this.defaults = options.defaults || {}
    this._data = null
  }

  get _filePath() {
    return path.join(app.getPath('userData'), `${this.name}.json`)
  }

  _load() {
    if (this._data !== null) return this._data
    try {
      this._data = JSON.parse(fs.readFileSync(this._filePath, 'utf8'))
    } catch {
      this._data = JSON.parse(JSON.stringify(this.defaults))
    }
    return this._data
  }

  _flush() {
    const dir = path.dirname(this._filePath)
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })
    fs.writeFileSync(this._filePath, JSON.stringify(this._data, null, 2), 'utf8')
  }

  get(key, fallback) {
    const data = this._load()
    const val = data[key]
    if (val === undefined) return fallback !== undefined ? fallback : this.defaults[key]
    return val
  }

  set(key, value) {
    this._load()
    this._data[key] = value
    this._flush()
  }

  getPath() {
    return this._filePath
  }
}

module.exports = SimpleStore
