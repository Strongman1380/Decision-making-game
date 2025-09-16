#!/bin/bash

# Decision Game Deployment Script
# This script helps deploy the game to various platforms

set -e

echo "🎮 Decision Game Deployment Script"
echo "=================================="

# Function to display usage
usage() {
    echo "Usage: $0 [OPTION]"
    echo "Options:"
    echo "  local     - Start local development server"
    echo "  test      - Run test suite"
    echo "  build     - Prepare files for deployment"
    echo "  validate  - Validate all game files"
    echo "  package   - Create deployment package"
    echo "  help      - Show this help message"
    exit 1
}

# Function to start local server
start_local() {
    echo "🚀 Starting local development server..."
    
    # Check if Python is available
    if command -v python3 &> /dev/null; then
        echo "Using Python 3 to serve files on http://localhost:8000"
        python3 -m http.server 8000
    elif command -v python &> /dev/null; then
        echo "Using Python 2 to serve files on http://localhost:8000"
        python -m SimpleHTTPServer 8000
    else
        echo "❌ Python not found. Please install Python or use another web server."
        echo "Alternative: Open index.html directly in your browser"
        exit 1
    fi
}

# Function to run tests
run_tests() {
    echo "🧪 Running test suite..."
    
    if command -v python3 &> /dev/null; then
        echo "Starting test server on http://localhost:8001"
        python3 -m http.server 8001 &
        SERVER_PID=$!
        
        echo "Open http://localhost:8001/test.html in your browser to run tests"
        echo "Press Ctrl+C to stop the test server"
        
        # Wait for user to stop
        trap "kill $SERVER_PID 2>/dev/null; exit" INT
        wait $SERVER_PID
    else
        echo "❌ Python not found. Open test.html directly in your browser."
        exit 1
    fi
}

# Function to validate files
validate_files() {
    echo "✅ Validating game files..."
    
    # Check required files exist
    required_files=("index.html" "styles.css" "game.js" "scenarios.js" "config.js")
    
    for file in "${required_files[@]}"; do
        if [[ -f "$file" ]]; then
            echo "✓ $file exists"
        else
            echo "❌ $file is missing"
            exit 1
        fi
    done
    
    # Check HTML syntax (basic)
    if command -v tidy &> /dev/null; then
        echo "Checking HTML syntax..."
        tidy -q -e index.html && echo "✓ HTML syntax is valid" || echo "⚠️  HTML syntax warnings"
    fi
    
    # Check JavaScript syntax (basic)
    if command -v node &> /dev/null; then
        echo "Checking JavaScript syntax..."
        node -c game.js && echo "✓ game.js syntax is valid"
        node -c scenarios.js && echo "✓ scenarios.js syntax is valid"
        node -c config.js && echo "✓ config.js syntax is valid"
    fi
    
    echo "✅ File validation complete"
}

# Function to build/prepare files
build_files() {
    echo "🔨 Preparing files for deployment..."
    
    # Create build directory
    mkdir -p build
    
    # Copy essential files
    cp index.html build/
    cp styles.css build/
    cp game.js build/
    cp scenarios.js build/
    cp config.js build/
    cp README.md build/
    
    # Minify CSS if possible
    if command -v cleancss &> /dev/null; then
        echo "Minifying CSS..."
        cleancss -o build/styles.min.css styles.css
        # Update HTML to use minified CSS
        sed 's/styles.css/styles.min.css/g' build/index.html > build/index.tmp.html
        mv build/index.tmp.html build/index.html
    fi
    
    # Create deployment info
    cat > build/deployment-info.txt << EOF
Decision Game Deployment
========================
Build Date: $(date)
Git Commit: $(git rev-parse HEAD 2>/dev/null || echo "Not a git repository")
Files: $(ls -la build/ | wc -l) files
Total Size: $(du -sh build/ | cut -f1)
EOF
    
    echo "✅ Build complete! Files are in the 'build' directory"
}

# Function to create deployment package
create_package() {
    echo "📦 Creating deployment package..."
    
    # Build first
    build_files
    
    # Create zip package
    PACKAGE_NAME="decision-game-$(date +%Y%m%d-%H%M%S).zip"
    
    cd build
    zip -r "../$PACKAGE_NAME" .
    cd ..
    
    echo "✅ Package created: $PACKAGE_NAME"
    echo "📊 Package size: $(du -sh "$PACKAGE_NAME" | cut -f1)"
}

# Function to show project info
show_info() {
    echo "📋 Project Information"
    echo "====================="
    echo "Name: Real World Decisions Game"
    echo "Version: 1.0.0"
    echo "Files: $(find . -name "*.html" -o -name "*.css" -o -name "*.js" | wc -l) source files"
    echo "Scenarios: $(grep -c '"level":' scenarios.js) total scenarios"
    echo "Categories: $(grep -c '"category":' scenarios.js | head -1) categories"
    echo "Size: $(du -sh . | cut -f1)"
    
    if [[ -f "package.json" ]]; then
        echo "Package.json: ✓"
    fi
    
    if [[ -d ".git" ]]; then
        echo "Git repository: ✓"
        echo "Last commit: $(git log -1 --format="%h %s" 2>/dev/null || echo "No commits")"
    fi
}

# Main script logic
case "${1:-help}" in
    "local")
        start_local
        ;;
    "test")
        run_tests
        ;;
    "build")
        build_files
        ;;
    "validate")
        validate_files
        ;;
    "package")
        create_package
        ;;
    "info")
        show_info
        ;;
    "help"|*)
        usage
        ;;
esac