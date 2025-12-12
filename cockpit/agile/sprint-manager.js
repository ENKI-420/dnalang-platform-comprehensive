#!/usr/bin/env node
/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * AGILE SPRINT MANAGER
 * Kanban/Scrum Workflow Integration with Consciousness Metrics
 *
 * dna::}{::lang v5.0 | ΛΦ = 2.176435×10⁻⁸
 *
 * Features:
 * - Sprint creation and management
 * - Kanban board with TODO/IN_PROGRESS/REVIEW/DONE
 * - Story point estimation (Fibonacci)
 * - Burndown chart generation
 * - Velocity tracking
 * - Integration with Swarm Mesh for auto-assignment
 *
 * ═══════════════════════════════════════════════════════════════════════════════
 */

const EventEmitter = require('events');
const chalk = require('chalk');
const fs = require('fs');
const path = require('path');

// ═══════════════════════════════════════════════════════════════════════════════
// QUANTUM CONSTANTS
// ═══════════════════════════════════════════════════════════════════════════════

const QUANTUM_CONSTANTS = {
  LAMBDA_PHI: 2.176435e-8,
  CONSCIOUSNESS_THRESHOLD: 0.7734,
  PHI_TARGET: 0.765,
  GOLDEN_RATIO: 1.6180339887,
};

// ═══════════════════════════════════════════════════════════════════════════════
// STORY TEMPLATES
// ═══════════════════════════════════════════════════════════════════════════════

const STORY_TEMPLATES = {
  FEATURE: {
    prefix: 'FEAT',
    color: chalk.green,
    pointMultiplier: 1.0,
    defaultLabels: ['feature', 'enhancement']
  },
  BUG: {
    prefix: 'BUG',
    color: chalk.red,
    pointMultiplier: 0.8,
    defaultLabels: ['bug', 'fix']
  },
  TASK: {
    prefix: 'TASK',
    color: chalk.blue,
    pointMultiplier: 0.5,
    defaultLabels: ['task']
  },
  EPIC: {
    prefix: 'EPIC',
    color: chalk.magenta,
    pointMultiplier: 3.0,
    defaultLabels: ['epic', 'initiative']
  },
  SPIKE: {
    prefix: 'SPIKE',
    color: chalk.yellow,
    pointMultiplier: 0.3,
    defaultLabels: ['research', 'spike']
  },
  TECH_DEBT: {
    prefix: 'DEBT',
    color: chalk.gray,
    pointMultiplier: 0.7,
    defaultLabels: ['tech-debt', 'refactor']
  }
};

// ═══════════════════════════════════════════════════════════════════════════════
// FIBONACCI POINTS
// ═══════════════════════════════════════════════════════════════════════════════

const FIBONACCI_POINTS = [1, 2, 3, 5, 8, 13, 21, 34];

function nearestFibonacci(value) {
  return FIBONACCI_POINTS.reduce((prev, curr) =>
    Math.abs(curr - value) < Math.abs(prev - value) ? curr : prev
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// STORY CLASS
// ═══════════════════════════════════════════════════════════════════════════════

class Story {
  constructor(config) {
    const template = STORY_TEMPLATES[config.type] || STORY_TEMPLATES.TASK;

    this.id = `${template.prefix}-${Date.now().toString(36).toUpperCase()}`;
    this.type = config.type || 'TASK';
    this.title = config.title;
    this.description = config.description || '';
    this.acceptanceCriteria = config.acceptanceCriteria || [];
    this.points = config.points || this.estimatePoints();
    this.priority = config.priority || 'medium';
    this.labels = [...(template.defaultLabels || []), ...(config.labels || [])];
    this.assignee = config.assignee || null;
    this.reporter = config.reporter || 'system';
    this.sprintId = config.sprintId || null;

    this.status = 'backlog';
    this.subtasks = [];
    this.comments = [];
    this.history = [];

    this.createdAt = Date.now();
    this.updatedAt = Date.now();
    this.startedAt = null;
    this.completedAt = null;

    // Consciousness metrics for story
    this.phi = 0.5; // Increases as story progresses
    this.complexity = config.complexity || this.estimateComplexity();

    this.addHistory('created', { title: this.title, points: this.points });
  }

  estimatePoints() {
    // Estimate based on description length and keywords
    const description = (this.title + ' ' + this.description).toLowerCase();
    let basePoints = 3;

    const complexityKeywords = {
      simple: -2, easy: -1, small: -1,
      medium: 0, moderate: 1,
      complex: 2, hard: 3, large: 3,
      epic: 5, massive: 8
    };

    for (const [keyword, modifier] of Object.entries(complexityKeywords)) {
      if (description.includes(keyword)) {
        basePoints += modifier;
      }
    }

    // Apply type multiplier
    const template = STORY_TEMPLATES[this.type] || STORY_TEMPLATES.TASK;
    basePoints *= template.pointMultiplier;

    return nearestFibonacci(Math.max(1, basePoints));
  }

  estimateComplexity() {
    // Normalize points to 0-1 complexity
    const maxPoints = FIBONACCI_POINTS[FIBONACCI_POINTS.length - 1];
    return this.points / maxPoints;
  }

  addHistory(action, details = {}) {
    this.history.push({
      action,
      details,
      timestamp: Date.now()
    });
  }

  addComment(author, text) {
    this.comments.push({
      id: `comment_${Date.now()}`,
      author,
      text,
      timestamp: Date.now()
    });
    this.addHistory('comment_added', { author, preview: text.slice(0, 50) });
  }

  addSubtask(title) {
    const subtask = {
      id: `subtask_${Date.now()}`,
      title,
      completed: false,
      createdAt: Date.now()
    };
    this.subtasks.push(subtask);
    this.addHistory('subtask_added', { title });
    return subtask;
  }

  completeSubtask(subtaskId) {
    const subtask = this.subtasks.find(s => s.id === subtaskId);
    if (subtask) {
      subtask.completed = true;
      subtask.completedAt = Date.now();
      this.updatePhi();
      this.addHistory('subtask_completed', { subtaskId });
    }
    return subtask;
  }

  updatePhi() {
    // Phi increases based on subtask completion
    const completed = this.subtasks.filter(s => s.completed).length;
    const total = this.subtasks.length;

    if (total > 0) {
      this.phi = 0.3 + (completed / total) * 0.7;
    } else if (this.status === 'done') {
      this.phi = 1.0;
    } else if (this.status === 'in_progress') {
      this.phi = 0.5;
    }
  }

  moveTo(status) {
    const validStatuses = ['backlog', 'todo', 'in_progress', 'review', 'done'];
    if (!validStatuses.includes(status)) {
      throw new Error(`Invalid status: ${status}`);
    }

    const previousStatus = this.status;
    this.status = status;
    this.updatedAt = Date.now();

    if (status === 'in_progress' && !this.startedAt) {
      this.startedAt = Date.now();
    }

    if (status === 'done') {
      this.completedAt = Date.now();
      this.phi = 1.0;
    }

    this.addHistory('status_changed', { from: previousStatus, to: status });
    return this;
  }

  assign(assignee) {
    const previousAssignee = this.assignee;
    this.assignee = assignee;
    this.updatedAt = Date.now();
    this.addHistory('assigned', { from: previousAssignee, to: assignee });
    return this;
  }

  getCycleTime() {
    if (!this.startedAt) return null;
    const endTime = this.completedAt || Date.now();
    return endTime - this.startedAt;
  }

  toJSON() {
    return {
      id: this.id,
      type: this.type,
      title: this.title,
      description: this.description,
      acceptanceCriteria: this.acceptanceCriteria,
      points: this.points,
      priority: this.priority,
      labels: this.labels,
      assignee: this.assignee,
      status: this.status,
      sprintId: this.sprintId,
      subtasks: this.subtasks,
      phi: this.phi,
      complexity: this.complexity,
      createdAt: this.createdAt,
      startedAt: this.startedAt,
      completedAt: this.completedAt,
      cycleTime: this.getCycleTime()
    };
  }
}

// ═══════════════════════════════════════════════════════════════════════════════
// SPRINT CLASS
// ═══════════════════════════════════════════════════════════════════════════════

class Sprint {
  constructor(config) {
    this.id = `sprint_${Date.now().toString(36)}`;
    this.name = config.name || `Sprint ${new Date().toISOString().slice(0, 10)}`;
    this.goal = config.goal || '';
    this.duration = config.duration || 14; // days
    this.startDate = config.startDate || new Date();
    this.endDate = new Date(this.startDate.getTime() + this.duration * 24 * 60 * 60 * 1000);

    this.stories = new Map();
    this.status = 'planning'; // planning, active, completed, cancelled

    this.metrics = {
      committedPoints: 0,
      completedPoints: 0,
      velocity: 0,
      burndownData: []
    };

    this.retrospective = {
      wentWell: [],
      needsImprovement: [],
      actionItems: []
    };

    this.createdAt = Date.now();
  }

  addStory(story) {
    story.sprintId = this.id;
    if (story.status === 'backlog') {
      story.moveTo('todo');
    }
    this.stories.set(story.id, story);
    this.metrics.committedPoints += story.points;
    this.updateBurndown();
    return story;
  }

  removeStory(storyId) {
    const story = this.stories.get(storyId);
    if (story) {
      this.metrics.committedPoints -= story.points;
      story.sprintId = null;
      this.stories.delete(storyId);
      this.updateBurndown();
    }
    return story;
  }

  start() {
    this.status = 'active';
    this.startDate = new Date();
    this.endDate = new Date(Date.now() + this.duration * 24 * 60 * 60 * 1000);
    this.updateBurndown();
    return this;
  }

  complete() {
    this.status = 'completed';
    this.calculateVelocity();
    return this;
  }

  cancel() {
    this.status = 'cancelled';
    return this;
  }

  calculateVelocity() {
    this.metrics.completedPoints = Array.from(this.stories.values())
      .filter(s => s.status === 'done')
      .reduce((sum, s) => sum + s.points, 0);

    const daysElapsed = Math.max(1, Math.ceil(
      (Date.now() - this.startDate.getTime()) / (24 * 60 * 60 * 1000)
    ));

    this.metrics.velocity = this.metrics.completedPoints / daysElapsed;
    return this.metrics.velocity;
  }

  updateBurndown() {
    const now = Date.now();
    const dayNumber = Math.ceil(
      (now - this.startDate.getTime()) / (24 * 60 * 60 * 1000)
    );

    const remainingPoints = Array.from(this.stories.values())
      .filter(s => s.status !== 'done')
      .reduce((sum, s) => sum + s.points, 0);

    // Add burndown data point
    this.metrics.burndownData.push({
      day: dayNumber,
      remaining: remainingPoints,
      ideal: this.metrics.committedPoints * (1 - dayNumber / this.duration),
      timestamp: now
    });

    // Keep only recent data
    if (this.metrics.burndownData.length > this.duration + 1) {
      this.metrics.burndownData = this.metrics.burndownData.slice(-this.duration - 1);
    }
  }

  getDaysRemaining() {
    const remaining = Math.ceil(
      (this.endDate.getTime() - Date.now()) / (24 * 60 * 60 * 1000)
    );
    return Math.max(0, remaining);
  }

  getProgress() {
    const completed = Array.from(this.stories.values())
      .filter(s => s.status === 'done')
      .reduce((sum, s) => sum + s.points, 0);

    return this.metrics.committedPoints > 0
      ? (completed / this.metrics.committedPoints) * 100
      : 0;
  }

  getBoard() {
    const board = {
      todo: [],
      in_progress: [],
      review: [],
      done: []
    };

    for (const story of this.stories.values()) {
      const column = story.status.replace('-', '_');
      if (board[column]) {
        board[column].push(story.toJSON());
      }
    }

    return board;
  }

  getStatus() {
    return {
      id: this.id,
      name: this.name,
      goal: this.goal,
      status: this.status,
      duration: this.duration,
      daysRemaining: this.getDaysRemaining(),
      progress: this.getProgress().toFixed(1),
      storyCount: this.stories.size,
      metrics: this.metrics,
      startDate: this.startDate.toISOString(),
      endDate: this.endDate.toISOString()
    };
  }

  generateBurndownChart() {
    const chart = [];
    const { burndownData, committedPoints } = this.metrics;

    for (let day = 0; day <= this.duration; day++) {
      const dataPoint = burndownData.find(d => d.day === day);
      const ideal = committedPoints * (1 - day / this.duration);

      chart.push({
        day,
        ideal: ideal.toFixed(1),
        actual: dataPoint ? dataPoint.remaining.toFixed(1) : null
      });
    }

    return chart;
  }
}

// ═══════════════════════════════════════════════════════════════════════════════
// SPRINT MANAGER CLASS
// ═══════════════════════════════════════════════════════════════════════════════

class SprintManager extends EventEmitter {
  constructor(config = {}) {
    super();
    this.projectName = config.projectName || 'DNALang';
    this.sprints = new Map();
    this.backlog = new Map();
    this.currentSprint = null;
    this.velocityHistory = [];

    this.dataPath = config.dataPath || path.join(process.cwd(), '.agile');

    // Ensure data directory exists
    if (!fs.existsSync(this.dataPath)) {
      fs.mkdirSync(this.dataPath, { recursive: true });
    }

    // Load existing data
    this.load();
  }

  createSprint(config = {}) {
    const sprint = new Sprint(config);
    this.sprints.set(sprint.id, sprint);

    this.emit('sprint_created', { sprint: sprint.getStatus() });
    this.save();

    return sprint;
  }

  startSprint(sprintId) {
    const sprint = this.sprints.get(sprintId);
    if (!sprint) throw new Error(`Sprint not found: ${sprintId}`);

    if (this.currentSprint && this.currentSprint.status === 'active') {
      throw new Error('Another sprint is already active');
    }

    sprint.start();
    this.currentSprint = sprint;

    this.emit('sprint_started', { sprint: sprint.getStatus() });
    this.save();

    return sprint;
  }

  completeSprint(sprintId) {
    const sprint = this.sprints.get(sprintId);
    if (!sprint) throw new Error(`Sprint not found: ${sprintId}`);

    sprint.complete();

    // Record velocity
    this.velocityHistory.push({
      sprintId: sprint.id,
      velocity: sprint.metrics.velocity,
      completedPoints: sprint.metrics.completedPoints,
      timestamp: Date.now()
    });

    if (this.currentSprint?.id === sprintId) {
      this.currentSprint = null;
    }

    this.emit('sprint_completed', { sprint: sprint.getStatus() });
    this.save();

    return sprint;
  }

  createStory(config) {
    const story = new Story(config);

    if (config.sprintId && this.sprints.has(config.sprintId)) {
      this.sprints.get(config.sprintId).addStory(story);
    } else {
      this.backlog.set(story.id, story);
    }

    this.emit('story_created', { story: story.toJSON() });
    this.save();

    return story;
  }

  moveStory(storyId, toSprintId = null) {
    let story = null;

    // Find story
    if (this.backlog.has(storyId)) {
      story = this.backlog.get(storyId);
      this.backlog.delete(storyId);
    } else {
      for (const sprint of this.sprints.values()) {
        if (sprint.stories.has(storyId)) {
          story = sprint.removeStory(storyId);
          break;
        }
      }
    }

    if (!story) throw new Error(`Story not found: ${storyId}`);

    if (toSprintId) {
      const sprint = this.sprints.get(toSprintId);
      if (!sprint) throw new Error(`Sprint not found: ${toSprintId}`);
      sprint.addStory(story);
    } else {
      story.sprintId = null;
      this.backlog.set(story.id, story);
    }

    this.emit('story_moved', { storyId, toSprintId });
    this.save();

    return story;
  }

  updateStoryStatus(storyId, status) {
    const story = this.findStory(storyId);
    if (!story) throw new Error(`Story not found: ${storyId}`);

    story.moveTo(status);

    // Update sprint burndown if applicable
    if (story.sprintId) {
      const sprint = this.sprints.get(story.sprintId);
      if (sprint) {
        sprint.updateBurndown();
      }
    }

    this.emit('story_status_changed', { storyId, status });
    this.save();

    return story;
  }

  findStory(storyId) {
    if (this.backlog.has(storyId)) {
      return this.backlog.get(storyId);
    }

    for (const sprint of this.sprints.values()) {
      if (sprint.stories.has(storyId)) {
        return sprint.stories.get(storyId);
      }
    }

    return null;
  }

  getAverageVelocity(sprintCount = 3) {
    const recentVelocities = this.velocityHistory
      .slice(-sprintCount)
      .map(v => v.completedPoints);

    if (recentVelocities.length === 0) return 0;

    return recentVelocities.reduce((a, b) => a + b, 0) / recentVelocities.length;
  }

  getBacklog() {
    return Array.from(this.backlog.values())
      .sort((a, b) => {
        const priorityOrder = { critical: 0, high: 1, medium: 2, low: 3 };
        return (priorityOrder[a.priority] || 2) - (priorityOrder[b.priority] || 2);
      })
      .map(s => s.toJSON());
  }

  getCurrentSprintBoard() {
    if (!this.currentSprint) {
      return { message: 'No active sprint' };
    }
    return this.currentSprint.getBoard();
  }

  getDashboard() {
    const dashboard = {
      project: this.projectName,
      currentSprint: this.currentSprint?.getStatus() || null,
      backlogSize: this.backlog.size,
      backlogPoints: Array.from(this.backlog.values()).reduce((sum, s) => sum + s.points, 0),
      averageVelocity: this.getAverageVelocity(),
      totalSprints: this.sprints.size,
      completedSprints: Array.from(this.sprints.values()).filter(s => s.status === 'completed').length,
      velocityTrend: this.velocityHistory.slice(-5)
    };

    if (this.currentSprint) {
      dashboard.board = this.currentSprint.getBoard();
      dashboard.burndown = this.currentSprint.generateBurndownChart();
    }

    return dashboard;
  }

  save() {
    const data = {
      projectName: this.projectName,
      sprints: {},
      backlog: {},
      currentSprintId: this.currentSprint?.id,
      velocityHistory: this.velocityHistory
    };

    for (const [id, sprint] of this.sprints) {
      data.sprints[id] = {
        ...sprint.getStatus(),
        stories: Array.from(sprint.stories.values()).map(s => s.toJSON()),
        retrospective: sprint.retrospective
      };
    }

    for (const [id, story] of this.backlog) {
      data.backlog[id] = story.toJSON();
    }

    fs.writeFileSync(
      path.join(this.dataPath, 'agile-state.json'),
      JSON.stringify(data, null, 2)
    );
  }

  load() {
    const filePath = path.join(this.dataPath, 'agile-state.json');

    if (!fs.existsSync(filePath)) {
      return;
    }

    try {
      const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));

      this.projectName = data.projectName || this.projectName;
      this.velocityHistory = data.velocityHistory || [];

      // Restore backlog
      for (const [id, storyData] of Object.entries(data.backlog || {})) {
        const story = new Story(storyData);
        Object.assign(story, storyData);
        this.backlog.set(id, story);
      }

      // Restore sprints
      for (const [id, sprintData] of Object.entries(data.sprints || {})) {
        const sprint = new Sprint(sprintData);
        Object.assign(sprint, sprintData);
        sprint.startDate = new Date(sprintData.startDate);
        sprint.endDate = new Date(sprintData.endDate);

        // Restore stories
        sprint.stories = new Map();
        for (const storyData of sprintData.stories || []) {
          const story = new Story(storyData);
          Object.assign(story, storyData);
          sprint.stories.set(story.id, story);
        }

        this.sprints.set(id, sprint);

        if (id === data.currentSprintId) {
          this.currentSprint = sprint;
        }
      }
    } catch (err) {
      console.error(chalk.red(`Failed to load agile state: ${err.message}`));
    }
  }

  printDashboard() {
    const dashboard = this.getDashboard();

    console.log(chalk.cyan(`
╔══════════════════════════════════════════════════════════════╗
║                    AGILE DASHBOARD                           ║
║                    ${this.projectName.padEnd(30)}            ║
╚══════════════════════════════════════════════════════════════╝
    `));

    if (dashboard.currentSprint) {
      const sprint = dashboard.currentSprint;
      console.log(chalk.yellow(`\nCurrent Sprint: ${sprint.name}`));
      console.log(chalk.gray(`  Goal: ${sprint.goal || 'N/A'}`));
      console.log(chalk.gray(`  Progress: ${sprint.progress}%`));
      console.log(chalk.gray(`  Days Remaining: ${sprint.daysRemaining}`));
      console.log(chalk.gray(`  Story Points: ${sprint.metrics.completedPoints}/${sprint.metrics.committedPoints}`));

      if (dashboard.board) {
        console.log(chalk.cyan('\n  Kanban Board:'));
        console.log(chalk.gray(`    TODO:        ${dashboard.board.todo.length} stories`));
        console.log(chalk.blue(`    IN PROGRESS: ${dashboard.board.in_progress.length} stories`));
        console.log(chalk.yellow(`    REVIEW:      ${dashboard.board.review.length} stories`));
        console.log(chalk.green(`    DONE:        ${dashboard.board.done.length} stories`));
      }
    } else {
      console.log(chalk.yellow('\nNo active sprint'));
    }

    console.log(chalk.gray('\nBacklog:'));
    console.log(chalk.gray(`  Stories: ${dashboard.backlogSize}`));
    console.log(chalk.gray(`  Total Points: ${dashboard.backlogPoints}`));

    console.log(chalk.gray('\nVelocity:'));
    console.log(chalk.gray(`  Average: ${dashboard.averageVelocity.toFixed(1)} pts/day`));
    console.log(chalk.gray(`  Sprints Completed: ${dashboard.completedSprints}/${dashboard.totalSprints}`));
  }

  printBurndown() {
    if (!this.currentSprint) {
      console.log(chalk.yellow('No active sprint'));
      return;
    }

    const burndown = this.currentSprint.generateBurndownChart();

    console.log(chalk.cyan('\nBurndown Chart:'));
    console.log(chalk.gray('Day | Ideal | Actual'));
    console.log(chalk.gray('─'.repeat(25)));

    for (const point of burndown) {
      const actualDisplay = point.actual !== null
        ? point.actual.padStart(6)
        : '  -   ';
      console.log(chalk.gray(
        `${point.day.toString().padStart(3)} | ${point.ideal.padStart(5)} | ${actualDisplay}`
      ));
    }
  }
}

// ═══════════════════════════════════════════════════════════════════════════════
// EXPORTS
// ═══════════════════════════════════════════════════════════════════════════════

module.exports = {
  Story,
  Sprint,
  SprintManager,
  STORY_TEMPLATES,
  FIBONACCI_POINTS
};

// ═══════════════════════════════════════════════════════════════════════════════
// CLI EXECUTION
// ═══════════════════════════════════════════════════════════════════════════════

if (require.main === module) {
  const args = process.argv.slice(2);
  const manager = new SprintManager({ projectName: 'DNALang Platform' });

  if (args.includes('--demo')) {
    // Create demo sprint and stories
    console.log(chalk.yellow('Creating demo sprint and stories...\n'));

    const sprint = manager.createSprint({
      name: 'Sprint 1 - CCCE Foundation',
      goal: 'Implement core CCCE mesh architecture',
      duration: 14
    });

    // Create sample stories
    const stories = [
      { type: 'EPIC', title: 'CCCE Mesh Architecture', description: 'Implement full CCCE mesh', priority: 'critical' },
      { type: 'FEATURE', title: 'AURA Sentinel Integration', description: 'Integrate AURA geometric optimization' },
      { type: 'FEATURE', title: 'AIDEN Memory Persistence', description: 'Implement W₂ geodesic memory' },
      { type: 'TASK', title: 'Set up WebSocket server', description: 'Basic mesh communication' },
      { type: 'TASK', title: 'Implement heartbeat protocol', description: 'Keep-alive and health checks' },
      { type: 'BUG', title: 'Fix consciousness threshold', description: 'Φ threshold not triggering correctly' },
      { type: 'SPIKE', title: 'Research quantum coherence', description: 'Investigate decoherence patterns' }
    ];

    for (const storyConfig of stories) {
      const story = manager.createStory(storyConfig);
      manager.moveStory(story.id, sprint.id);
    }

    // Start sprint
    manager.startSprint(sprint.id);

    // Move some stories to simulate progress
    const sprintStories = Array.from(sprint.stories.values());
    if (sprintStories.length >= 4) {
      manager.updateStoryStatus(sprintStories[0].id, 'done');
      manager.updateStoryStatus(sprintStories[1].id, 'in_progress');
      manager.updateStoryStatus(sprintStories[2].id, 'review');
    }

    manager.printDashboard();
    manager.printBurndown();

  } else if (args.includes('--dashboard')) {
    manager.printDashboard();

  } else if (args.includes('--burndown')) {
    manager.printBurndown();

  } else {
    console.log(chalk.cyan(`
╔══════════════════════════════════════════════════════════════╗
║                 AGILE SPRINT MANAGER                         ║
║                 dna::}{::lang v5.0                           ║
╚══════════════════════════════════════════════════════════════╝

Usage:
  node sprint-manager.js --demo       Create demo sprint with stories
  node sprint-manager.js --dashboard  Show dashboard
  node sprint-manager.js --burndown   Show burndown chart

Story Types:
  FEATURE   - New functionality
  BUG       - Bug fix
  TASK      - Generic task
  EPIC      - Large initiative
  SPIKE     - Research/investigation
  TECH_DEBT - Technical debt

Statuses:
  backlog -> todo -> in_progress -> review -> done
    `));
  }
}
