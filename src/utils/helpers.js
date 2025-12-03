/**
 * Utility functions for grade analysis
 */

/**
 * Validate if a value is a valid grade
 * @param {*} value - Value to validate
 * @returns {boolean} True if valid grade
 */
function isValidGrade(value) {
    return typeof value === 'number' &&
        !isNaN(value) &&
        value >= 0 &&
        value <= 100;
}

/**
 * Format grade as percentage
 * @param {number} grade - Grade to format
 * @returns {string} Formatted grade
 */
function formatGrade(grade) {
    return `${grade.toFixed(2)}%`;
}

/**
 * Generate a random grade between min and max
 * @param {number} min - Minimum grade (default: 60)
 * @param {number} max - Maximum grade (default: 100)
 * @returns {number} Random grade
 */
function generateRandomGrade(min = 60, max = 100) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Calculate grade distribution
 * @param {Array<number>} grades - Array of grades
 * @returns {Object} Grade distribution
 */
function calculateGradeDistribution(grades) {
    const distribution = {
        A: 0,
        B: 0,
        C: 0,
        D: 0,
        F: 0
    };

    grades.forEach(grade => {
        if (grade >= 90) distribution.A++;
        else if (grade >= 80) distribution.B++;
        else if (grade >= 70) distribution.C++;
        else if (grade >= 60) distribution.D++;
        else distribution.F++;
    });

    return distribution;
}

module.exports = {
    isValidGrade,
    formatGrade,
    generateRandomGrade,
    calculateGradeDistribution
};