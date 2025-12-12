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
 * ═══════════════════════════════════════════════════════════════════════════
 *  ASCII → JSON PARSER
 *  dna::}{::lang v5 Transformation Pipeline
 *  
 *  Converts ASCII art structures to structured JSON for organism synthesis.
 * ═══════════════════════════════════════════════════════════════════════════
 */

export interface ASCIIStructure {
  width: number;
  height: number;
  matrix: string[][];
  entropy: number;
  glyphs: string[];
  glyphCounts: Record<string, number>;
  patterns: PatternMatch[];
  timestamp: number;
  hash: string;
}

export interface PatternMatch {
  type: 'box' | 'arrow' | 'connector' | 'label' | 'symbol';
  x: number;
  y: number;
  width: number;
  height: number;
  content: string;
}

/**
 * Parse ASCII art into structured JSON
 */
export function asciiToStructure(ascii: string): ASCIIStructure {
  const lines = ascii.split('\n');
  const matrix = lines.map(line => line.split(''));
  
  // Calculate dimensions
  const height = lines.length;
  const width = Math.max(...lines.map(l => l.length));
  
  // Normalize matrix (pad lines to equal width)
  const normalizedMatrix = lines.map(line => {
    const chars = line.split('');
    while (chars.length < width) chars.push(' ');
    return chars;
  });
  
  // Extract unique glyphs and counts
  const glyphCounts: Record<string, number> = {};
  let totalChars = 0;
  
  for (const line of lines) {
    for (const char of line) {
      if (char !== ' ') {
        glyphCounts[char] = (glyphCounts[char] || 0) + 1;
        totalChars++;
      }
    }
  }
  
  const glyphs = Object.keys(glyphCounts).sort();
  
  // Calculate entropy (Shannon entropy of character distribution)
  let entropy = 0;
  if (totalChars > 0) {
    for (const count of Object.values(glyphCounts)) {
      const p = count / totalChars;
      if (p > 0) {
        entropy -= p * Math.log2(p);
      }
    }
  }
  
  // Detect patterns
  const patterns = detectPatterns(normalizedMatrix);
  
  // Generate hash
  const hash = generateHash(ascii);
  
  return {
    width,
    height,
    matrix: normalizedMatrix,
    entropy,
    glyphs,
    glyphCounts,
    patterns,
    timestamp: Date.now(),
    hash,
  };
}

/**
 * Detect structural patterns in ASCII matrix
 */
function detectPatterns(matrix: string[][]): PatternMatch[] {
  const patterns: PatternMatch[] = [];
  const height = matrix.length;
  const width = matrix[0]?.length || 0;
  
  // Detect box patterns (╔═╗, ║ ║, ╚═╝)
  for (let y = 0; y < height - 2; y++) {
    for (let x = 0; x < width - 2; x++) {
      if (isBoxCorner(matrix, x, y)) {
        const box = traceBox(matrix, x, y);
        if (box) {
          patterns.push(box);
        }
      }
    }
  }
  
  // Detect arrows (→, ←, ↑, ↓, ⟶, ⟵)
  const arrowChars = '→←↑↓⟶⟵▶◀▲▼>';
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (arrowChars.includes(matrix[y][x])) {
        patterns.push({
          type: 'arrow',
          x,
          y,
          width: 1,
          height: 1,
          content: matrix[y][x],
        });
      }
    }
  }
  
  // Detect connectors (─, │, ┌, ┐, └, ┘, ├, ┤, ┬, ┴, ┼)
  const connectorChars = '─│┌┐└┘├┤┬┴┼═║╔╗╚╝╠╣╦╩╬';
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (connectorChars.includes(matrix[y][x])) {
        patterns.push({
          type: 'connector',
          x,
          y,
          width: 1,
          height: 1,
          content: matrix[y][x],
        });
      }
    }
  }
  
  // Detect labels (sequences of alphanumeric characters)
  for (let y = 0; y < height; y++) {
    let labelStart = -1;
    let labelContent = '';
    
    for (let x = 0; x <= width; x++) {
      const char = x < width ? matrix[y][x] : ' ';
      const isAlphaNum = /[a-zA-Z0-9_:]/.test(char);
      
      if (isAlphaNum && labelStart === -1) {
        labelStart = x;
        labelContent = char;
      } else if (isAlphaNum && labelStart !== -1) {
        labelContent += char;
      } else if (!isAlphaNum && labelStart !== -1 && labelContent.length >= 2) {
        patterns.push({
          type: 'label',
          x: labelStart,
          y,
          width: labelContent.length,
          height: 1,
          content: labelContent,
        });
        labelStart = -1;
        labelContent = '';
      } else {
        labelStart = -1;
        labelContent = '';
      }
    }
  }
  
  // Detect special symbols (Φ, Λ, Γ, Ω, etc.)
  const symbolChars = 'ΦΛΓΩθψαβδεηικλμνπρστωΣΔ★☆◆◇○●◎■□▪▫';
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (symbolChars.includes(matrix[y][x])) {
        patterns.push({
          type: 'symbol',
          x,
          y,
          width: 1,
          height: 1,
          content: matrix[y][x],
        });
      }
    }
  }
  
  return patterns;
}

/**
 * Check if position is a box corner
 */
function isBoxCorner(matrix: string[][], x: number, y: number): boolean {
  const corners = '╔┌';
  return corners.includes(matrix[y][x]);
}

/**
 * Trace a box pattern starting from top-left corner
 */
function traceBox(matrix: string[][], startX: number, startY: number): PatternMatch | null {
  const height = matrix.length;
  const width = matrix[0]?.length || 0;
  
  // Find right edge
  let endX = startX + 1;
  const topEdge = '═─';
  while (endX < width && topEdge.includes(matrix[startY][endX])) {
    endX++;
  }
  
  // Check for top-right corner
  const topRightCorners = '╗┐';
  if (endX >= width || !topRightCorners.includes(matrix[startY][endX])) {
    return null;
  }
  
  // Find bottom edge
  let endY = startY + 1;
  const sideEdge = '║│';
  while (endY < height && sideEdge.includes(matrix[endY][startX])) {
    endY++;
  }
  
  // Check for bottom-left corner
  const bottomLeftCorners = '╚└';
  if (endY >= height || !bottomLeftCorners.includes(matrix[endY][startX])) {
    return null;
  }
  
  // Extract content
  const contentLines: string[] = [];
  for (let y = startY + 1; y < endY; y++) {
    let line = '';
    for (let x = startX + 1; x < endX; x++) {
      line += matrix[y][x];
    }
    contentLines.push(line.trim());
  }
  
  return {
    type: 'box',
    x: startX,
    y: startY,
    width: endX - startX + 1,
    height: endY - startY + 1,
    content: contentLines.join('\n'),
  };
}

/**
 * Generate simple hash of ASCII content
 */
function generateHash(content: string): string {
  let hash = 0;
  for (let i = 0; i < content.length; i++) {
    const char = content.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  return Math.abs(hash).toString(16).padStart(8, '0');
}

/**
 * Calculate complexity score from structure
 */
export function calculateComplexity(structure: ASCIIStructure): number {
  const { width, height, entropy, patterns, glyphs } = structure;
  
  // Factors contributing to complexity
  const sizeFactor = Math.log10(width * height + 1) / 4;
  const entropyFactor = entropy / 4; // Max entropy ~4 for printable ASCII
  const patternFactor = Math.min(patterns.length / 20, 1);
  const glyphFactor = Math.min(glyphs.length / 50, 1);
  
  // Weighted combination
  const complexity = (
    sizeFactor * 0.2 +
    entropyFactor * 0.3 +
    patternFactor * 0.3 +
    glyphFactor * 0.2
  );
  
  return Math.min(1, Math.max(0, complexity));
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
