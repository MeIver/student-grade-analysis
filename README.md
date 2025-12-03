# Student Grade Analysis System

This repository contains a system for analyzing student grades and academic performance.

## Features
- Grade calculation and analysis
- Student performance tracking
- Statistical analysis utilities

## Installation
npm install

## Usage
const calculator = require('./src/grade_calculator');
const result = calculator.calculateAverage([85, 90, 78, 92]);

## Testing
npm test

**package.json 内容：**
```json
{
  "name": "student-grade-analysis",
  "version": "1.0.0",
  "description": "A system for analyzing student grades",
  "main": "src/grade_calculator.js",
  "scripts": {
    "test": "jest",
    "start": "node src/grade_calculator.js"
  },
  "dependencies": {
    "express": "^4.18.2",
    "lodash": "^4.17.21"
  },
  "devDependencies": {
    "jest": "^29.7.0",
    "eslint": "^8.56.0"
  }
}