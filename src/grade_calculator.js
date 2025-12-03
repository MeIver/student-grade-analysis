/**
 * Grade Calculator Module
 * Contains functions for calculating and analyzing student grades
 */

class GradeCalculator {
    /**
     * Calculate average grade
     * @param {Array<number>} grades - Array of grades
     * @returns {number} Average grade
     */
    static calculateAverage(grades) {
        if (!Array.isArray(grades) || grades.length === 0) {
            throw new Error('Grades must be a non-empty array');
        }

        const sum = grades.reduce((total, grade) => total + grade, 0);
        return sum / grades.length;
    }

    /**
     * Calculate letter grade
     * @param {number} grade - Numeric grade
     * @returns {string} Letter grade (A, B, C, D, F)
     */
    static calculateLetterGrade(grade) {
        if (grade >= 90) return 'A';
        if (grade >= 80) return 'B';
        if (grade >= 70) return 'C';
        if (grade >= 60) return 'D';
        return 'F';
    }

    /**
     * Calculate grade statistics
     * @param {Array<number>} grades - Array of grades
     * @returns {Object} Statistics object
     */
    static calculateStatistics(grades) {
        const average = this.calculateAverage(grades);
        const max = Math.max(...grades);
        const min = Math.min(...grades);
        const letter = this.calculateLetterGrade(average);

        return {
            average,
            max,
            min,
            letterGrade: letter,
            count: grades.length
        };
    }
}

module.exports = GradeCalculator;