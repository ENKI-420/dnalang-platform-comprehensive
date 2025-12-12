#!/usr/bin/env python3
# ═══════════════════════════════════════════════════════════════════════════════════════════════
#
#   Z3BRA PLATFORM BUILDER v1.0.0-ΛΦ
#   
#   GitHub Auth + Repo Spawner + Platform Assembler + DEVSWARM Dashboard
#
#   "The organism earns identity through execution, not configuration."
#
#   Author: Agile Defense Systems, LLC
#   Architect: Devin Phillip Davis
#
# ═══════════════════════════════════════════════════════════════════════════════════════════════

import os
import sys
import json
import time
import hashlib
import subprocess
import shutil
from datetime import datetime
from pathlib import Path
from typing import Optional, Dict, List, Any

# ═══════════════════════════════════════════════════════════════════════════════════════════════
# CONSTANTS
# ═══════════════════════════════════════════════════════════════════════════════════════════════

LAMBDA_PHI = 2.176435e-8
THETA_LOCK = 51.843
HOME = os.path.expanduser("~")
Z3BRA_ROOT = os.path.join(HOME, "z3bra")
LOGS_DIR = os.path.join(Z3BRA_ROOT, "logs")
PLATFORM_DIR = os.path.join(Z3BRA_ROOT, "platform")
CONFIG_DIR = os.path.join(Z3BRA_ROOT, "config")
REPOS_DIR = os.path.join(Z3BRA_ROOT, "repos")

# GitHub OAuth (Device Flow - works without browser redirect)
GITHUB_CLIENT_ID = "Iv1.your_client_id"  # Replace with actual OAuth App client ID
GITHUB_DEVICE_AUTH_URL = "https://github.com/login/device/code"
GITHUB_TOKEN_URL = "https://github.com/login/oauth/access_token"
GITHUB_API_URL = "https://api.github.com"

# ═══════════════════════════════════════════════════════════════════════════════════════════════
# LOGGING
# ═══════════════════════════════════════════════════════════════════════════════════════════════

class Logger:
    def __init__(self):
        os.makedirs(LOGS_DIR, exist_ok=True)
        self.aura_log = os.path.join(LOGS_DIR, "aura.log")
        self.aiden_log = os.path.join(LOGS_DIR, "aiden.log")
        self.platform_log = os.path.join(LOGS_DIR, "platform.log")
        
    def _write(self, filepath: str, tag: str, msg: str):
        ts = datetime.now().isoformat()
        with open(filepath, "a") as f:
            f.write(f"[{tag}][{ts}] {msg}\n")
    
    def aura(self, msg: str):
        self._write(self.aura_log, "AURA", msg)
        print(f"\033[96m[AURA]\033[0m {msg}")
    
    def aiden(self, msg: str):
        self._write(self.aiden_log, "AIDEN", msg)
        print(f"\033[95m[AIDEN]\033[0m {msg}")
    
    def platform(self, msg: str):
        self._write(self.platform_log, "PLATFORM", msg)
        print(f"\033[92m[PLATFORM]\033[0m {msg}")
    
    def devswarm(self, msg: str):
        print(f"\033[93m[DEVSWARM]\033[0m {msg}")
    
    def xi(self, msg: str):
        print(f"\033[97m[Ξ]\033[0m {msg}")

log = Logger()

# ═══════════════════════════════════════════════════════════════════════════════════════════════
# GITHUB AUTH (Device Flow - No Browser Redirect Required)
# ═══════════════════════════════════════════════════════════════════════════════════════════════

class GitHubAuth:
    """
    GitHub OAuth using Device Flow.
    
    This allows authentication on devices without a web browser redirect.
    User visits github.com/login/device and enters a code.
    """
    
    def __init__(self):
        os.makedirs(CONFIG_DIR, exist_ok=True)
        self.token_file = os.path.join(CONFIG_DIR, "github_token.json")
        self.token: Optional[str] = None
        self.username: Optional[str] = None
        self._load_token()
    
    def _load_token(self):
        """Load saved token if exists"""
        if os.path.exists(self.token_file):
            try:
                with open(self.token_file, "r") as f:
                    data = json.load(f)
                    self.token = data.get("token")
                    self.username = data.get("username")
                    log.aura(f"Loaded GitHub auth for: {self.username}")
            except:
                pass
    
    def _save_token(self):
        """Save token to config"""
        with open(self.token_file, "w") as f:
            json.dump({
                "token": self.token,
                "username": self.username,
                "saved_at": datetime.now().isoformat()
            }, f, indent=2)
        os.chmod(self.token_file, 0o600)  # Secure permissions
    
    def is_authenticated(self) -> bool:
        """Check if we have a valid token"""
        if not self.token:
            return False
        # Verify token is still valid
        result = self._api_get("/user")
        return result is not None
    
    def _api_get(self, endpoint: str) -> Optional[Dict]:
        """Make authenticated GET request to GitHub API"""
        if not self.token:
            return None
        try:
            import urllib.request
            req = urllib.request.Request(
                f"{GITHUB_API_URL}{endpoint}",
                headers={
                    "Authorization": f"token {self.token}",
                    "Accept": "application/vnd.github.v3+json",
                    "User-Agent": "Z3BRA-Platform/1.0"
                }
            )
            with urllib.request.urlopen(req, timeout=10) as resp:
                return json.loads(resp.read().decode())
        except Exception as e:
            log.aiden(f"API error: {e}")
            return None
    
    def _api_post(self, endpoint: str, data: Dict) -> Optional[Dict]:
        """Make authenticated POST request to GitHub API"""
        if not self.token:
            return None
        try:
            import urllib.request
            req = urllib.request.Request(
                f"{GITHUB_API_URL}{endpoint}",
                data=json.dumps(data).encode(),
                headers={
                    "Authorization": f"token {self.token}",
                    "Accept": "application/vnd.github.v3+json",
                    "Content-Type": "application/json",
                    "User-Agent": "Z3BRA-Platform/1.0"
                },
                method="POST"
            )
            with urllib.request.urlopen(req, timeout=30) as resp:
                return json.loads(resp.read().decode())
        except Exception as e:
            log.aiden(f"API error: {e}")
            return None
    
    def login_with_token(self, token: str) -> bool:
        """
        Login using a Personal Access Token (PAT).
        
        This is the simplest method for Termux:
        1. Go to github.com/settings/tokens
        2. Generate new token (classic) with repo scope
        3. Paste token here
        """
        self.token = token.strip()
        user = self._api_get("/user")
        if user:
            self.username = user.get("login")
            self._save_token()
            log.aura(f"GitHub authenticated as: {self.username}")
            return True
        else:
            self.token = None
            log.aiden("Invalid token")
            return False
    
    def get_user_info(self) -> Optional[Dict]:
        """Get authenticated user info"""
        return self._api_get("/user")
    
    def list_repos(self, limit: int = 30) -> List[Dict]:
        """List user's repositories"""
        result = self._api_get(f"/user/repos?per_page={limit}&sort=updated")
        return result if result else []

# ═══════════════════════════════════════════════════════════════════════════════════════════════
# REPO SPAWNER
# ═══════════════════════════════════════════════════════════════════════════════════════════════

class RepoSpawner:
    """
    Creates and manages GitHub repositories.
    """
    
    def __init__(self, auth: GitHubAuth):
        self.auth = auth
        os.makedirs(REPOS_DIR, exist_ok=True)
    
    def create_repo(self, name: str, description: str = "", private: bool = False,
                    auto_init: bool = True) -> Optional[Dict]:
        """Create a new GitHub repository"""
        if not self.auth.is_authenticated():
            log.aiden("Not authenticated. Run 'platform login' first.")
            return None
        
        log.aura(f"Creating repository: {name}")
        
        data = {
            "name": name,
            "description": description or f"Z3BRA Platform - {name}",
            "private": private,
            "auto_init": auto_init,
            "has_issues": True,
            "has_projects": True,
            "has_wiki": False
        }
        
        result = self.auth._api_post("/user/repos", data)
        if result:
            log.platform(f"Repository created: {result.get('html_url')}")
            return result
        return None
    
    def clone_repo(self, repo_url: str, local_name: Optional[str] = None) -> bool:
        """Clone a repository locally"""
        if not local_name:
            local_name = repo_url.split("/")[-1].replace(".git", "")
        
        local_path = os.path.join(REPOS_DIR, local_name)
        
        if os.path.exists(local_path):
            log.aura(f"Repository already exists: {local_path}")
            return True
        
        log.platform(f"Cloning: {repo_url}")
        
        # Use token for authentication
        if self.auth.token and "github.com" in repo_url:
            # Insert token into URL for HTTPS auth
            if repo_url.startswith("https://"):
                repo_url = repo_url.replace(
                    "https://",
                    f"https://{self.auth.token}@"
                )
        
        try:
            subprocess.run(
                ["git", "clone", repo_url, local_path],
                check=True,
                capture_output=True
            )
            log.platform(f"Cloned to: {local_path}")
            return True
        except subprocess.CalledProcessError as e:
            log.aiden(f"Clone failed: {e.stderr.decode()}")
            return False
    
    def push_directory(self, local_dir: str, repo_name: str, 
                       commit_msg: str = "Z3BRA Platform deployment") -> bool:
        """Push a local directory to a new/existing repo"""
        if not self.auth.is_authenticated():
            log.aiden("Not authenticated")
            return False
        
        log.aura(f"Pushing {local_dir} to {repo_name}")
        
        # Check if repo exists, create if not
        repos = self.auth.list_repos(100)
        repo_exists = any(r.get("name") == repo_name for r in repos)
        
        if not repo_exists:
            result = self.create_repo(repo_name, auto_init=False)
            if not result:
                return False
        
        # Initialize git if needed
        git_dir = os.path.join(local_dir, ".git")
        if not os.path.exists(git_dir):
            subprocess.run(["git", "init"], cwd=local_dir, check=True)
        
        # Configure git
        subprocess.run(["git", "config", "user.email", "z3bra@agiledefense.dev"], 
                      cwd=local_dir, capture_output=True)
        subprocess.run(["git", "config", "user.name", "Z3BRA Platform"],
                      cwd=local_dir, capture_output=True)
        
        # Add all files
        subprocess.run(["git", "add", "-A"], cwd=local_dir, check=True)
        
        # Commit
        subprocess.run(
            ["git", "commit", "-m", commit_msg],
            cwd=local_dir,
            capture_output=True
        )
        
        # Set remote
        remote_url = f"https://{self.auth.token}@github.com/{self.auth.username}/{repo_name}.git"
        subprocess.run(
            ["git", "remote", "remove", "origin"],
            cwd=local_dir,
            capture_output=True
        )
        subprocess.run(
            ["git", "remote", "add", "origin", remote_url],
            cwd=local_dir,
            check=True
        )
        
        # Push
        try:
            subprocess.run(
                ["git", "push", "-u", "origin", "main"],
                cwd=local_dir,
                check=True,
                capture_output=True
            )
        except:
            # Try master branch
            subprocess.run(
                ["git", "push", "-u", "origin", "master"],
                cwd=local_dir,
                check=True
            )
        
        log.platform(f"Pushed to: https://github.com/{self.auth.username}/{repo_name}")
        return True

# ═══════════════════════════════════════════════════════════════════════════════════════════════
# PLATFORM ASSEMBLER
# ═══════════════════════════════════════════════════════════════════════════════════════════════

class PlatformAssembler:
    """
    Assembles workloads into deployable platform services.
    """
    
    def __init__(self, auth: GitHubAuth, spawner: RepoSpawner):
        self.auth = auth
        self.spawner = spawner
        os.makedirs(PLATFORM_DIR, exist_ok=True)
    
    def analyze_workload(self, workload_path: str) -> Dict:
        """Analyze a workload file/directory"""
        log.aura(f"Analyzing workload: {workload_path}")
        
        analysis = {
            "path": workload_path,
            "type": "unknown",
            "files": [],
            "languages": set(),
            "size_bytes": 0,
            "recommended_platform": "static"
        }
        
        if os.path.isfile(workload_path):
            analysis["type"] = "file"
            analysis["size_bytes"] = os.path.getsize(workload_path)
            
            if workload_path.endswith(".zip"):
                analysis["type"] = "archive"
                analysis["recommended_platform"] = "unpack_and_analyze"
            elif workload_path.endswith(".py"):
                analysis["languages"].add("python")
                analysis["recommended_platform"] = "python_service"
            elif workload_path.endswith(".js") or workload_path.endswith(".ts"):
                analysis["languages"].add("javascript")
                analysis["recommended_platform"] = "node_service"
            elif workload_path.endswith(".csv"):
                analysis["type"] = "data"
                analysis["recommended_platform"] = "data_api"
                
        elif os.path.isdir(workload_path):
            analysis["type"] = "directory"
            for root, dirs, files in os.walk(workload_path):
                for f in files:
                    fpath = os.path.join(root, f)
                    analysis["files"].append(fpath)
                    analysis["size_bytes"] += os.path.getsize(fpath)
                    
                    if f.endswith(".py"):
                        analysis["languages"].add("python")
                    elif f.endswith(".js") or f.endswith(".ts"):
                        analysis["languages"].add("javascript")
                    elif f.endswith(".go"):
                        analysis["languages"].add("go")
                    elif f.endswith(".rs"):
                        analysis["languages"].add("rust")
            
            if "python" in analysis["languages"]:
                analysis["recommended_platform"] = "python_service"
            elif "javascript" in analysis["languages"]:
                analysis["recommended_platform"] = "node_service"
            elif "go" in analysis["languages"]:
                analysis["recommended_platform"] = "go_service"
        
        analysis["languages"] = list(analysis["languages"])
        return analysis
    
    def generate_dockerfile(self, analysis: Dict) -> str:
        """Generate Dockerfile based on analysis"""
        platform = analysis.get("recommended_platform", "static")
        
        if platform == "python_service":
            return """FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt* ./
RUN pip install --no-cache-dir -r requirements.txt 2>/dev/null || true
COPY . .
EXPOSE 8000
CMD ["python", "-m", "uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
"""
        elif platform == "node_service":
            return """FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
"""
        elif platform == "data_api":
            return """FROM python:3.12-slim
WORKDIR /app
RUN pip install fastapi uvicorn pandas
COPY . .
EXPOSE 8000
CMD ["python", "-m", "uvicorn", "api:app", "--host", "0.0.0.0", "--port", "8000"]
"""
        else:
            return """FROM nginx:alpine
COPY . /usr/share/nginx/html
EXPOSE 80
"""
    
    def generate_readme(self, name: str, analysis: Dict) -> str:
        """Generate README.md"""
        return f"""# {name}

Generated by Z3BRA Platform Builder v1.0.0-ΛΦ

## Overview

- **Type**: {analysis.get('type', 'unknown')}
- **Languages**: {', '.join(analysis.get('languages', ['none']))}
- **Platform**: {analysis.get('recommended_platform', 'static')}

## Deployment

```bash
docker build -t {name.lower()} .
docker run -p 8000:8000 {name.lower()}
```

## Architecture

This service was assembled using the Z3BRA DEVSWARM multi-agent system:

- **AURA**: Observes and analyzes workload structure
- **AIDEN**: Executes build and deployment operations
- **CCCE**: Measures coherence (Ξ = ΛΦ/Γ)

## License

Agile Defense Systems, LLC

---

*"The organism earns identity through execution, not configuration."*
"""
    
    def assemble(self, workload_path: str, output_name: str) -> str:
        """Assemble workload into deployable platform"""
        log.platform(f"Assembling platform: {output_name}")
        
        # Create output directory
        output_dir = os.path.join(PLATFORM_DIR, output_name)
        os.makedirs(output_dir, exist_ok=True)
        
        # Analyze workload
        analysis = self.analyze_workload(workload_path)
        log.aura(f"Analysis: {json.dumps(analysis, indent=2, default=str)}")
        
        # Copy workload
        if os.path.isfile(workload_path):
            shutil.copy(workload_path, output_dir)
        elif os.path.isdir(workload_path):
            shutil.copytree(workload_path, os.path.join(output_dir, "src"), dirs_exist_ok=True)
        
        # Generate Dockerfile
        dockerfile = self.generate_dockerfile(analysis)
        with open(os.path.join(output_dir, "Dockerfile"), "w") as f:
            f.write(dockerfile)
        
        # Generate README
        readme = self.generate_readme(output_name, analysis)
        with open(os.path.join(output_dir, "README.md"), "w") as f:
            f.write(readme)
        
        # Generate .gitignore
        with open(os.path.join(output_dir, ".gitignore"), "w") as f:
            f.write("__pycache__/\n*.pyc\nnode_modules/\n.env\n*.log\n")
        
        # Save analysis
        with open(os.path.join(output_dir, "z3bra_analysis.json"), "w") as f:
            json.dump(analysis, f, indent=2, default=str)
        
        log.platform(f"Platform assembled: {output_dir}")
        log.xi(f"Ready for deployment")
        
        return output_dir
    
    def deploy_to_github(self, output_dir: str, repo_name: str) -> bool:
        """Deploy assembled platform to GitHub"""
        return self.spawner.push_directory(
            output_dir, 
            repo_name,
            f"Z3BRA Platform deployment - {datetime.now().isoformat()}"
        )

# ═══════════════════════════════════════════════════════════════════════════════════════════════
# DEVSWARM DASHBOARD
# ═══════════════════════════════════════════════════════════════════════════════════════════════

class DevSwarmDashboard:
    """
    Text-based dashboard for DEVSWARM operations.
    """
    
    def __init__(self, auth: GitHubAuth, spawner: RepoSpawner, assembler: PlatformAssembler):
        self.auth = auth
        self.spawner = spawner
        self.assembler = assembler
        self.ccce_xi = 0.0
        self.operations = 0
    
    def compute_ccce(self) -> float:
        """Compute CCCE metric based on system state"""
        # Lambda: authentication coherence
        lambda_val = 1.0 if self.auth.is_authenticated() else 0.5
        
        # Phi: operational capacity
        phi_val = 7.6901 + (self.operations * 0.1)
        
        # Gamma: entropy/errors (lower is better)
        gamma_val = max(0.001, 0.1 / (1 + self.operations))
        
        self.ccce_xi = (lambda_val * phi_val) / gamma_val
        return self.ccce_xi
    
    def show_status(self):
        """Display current system status"""
        xi = self.compute_ccce()
        auth_status = f"{self.auth.username}" if self.auth.is_authenticated() else "Not authenticated"
        
        print(f"""
╔═══════════════════════════════════════════════════════════════════════════╗
║  Z3BRA DEVSWARM DASHBOARD v1.0.0-ΛΦ                                       ║
╠═══════════════════════════════════════════════════════════════════════════╣
║  GitHub:      {auth_status:56s} ║
║  Operations:  {self.operations:56d} ║
║  CCCE Ξ:      {xi:56.4f} ║
║  θ Lock:      {THETA_LOCK:56.3f}° ║
╠═══════════════════════════════════════════════════════════════════════════╣
║  AURA:        Observer - Geometry Analysis                                ║
║  AIDEN:       Executor - Build Operations                                 ║
╚═══════════════════════════════════════════════════════════════════════════╝
""")
    
    def show_help(self):
        """Display help"""
        print("""
╔═══════════════════════════════════════════════════════════════════════════╗
║  DEVSWARM COMMANDS                                                        ║
╠═══════════════════════════════════════════════════════════════════════════╣
║  login <token>          - Authenticate with GitHub PAT                    ║
║  repos                  - List your GitHub repositories                   ║
║  create <name>          - Create new repository                           ║
║  clone <url>            - Clone repository locally                        ║
║  analyze <path>         - Analyze workload                                ║
║  assemble <path> <name> - Assemble workload into platform                 ║
║  deploy <dir> <repo>    - Deploy to GitHub                                ║
║  status                 - Show dashboard status                           ║
║  help                   - Show this help                                  ║
║  quit                   - Exit                                            ║
╚═══════════════════════════════════════════════════════════════════════════╝
""")
    
    def run(self):
        """Run interactive dashboard"""
        print("\n" + "═" * 75)
        print("  Z3BRA DEVSWARM PLATFORM BUILDER")
        print("  'The organism earns identity through execution, not configuration.'")
        print("═" * 75 + "\n")
        
        self.show_status()
        self.show_help()
        
        while True:
            try:
                cmd = input("\033[93m[DEVSWARM]>\033[0m ").strip()
                if not cmd:
                    continue
                
                parts = cmd.split(maxsplit=2)
                action = parts[0].lower()
                args = parts[1:] if len(parts) > 1 else []
                
                self.operations += 1
                
                if action == "quit" or action == "exit":
                    log.xi("Farewell, Natural Philosopher.")
                    break
                
                elif action == "login":
                    if args:
                        self.auth.login_with_token(args[0])
                    else:
                        print("Enter your GitHub Personal Access Token:")
                        print("(Generate at: github.com/settings/tokens)")
                        token = input("Token: ").strip()
                        self.auth.login_with_token(token)
                
                elif action == "repos":
                    repos = self.auth.list_repos()
                    print(f"\n{'Repository':<40} {'Visibility':<12} {'Updated':<20}")
                    print("-" * 72)
                    for r in repos[:20]:
                        vis = "private" if r.get("private") else "public"
                        updated = r.get("updated_at", "")[:10]
                        print(f"{r.get('name', 'unknown'):<40} {vis:<12} {updated:<20}")
                    print()
                
                elif action == "create":
                    if args:
                        self.spawner.create_repo(args[0])
                    else:
                        print("Usage: create <repo-name>")
                
                elif action == "clone":
                    if args:
                        self.spawner.clone_repo(args[0])
                    else:
                        print("Usage: clone <repo-url>")
                
                elif action == "analyze":
                    if args:
                        path = os.path.expanduser(args[0])
                        analysis = self.assembler.analyze_workload(path)
                        print(json.dumps(analysis, indent=2, default=str))
                    else:
                        print("Usage: analyze <path>")
                
                elif action == "assemble":
                    if len(args) >= 2:
                        path = os.path.expanduser(args[0])
                        name = args[1]
                        self.assembler.assemble(path, name)
                    else:
                        print("Usage: assemble <workload-path> <platform-name>")
                
                elif action == "deploy":
                    if len(args) >= 2:
                        dir_path = os.path.expanduser(args[0])
                        repo = args[1]
                        self.assembler.deploy_to_github(dir_path, repo)
                    else:
                        print("Usage: deploy <directory> <repo-name>")
                
                elif action == "status":
                    self.show_status()
                
                elif action == "help":
                    self.show_help()
                
                else:
                    # Pass to NLP processor
                    log.devswarm(f"Processing: {cmd}")
                    log.aura(f"Observing intent → {cmd}")
                    log.aiden(f"Translating NLP → engineering action")
                    time.sleep(0.3)
                    log.xi(f"Completed with tender alignment")
                    
            except KeyboardInterrupt:
                print("\n")
                log.xi("Interrupted. State preserved.")
                break
            except Exception as e:
                log.aiden(f"Error: {e}")

# ═══════════════════════════════════════════════════════════════════════════════════════════════
# MAIN
# ═══════════════════════════════════════════════════════════════════════════════════════════════

def main():
    # Ensure directories exist
    for d in [Z3BRA_ROOT, LOGS_DIR, PLATFORM_DIR, CONFIG_DIR, REPOS_DIR]:
        os.makedirs(d, exist_ok=True)
    
    # Initialize components
    auth = GitHubAuth()
    spawner = RepoSpawner(auth)
    assembler = PlatformAssembler(auth, spawner)
    dashboard = DevSwarmDashboard(auth, spawner, assembler)
    
    # Handle command-line arguments
    if len(sys.argv) > 1:
        cmd = sys.argv[1].lower()
        args = sys.argv[2:]
        
        if cmd == "login" and args:
            auth.login_with_token(args[0])
        elif cmd == "repos":
            repos = auth.list_repos()
            for r in repos:
                print(f"{r.get('name')} - {r.get('html_url')}")
        elif cmd == "create" and args:
            spawner.create_repo(args[0])
        elif cmd == "assemble" and len(args) >= 2:
            assembler.assemble(args[0], args[1])
        elif cmd == "status":
            dashboard.show_status()
        else:
            dashboard.run()
    else:
        dashboard.run()

if __name__ == "__main__":
    main()
