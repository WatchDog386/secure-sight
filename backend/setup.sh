#!/bin/bash

# Backend Installation and Setup Script for Linux/macOS
# Intelligent Network Security Monitoring System

echo "================================================"
echo "Backend Setup Script - Security Monitoring System"
echo "================================================"
echo ""

# Check if Java is installed
if ! command -v java &> /dev/null; then
    echo "❌ Java is not installed. Please install Java 17 or higher."
    exit 1
fi

echo "✅ Java is installed: $(java -version 2>&1 | head -n 1)"
echo ""

# Check if Maven is installed
if ! command -v mvn &> /dev/null; then
    echo "❌ Maven is not installed. Please install Maven 3.6 or higher."
    exit 1
fi

echo "✅ Maven is installed: $(mvn -version | head -n 1)"
echo ""

# Check if MySQL is accessible
if ! command -v mysql &> /dev/null; then
    echo "⚠️  MySQL client is not installed on this machine."
    echo "   Please ensure MySQL server is running on localhost:3306"
else
    echo "✅ MySQL client is available"
fi

echo ""
echo "Starting Backend Setup..."
echo "================================================"
echo ""

# Build the project
echo "📦 Building the project with Maven..."
mvn clean install

if [ $? -ne 0 ]; then
    echo "❌ Maven build failed. Please check the logs above."
    exit 1
fi

echo ""
echo "✅ Build successful!"
echo ""

# Optional: Setup database
read -p "Do you want to setup the database? (y/n): " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    read -p "Enter MySQL root password: " -s mysql_password
    echo ""
    
    # Import schema
    echo "📊 Setting up database..."
    mysql -u root -p"${mysql_password}" < src/main/resources/schema.sql
    
    if [ $? -eq 0 ]; then
        echo "✅ Database setup successful!"
    else
        echo "❌ Database setup failed. Please check your MySQL configuration."
    fi
    echo ""
fi

# Start the application
read -p "Do you want to start the application? (y/n): " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo ""
    echo "🚀 Starting the application..."
    echo "================================================"
    echo "Server will be available at: http://localhost:8080"
    echo ">>> Press Ctrl+C to stop the server"
    echo "================================================"
    echo ""
    mvn spring-boot:run
fi

echo ""
echo "Setup completed!"
