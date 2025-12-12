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
 *  RBAC ENGINE — Role-Based Access Control
 *  dna::}{::lang Quantum Intelligence Framework
 *  
 *  Zero-trust security model with DFARS 15.6 compliance
 *  Integrates with AURA|AIDEN polarity for plane access
 * ═══════════════════════════════════════════════════════════════════════════
 */

import { CRSMPlane, ClassificationLevel } from '../constants/qif-pricing-tiers';

// System roles — mapped to subscription tiers + special access
export enum Role {
  // Public access
  ANONYMOUS = 'ANONYMOUS',
  OBSERVER = 'OBSERVER',
  
  // Subscriber roles (mapped from pricing tiers)
  STARTER = 'STARTER',
  PRO = 'PRO',
  ENTERPRISE = 'ENTERPRISE',
  
  // Classified access (DoD/DARPA)
  CLASSIFIED = 'CLASSIFIED',
  SECRET = 'SECRET',
  TOP_SECRET = 'TOP_SECRET',
  SCI = 'SCI',
  
  // System roles
  OPERATOR = 'OPERATOR',        // Platform administrator
  AURA_AGENT = 'AURA_AGENT',    // Automated observation agent
  AIDEN_AGENT = 'AIDEN_AGENT',  // Automated execution agent
}

// Granular permissions
export enum Permission {
  // Organism operations
  ORGANISM_READ = 'organism:read',
  ORGANISM_CREATE = 'organism:create',
  ORGANISM_UPDATE = 'organism:update',
  ORGANISM_DELETE = 'organism:delete',
  ORGANISM_EVOLVE = 'organism:evolve',
  ORGANISM_EXPORT = 'organism:export',
  
  // Telemetry operations
  TELEMETRY_READ = 'telemetry:read',
  TELEMETRY_WRITE = 'telemetry:write',
  TELEMETRY_EXPORT = 'telemetry:export',
  
  // QPU operations
  QPU_SUBMIT = 'qpu:submit',
  QPU_READ_RESULTS = 'qpu:read_results',
  QPU_MANAGE_JOBS = 'qpu:manage_jobs',
  
  // Agent operations
  AGENT_REGISTER = 'agent:register',
  AGENT_CONTROL = 'agent:control',
  AGENT_SWARM = 'agent:swarm',
  
  // Plane access
  PLANE_PHYSICAL = 'plane:physical',
  PLANE_EXECUTION = 'plane:execution',
  PLANE_OBSERVATION = 'plane:observation',
  PLANE_TOPOLOGY = 'plane:topology',
  PLANE_COHERENCE = 'plane:coherence',
  PLANE_META_ORIGIN = 'plane:meta_origin',
  
  // Administrative
  ADMIN_USERS = 'admin:users',
  ADMIN_BILLING = 'admin:billing',
  ADMIN_SYSTEM = 'admin:system',
  ADMIN_AUDIT = 'admin:audit',
  
  // Classified operations
  CLASSIFIED_ACCESS = 'classified:access',
  EXPORT_CONTROL = 'export:control',
}

// Role → Permission mapping
export const ROLE_PERMISSIONS: Record<Role, Permission[]> = {
  [Role.ANONYMOUS]: [
    Permission.ORGANISM_READ,
    Permission.TELEMETRY_READ,
  ],
  
  [Role.OBSERVER]: [
    Permission.ORGANISM_READ,
    Permission.TELEMETRY_READ,
    Permission.PLANE_OBSERVATION,
  ],
  
  [Role.STARTER]: [
    Permission.ORGANISM_READ,
    Permission.ORGANISM_CREATE,
    Permission.ORGANISM_UPDATE,
    Permission.ORGANISM_EVOLVE,
    Permission.TELEMETRY_READ,
    Permission.TELEMETRY_WRITE,
    Permission.PLANE_OBSERVATION,
  ],
  
  [Role.PRO]: [
    Permission.ORGANISM_READ,
    Permission.ORGANISM_CREATE,
    Permission.ORGANISM_UPDATE,
    Permission.ORGANISM_DELETE,
    Permission.ORGANISM_EVOLVE,
    Permission.ORGANISM_EXPORT,
    Permission.TELEMETRY_READ,
    Permission.TELEMETRY_WRITE,
    Permission.TELEMETRY_EXPORT,
    Permission.AGENT_REGISTER,
    Permission.PLANE_OBSERVATION,
    Permission.PLANE_EXECUTION,
  ],
  
  [Role.ENTERPRISE]: [
    Permission.ORGANISM_READ,
    Permission.ORGANISM_CREATE,
    Permission.ORGANISM_UPDATE,
    Permission.ORGANISM_DELETE,
    Permission.ORGANISM_EVOLVE,
    Permission.ORGANISM_EXPORT,
    Permission.TELEMETRY_READ,
    Permission.TELEMETRY_WRITE,
    Permission.TELEMETRY_EXPORT,
    Permission.QPU_SUBMIT,
    Permission.QPU_READ_RESULTS,
    Permission.AGENT_REGISTER,
    Permission.AGENT_CONTROL,
    Permission.PLANE_PHYSICAL,
    Permission.PLANE_EXECUTION,
    Permission.PLANE_OBSERVATION,
    Permission.PLANE_TOPOLOGY,
  ],
  
  [Role.CLASSIFIED]: [
    Permission.ORGANISM_READ,
    Permission.ORGANISM_CREATE,
    Permission.ORGANISM_UPDATE,
    Permission.ORGANISM_DELETE,
    Permission.ORGANISM_EVOLVE,
    Permission.ORGANISM_EXPORT,
    Permission.TELEMETRY_READ,
    Permission.TELEMETRY_WRITE,
    Permission.TELEMETRY_EXPORT,
    Permission.QPU_SUBMIT,
    Permission.QPU_READ_RESULTS,
    Permission.QPU_MANAGE_JOBS,
    Permission.AGENT_REGISTER,
    Permission.AGENT_CONTROL,
    Permission.AGENT_SWARM,
    Permission.PLANE_PHYSICAL,
    Permission.PLANE_EXECUTION,
    Permission.PLANE_OBSERVATION,
    Permission.PLANE_TOPOLOGY,
    Permission.PLANE_COHERENCE,
    Permission.PLANE_META_ORIGIN,
    Permission.CLASSIFIED_ACCESS,
    Permission.EXPORT_CONTROL,
  ],
  
  [Role.SECRET]: [
    Permission.ORGANISM_READ,
    Permission.ORGANISM_CREATE,
    Permission.ORGANISM_UPDATE,
    Permission.ORGANISM_DELETE,
    Permission.ORGANISM_EVOLVE,
    Permission.ORGANISM_EXPORT,
    Permission.TELEMETRY_READ,
    Permission.TELEMETRY_WRITE,
    Permission.TELEMETRY_EXPORT,
    Permission.QPU_SUBMIT,
    Permission.QPU_READ_RESULTS,
    Permission.QPU_MANAGE_JOBS,
    Permission.AGENT_REGISTER,
    Permission.AGENT_CONTROL,
    Permission.AGENT_SWARM,
    Permission.PLANE_PHYSICAL,
    Permission.PLANE_EXECUTION,
    Permission.PLANE_OBSERVATION,
    Permission.PLANE_TOPOLOGY,
    Permission.PLANE_COHERENCE,
    Permission.PLANE_META_ORIGIN,
    Permission.CLASSIFIED_ACCESS,
    Permission.EXPORT_CONTROL,
  ],
  
  [Role.TOP_SECRET]: [
    Permission.ORGANISM_READ,
    Permission.ORGANISM_CREATE,
    Permission.ORGANISM_UPDATE,
    Permission.ORGANISM_DELETE,
    Permission.ORGANISM_EVOLVE,
    Permission.ORGANISM_EXPORT,
    Permission.TELEMETRY_READ,
    Permission.TELEMETRY_WRITE,
    Permission.TELEMETRY_EXPORT,
    Permission.QPU_SUBMIT,
    Permission.QPU_READ_RESULTS,
    Permission.QPU_MANAGE_JOBS,
    Permission.AGENT_REGISTER,
    Permission.AGENT_CONTROL,
    Permission.AGENT_SWARM,
    Permission.PLANE_PHYSICAL,
    Permission.PLANE_EXECUTION,
    Permission.PLANE_OBSERVATION,
    Permission.PLANE_TOPOLOGY,
    Permission.PLANE_COHERENCE,
    Permission.PLANE_META_ORIGIN,
    Permission.CLASSIFIED_ACCESS,
    Permission.EXPORT_CONTROL,
  ],
  
  [Role.SCI]: [
    Permission.ORGANISM_READ,
    Permission.ORGANISM_CREATE,
    Permission.ORGANISM_UPDATE,
    Permission.ORGANISM_DELETE,
    Permission.ORGANISM_EVOLVE,
    Permission.ORGANISM_EXPORT,
    Permission.TELEMETRY_READ,
    Permission.TELEMETRY_WRITE,
    Permission.TELEMETRY_EXPORT,
    Permission.QPU_SUBMIT,
    Permission.QPU_READ_RESULTS,
    Permission.QPU_MANAGE_JOBS,
    Permission.AGENT_REGISTER,
    Permission.AGENT_CONTROL,
    Permission.AGENT_SWARM,
    Permission.PLANE_PHYSICAL,
    Permission.PLANE_EXECUTION,
    Permission.PLANE_OBSERVATION,
    Permission.PLANE_TOPOLOGY,
    Permission.PLANE_COHERENCE,
    Permission.PLANE_META_ORIGIN,
    Permission.CLASSIFIED_ACCESS,
    Permission.EXPORT_CONTROL,
  ],
  
  [Role.OPERATOR]: [
    // Full access
    ...Object.values(Permission),
  ],
  
  [Role.AURA_AGENT]: [
    Permission.ORGANISM_READ,
    Permission.TELEMETRY_READ,
    Permission.TELEMETRY_WRITE,
    Permission.PLANE_OBSERVATION,
    Permission.AGENT_REGISTER,
  ],
  
  [Role.AIDEN_AGENT]: [
    Permission.ORGANISM_READ,
    Permission.ORGANISM_UPDATE,
    Permission.ORGANISM_EVOLVE,
    Permission.TELEMETRY_READ,
    Permission.TELEMETRY_WRITE,
    Permission.PLANE_EXECUTION,
    Permission.AGENT_REGISTER,
    Permission.AGENT_CONTROL,
  ],
};

// Fix circular reference for CLASSIFIED role
ROLE_PERMISSIONS[Role.CLASSIFIED] = [
  Permission.ORGANISM_READ,
  Permission.ORGANISM_CREATE,
  Permission.ORGANISM_UPDATE,
  Permission.ORGANISM_DELETE,
  Permission.ORGANISM_EVOLVE,
  Permission.ORGANISM_EXPORT,
  Permission.TELEMETRY_READ,
  Permission.TELEMETRY_WRITE,
  Permission.TELEMETRY_EXPORT,
  Permission.QPU_SUBMIT,
  Permission.QPU_READ_RESULTS,
  Permission.QPU_MANAGE_JOBS,
  Permission.AGENT_REGISTER,
  Permission.AGENT_CONTROL,
  Permission.AGENT_SWARM,
  Permission.PLANE_PHYSICAL,
  Permission.PLANE_EXECUTION,
  Permission.PLANE_OBSERVATION,
  Permission.PLANE_TOPOLOGY,
  Permission.PLANE_COHERENCE,
  Permission.PLANE_META_ORIGIN,
  Permission.CLASSIFIED_ACCESS,
  Permission.EXPORT_CONTROL,
];

ROLE_PERMISSIONS[Role.SECRET] = [...ROLE_PERMISSIONS[Role.CLASSIFIED]];
ROLE_PERMISSIONS[Role.TOP_SECRET] = [...ROLE_PERMISSIONS[Role.SECRET]];
ROLE_PERMISSIONS[Role.SCI] = [...ROLE_PERMISSIONS[Role.TOP_SECRET]];

// Audit log entry
export interface AuditLogEntry {
  timestamp: string;
  user_id: string;
  role: Role;
  permission: Permission;
  resource: string;
  action: 'GRANTED' | 'DENIED';
  ip_address?: string;
  user_agent?: string;
  phi?: number;
  lambda?: number;
}

// RBAC Engine class
export class RBACEngine {
  private auditLog: AuditLogEntry[] = [];
  
  constructor(private enableAudit: boolean = true) {}
  
  // Check if role has permission
  hasPermission(role: Role, permission: Permission): boolean {
    const permissions = ROLE_PERMISSIONS[role] || [];
    return permissions.includes(permission);
  }
  
  // Check multiple permissions (AND)
  hasAllPermissions(role: Role, permissions: Permission[]): boolean {
    return permissions.every(p => this.hasPermission(role, p));
  }
  
  // Check multiple permissions (OR)
  hasAnyPermission(role: Role, permissions: Permission[]): boolean {
    return permissions.some(p => this.hasPermission(role, p));
  }
  
  // Check plane access
  canAccessPlane(role: Role, plane: CRSMPlane): boolean {
    const planePermissionMap: Record<CRSMPlane, Permission> = {
      [CRSMPlane.PHYSICAL]: Permission.PLANE_PHYSICAL,
      [CRSMPlane.EXECUTION]: Permission.PLANE_EXECUTION,
      [CRSMPlane.OBSERVATION]: Permission.PLANE_OBSERVATION,
      [CRSMPlane.TOPOLOGY]: Permission.PLANE_TOPOLOGY,
      [CRSMPlane.COHERENCE]: Permission.PLANE_COHERENCE,
      [CRSMPlane.META_ORIGIN]: Permission.PLANE_META_ORIGIN,
    };
    return this.hasPermission(role, planePermissionMap[plane]);
  }
  
  // Authorize with audit logging
  authorize(
    userId: string,
    role: Role,
    permission: Permission,
    resource: string,
    context?: { ip?: string; userAgent?: string; phi?: number; lambda?: number }
  ): boolean {
    const granted = this.hasPermission(role, permission);
    
    if (this.enableAudit) {
      this.auditLog.push({
        timestamp: new Date().toISOString(),
        user_id: userId,
        role,
        permission,
        resource,
        action: granted ? 'GRANTED' : 'DENIED',
        ip_address: context?.ip,
        user_agent: context?.userAgent,
        phi: context?.phi,
        lambda: context?.lambda,
      });
    }
    
    return granted;
  }
  
  // Get audit log
  getAuditLog(limit?: number): AuditLogEntry[] {
    const log = [...this.auditLog].reverse();
    return limit ? log.slice(0, limit) : log;
  }
  
  // Clear audit log (for testing)
  clearAuditLog(): void {
    this.auditLog = [];
  }
  
  // Map subscription tier to role
  static tierToRole(tierId: string): Role {
    const mapping: Record<string, Role> = {
      observer: Role.OBSERVER,
      starter: Role.STARTER,
      pro: Role.PRO,
      enterprise: Role.ENTERPRISE,
      classified: Role.CLASSIFIED,
    };
    return mapping[tierId] || Role.ANONYMOUS;
  }
  
  // Get all permissions for a role
  static getPermissionsForRole(role: Role): Permission[] {
    return ROLE_PERMISSIONS[role] || [];
  }
}

// Middleware helper for Next.js API routes
export function requirePermission(permission: Permission) {
  return async function middleware(
    req: Request,
    context: { params: Record<string, string> }
  ) {
    // This would be implemented with actual auth
    // For now, return a placeholder
    const userRole = Role.PRO; // Would come from session
    const rbac = new RBACEngine();
    
    if (!rbac.hasPermission(userRole, permission)) {
      return new Response(JSON.stringify({ error: 'Forbidden' }), {
        status: 403,
        headers: { 'Content-Type': 'application/json' },
      });
    }
    
    return null; // Continue to handler
  };
}

// Export singleton instance
export const rbac = new RBACEngine();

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
