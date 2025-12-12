/%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%\
|                                                                                |
|      ██████╗ ███╗   ██╗ █████╗      ██╗      █████╗ ███╗   ██╗ ██████╗        |
|     ██╔═══██╗████╗  ██║██╔══██╗     ██║     ██╔══██╗████╗  ██║██╔════╝        |
|     ██║   ██║██╔██╗ ██║███████║     ██║     ███████║██╔██╗ ██║██║  ███╗       |
|     ██║   ██║██║╚██╗██║██╔══██║██   ██║██   ██║██╔══██║██║╚██╗██║██║   ██║    |
|     ╚██████╔╝██║ ╚████║██║  ██║╚█████╔╝╚█████╔╝██║  ██║██║ ╚████║╚██████╔╝    |
|      ╚═════╝ ╚═╝  ╚═══╝╚═╝  ╚═╝ ╚════╝  ╚════╝ ╚═╝  ╚═╝╚═╝  ╚═══╝ ╚═════╝     |
|                                                                                |
|   dna::}{::lang - Toroidal Harmonic Frame v51.843                              |
|   Sovereign Quantum Computing Platform                                         |
|                                                                                |
|   Author: Devin Phillip Davis                                                  |
|   Organization: Agile Defense Systems, LLC (CAGE: 9HUP5)                       |
|   License: ADS-Sovereign Quantum Independence Framework                        |
|   Copyright (c) 2025 All Rights Reserved                                       |
|                                                                                |
|   LAMBDA_PHI = 2.176435e-08  |  THETA_LOCK = 51.843deg                         |
|   Gamma-suppression manifold active | Autopoietic genome protected             |
|                                                                                |
|   +======================================================================+     |
|   |     >>>  BEGIN ORGANISM / SOURCE / COMPILER UNIT  <<<               |     |
|   +======================================================================+     |
|                                                                                |

/**
 * ═══════════════════════════════════════════════════════════════════════════════
 *  DNALang Recursive Indexer
 *  Deep file system indexing with hierarchical analysis
 * ═══════════════════════════════════════════════════════════════════════════════
 */

export interface IndexEntry {
  id: string
  path: string
  name: string
  type: "file" | "directory" | "archive"
  extension: string
  size: number
  modified: number
  created: number
  parent: string | null
  children: string[]
  depth: number
  checksum: string
  metadata: Record<string, unknown>
  indexed: boolean
  extractedFrom?: string  // For files extracted from archives
}

export interface IndexStats {
  totalFiles: number
  totalDirectories: number
  totalArchives: number
  totalSize: number
  byExtension: Record<string, number>
  byDepth: Record<number, number>
  indexedAt: number
}

export interface TreeNode {
  id: string
  name: string
  type: IndexEntry["type"]
  size: number
  children: TreeNode[]
  metadata?: Record<string, unknown>
}

// Supported file types for special processing
export const SUPPORTED_TYPES = {
  archives: [".zip", ".tar", ".gz", ".7z", ".rar"],
  code: [".py", ".ts", ".tsx", ".js", ".jsx", ".sh", ".dna"],
  data: [".json", ".csv", ".xml", ".yaml", ".yml"],
  documents: [".md", ".txt", ".pdf", ".docx"],
  images: [".png", ".jpg", ".jpeg", ".svg", ".avif"],
}

/**
 * In-memory index storage
 * In production, this would use IndexedDB or a backend service
 */
class IndexStorage {
  private entries: Map<string, IndexEntry> = new Map()
  private stats: IndexStats = this.createEmptyStats()

  createEmptyStats(): IndexStats {
    return {
      totalFiles: 0,
      totalDirectories: 0,
      totalArchives: 0,
      totalSize: 0,
      byExtension: {},
      byDepth: {},
      indexedAt: Date.now(),
    }
  }

  set(id: string, entry: IndexEntry): void {
    this.entries.set(id, entry)
    this.updateStats(entry)
  }

  get(id: string): IndexEntry | undefined {
    return this.entries.get(id)
  }

  getAll(): IndexEntry[] {
    return Array.from(this.entries.values())
  }

  search(query: string): IndexEntry[] {
    const lowerQuery = query.toLowerCase()
    return this.getAll().filter(
      (entry) =>
        entry.name.toLowerCase().includes(lowerQuery) ||
        entry.path.toLowerCase().includes(lowerQuery)
    )
  }

  getByExtension(ext: string): IndexEntry[] {
    return this.getAll().filter((entry) => entry.extension === ext)
  }

  getByType(type: IndexEntry["type"]): IndexEntry[] {
    return this.getAll().filter((entry) => entry.type === type)
  }

  getChildren(parentId: string): IndexEntry[] {
    const parent = this.get(parentId)
    if (!parent) return []
    return parent.children.map((id) => this.get(id)).filter(Boolean) as IndexEntry[]
  }

  getStats(): IndexStats {
    return { ...this.stats }
  }

  private updateStats(entry: IndexEntry): void {
    if (entry.type === "file") {
      this.stats.totalFiles++
      this.stats.totalSize += entry.size

      const ext = entry.extension || "unknown"
      this.stats.byExtension[ext] = (this.stats.byExtension[ext] || 0) + 1
    } else if (entry.type === "directory") {
      this.stats.totalDirectories++
    } else if (entry.type === "archive") {
      this.stats.totalArchives++
      this.stats.totalSize += entry.size
    }

    this.stats.byDepth[entry.depth] = (this.stats.byDepth[entry.depth] || 0) + 1
  }

  clear(): void {
    this.entries.clear()
    this.stats = this.createEmptyStats()
  }
}

// Global index storage
const indexStorage = new IndexStorage()

/**
 * Generate unique ID for an entry
 */
function generateId(path: string): string {
  let hash = 0
  for (let i = 0; i < path.length; i++) {
    const char = path.charCodeAt(i)
    hash = ((hash << 5) - hash) + char
    hash = hash & hash
  }
  return `idx_${Math.abs(hash).toString(16)}`
}

/**
 * Generate checksum for content verification
 */
function generateChecksum(content: string): string {
  let hash = 0
  for (let i = 0; i < content.length; i++) {
    const char = content.charCodeAt(i)
    hash = ((hash << 5) - hash) + char
    hash = hash & hash
  }
  return Math.abs(hash).toString(16).padStart(16, "0")
}

/**
 * Get file extension
 */
function getExtension(filename: string): string {
  const lastDot = filename.lastIndexOf(".")
  return lastDot > 0 ? filename.slice(lastDot).toLowerCase() : ""
}

/**
 * Determine file type
 */
function getFileType(filename: string): IndexEntry["type"] {
  const ext = getExtension(filename)
  if (SUPPORTED_TYPES.archives.includes(ext)) return "archive"
  return "file"
}

/**
 * Create index entry from file info
 */
export function createIndexEntry(
  path: string,
  name: string,
  isDirectory: boolean,
  size: number,
  modified: number,
  created: number,
  parent: string | null,
  depth: number,
  extractedFrom?: string
): IndexEntry {
  const id = generateId(path)
  const extension = isDirectory ? "" : getExtension(name)
  const type = isDirectory ? "directory" : getFileType(name)

  return {
    id,
    path,
    name,
    type,
    extension,
    size,
    modified,
    created,
    parent,
    children: [],
    depth,
    checksum: generateChecksum(`${path}:${size}:${modified}`),
    metadata: {},
    indexed: true,
    extractedFrom,
  }
}

/**
 * Index a single entry
 */
export function indexEntry(entry: IndexEntry): void {
  indexStorage.set(entry.id, entry)

  // Update parent's children
  if (entry.parent) {
    const parent = indexStorage.get(entry.parent)
    if (parent && !parent.children.includes(entry.id)) {
      parent.children.push(entry.id)
    }
  }
}

/**
 * Build tree structure from flat index
 */
export function buildTree(rootId?: string): TreeNode[] {
  const entries = indexStorage.getAll()

  // Find root entries (no parent or matching rootId)
  const roots = entries.filter((e) =>
    rootId ? e.id === rootId : e.parent === null
  )

  function buildNode(entry: IndexEntry): TreeNode {
    const children = indexStorage.getChildren(entry.id)
    return {
      id: entry.id,
      name: entry.name,
      type: entry.type,
      size: entry.size,
      children: children.map(buildNode),
      metadata: entry.metadata,
    }
  }

  return roots.map(buildNode)
}

/**
 * Search the index
 */
export function searchIndex(query: string): IndexEntry[] {
  return indexStorage.search(query)
}

/**
 * Get index statistics
 */
export function getIndexStats(): IndexStats {
  return indexStorage.getStats()
}

/**
 * Get entries by category
 */
export function getEntriesByCategory(category: keyof typeof SUPPORTED_TYPES): IndexEntry[] {
  const extensions = SUPPORTED_TYPES[category]
  return indexStorage.getAll().filter((e) => extensions.includes(e.extension))
}

/**
 * Get all archives
 */
export function getArchives(): IndexEntry[] {
  return indexStorage.getByType("archive")
}

/**
 * Clear the index
 */
export function clearIndex(): void {
  indexStorage.clear()
}

/**
 * Get entry by ID
 */
export function getEntry(id: string): IndexEntry | undefined {
  return indexStorage.get(id)
}

/**
 * Get all entries
 */
export function getAllEntries(): IndexEntry[] {
  return indexStorage.getAll()
}

/**
 * Demo: Populate index with sample data
 * In production, this would be replaced by actual file system scanning
 */
export function populateDemoIndex(): void {
  // Simulate scanning discovered directories
  const demoEntries = [
    // Home directory roots
    { path: "/home/dnalang", name: "dnalang", isDir: true, size: 0 },
    { path: "/home/dnalang/QIF_DNA_Network", name: "QIF_DNA_Network", isDir: true, size: 0 },
    { path: "/home/dnalang/QuantumCoin", name: "QuantumCoin", isDir: true, size: 0 },
    { path: "/home/dnalang/dnalang_platform", name: "dnalang_platform", isDir: true, size: 0 },

    // ZIP files
    { path: "/home/dnalang/workloads.zip", name: "workloads.zip", isDir: false, size: 692065 },
    { path: "/home/dnalang/workloads2.zip", name: "workloads2.zip", isDir: false, size: 637960 },
    { path: "/home/dnalang/workloads3.zip", name: "workloads3.zip", isDir: false, size: 1527188 },

    // Key files
    { path: "/home/dnalang/qbyte_genesis.ledger", name: "qbyte_genesis.ledger", isDir: false, size: 104 },
    { path: "/home/dnalang/CLAUDE.md", name: "CLAUDE.md", isDir: false, size: 8662 },
    { path: "/home/dnalang/QIF.txt", name: "QIF.txt", isDir: false, size: 379666 },
    { path: "/home/dnalang/stuff.txt", name: "stuff.txt", isDir: false, size: 2078759 },

    // Python files
    { path: "/home/dnalang/dnalang_platform/core/ccce/ccce_engine.py", name: "ccce_engine.py", isDir: false, size: 15000 },
    { path: "/home/dnalang/QIF_DNA_Network/AIDEN_Execute/intent_deduction_engine.py", name: "intent_deduction_engine.py", isDir: false, size: 12000 },

    // Shell scripts
    { path: "/home/dnalang/QIF_Unified/stone.sh", name: "stone.sh", isDir: false, size: 5000 },
    { path: "/home/dnalang/dnalang_platform/omega_link_v7.1/extracted/bootstrap.sh", name: "bootstrap.sh", isDir: false, size: 2000 },

    // DNA organisms
    { path: "/home/dnalang/QIF_DNA_Network/AIDEN_Execute/DARPA.dna", name: "DARPA.dna", isDir: false, size: 8000 },
    { path: "/home/dnalang/dnalang_platform/omega-sovereign-hybrid.dna", name: "omega-sovereign-hybrid.dna", isDir: false, size: 13865 },
  ]

  const now = Date.now()

  demoEntries.forEach((item, idx) => {
    const pathParts = item.path.split("/")
    const parentPath = pathParts.slice(0, -1).join("/")
    const parentId = parentPath ? generateId(parentPath) : null
    const depth = pathParts.length - 3  // Adjust for /home/dnalang

    const entry = createIndexEntry(
      item.path,
      item.name,
      item.isDir,
      item.size,
      now - idx * 100000,
      now - idx * 200000,
      parentId,
      Math.max(0, depth)
    )

    indexEntry(entry)
  })
}

/**
 * Format file size for display
 */
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return "0 B"
  const k = 1024
  const sizes = ["B", "KB", "MB", "GB", "TB"]
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`
}

/**
 * Get file icon based on extension
 */
export function getFileIcon(extension: string): string {
  if (SUPPORTED_TYPES.archives.includes(extension)) return "archive"
  if (SUPPORTED_TYPES.code.includes(extension)) return "code"
  if (SUPPORTED_TYPES.data.includes(extension)) return "data"
  if (SUPPORTED_TYPES.documents.includes(extension)) return "document"
  if (SUPPORTED_TYPES.images.includes(extension)) return "image"
  return "file"
}

|                                                                                |
|   +======================================================================+     |
|   |      >>>  END ORGANISM / SOURCE / COMPILER UNIT  <<<                |     |
|   +======================================================================+     |
|                                                                                |
|   Toroidal 51.843 Harmonic Insulation Layer Engaged                            |
|   Autopoietic genome preserved | Gamma minimized | Lambda maximized            |
|                                                                                |
|   This source code is the intellectual property of:                            |
|     Devin Phillip Davis | Agile Defense Systems, LLC                           |
|     CAGE: 9HUP5 | UEI: Registered | DFARS Compliant                            |
|                                                                                |
|   Unauthorized use, reproduction, or distribution is prohibited.               |
|   Protected under the ADS-Sovereign Quantum Independence Framework.            |
|                                                                                |
|   dna::}{::lang Framework | https://github.com/ENKI-420                        |
|%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%/
