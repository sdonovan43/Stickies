#!/usr/bin/env python3
"""
Validation script to check the Stickies project structure
"""

import os
import sys
from pathlib import Path

def validate_project_structure():
    """Validate that all required files exist"""
    
    # Project root directory
    project_root = Path("C:/Github/Stickies")
    
    if not project_root.exists():
        print("ERROR: Project root directory does not exist")
        return False
    
    print(f"Project root: {project_root}")
    print("=" * 50)
    
    # Check main directories
    required_dirs = ['src', 'assets', 'docs']
    for dir_name in required_dirs:
        dir_path = project_root / dir_name
        if dir_path.exists():
            print(f"✓ Directory exists: {dir_name}")
        else:
            print(f"✗ Directory missing: {dir_name}")
            return False
    
    # Check main files
    required_files = [
        'package.json',
        'README.md', 
        'LICENSE',
        'src/main.js',
        'src/index.html',
        'src/renderer.js',
        'src/styles.css'
    ]
    
    print("\nChecking required files:")
    print("-" * 30)
    
    all_files_exist = True
    for file_path in required_files:
        full_path = project_root / file_path
        if full_path.exists():
            print(f"✓ File exists: {file_path}")
        else:
            print(f"✗ File missing: {file_path}")
            all_files_exist = False
    
    # Check src directory contents
    print("\nChecking src directory:")
    print("-" * 30)
    
    src_dir = project_root / 'src'
    src_files = list(src_dir.iterdir())
    
    for file in src_files:
        if file.is_file():
            print(f"✓ {file.name}")
    
    print("\n" + "=" * 50)
    
    if all_files_exist:
        print("SUCCESS: All project files are present!")
        return True
    else:
        print("FAILURE: Some required files are missing")
        return False

def validate_package_json():
    """Validate package.json content"""
    print("\nValidating package.json:")
    print("-" * 30)
    
    try:
        with open('C:/Github/Stickies/package.json', 'r') as f:
            content = f.read()
            print("✓ package.json exists and is readable")
            
            # Check for key fields
            if '"name": "stickies"' in content:
                print("✓ Name field present")
            if '"version": "1.0.0"' in content:
                print("✓ Version field present")
            if 'electron' in content:
                print("✓ Electron dependency found")
                
        return True
    except Exception as e:
        print(f"✗ Error reading package.json: {e}")
        return False

if __name__ == "__main__":
    print("Stickies Project Structure Validation")
    print("=" * 50)
    
    structure_ok = validate_project_structure()
    package_ok = validate_package_json()
    
    print("\n" + "=" * 50)
    if structure_ok and package_ok:
        print("ALL CHECKS PASSED - Project is ready!")
        sys.exit(0)
    else:
        print("SOME CHECKS FAILED")
        sys.exit(1)