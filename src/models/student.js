/**
 * Student Model
 * Represents a student and their academic information
 */

class Student {
    constructor(id, name, grades = []) {
        this.id = id;
        this.name = name;
        this.grades = grades;
        this.createdAt = new Date();
    }

    /**
     * Add a grade to student's record
     * @param {number} grade - Grade to add
     */
    addGrade(grade) {
        if (typeof grade !== 'number' || grade < 0 || grade > 100) {
            throw new Error('Grade must be a number between 0 and 100');
        }
        this.grades.push(grade);
    }

    /**
     * Get student's average grade
     * @returns {number} Average grade
     */
    getAverage() {
        if (this.grades.length === 0) return 0;
        const sum = this.grades.reduce((total, grade) => total + grade, 0);
        return sum / this.grades.length;
    }

    /**
     * Get student's highest grade
     * @returns {number} Highest grade
     */
    getHighestGrade() {
        return this.grades.length > 0 ? Math.max(...this.grades) : 0;
    }

    /**
     * Get student's lowest grade
     * @returns {number} Lowest grade
     */
    getLowestGrade() {
        return this.grades.length > 0 ? Math.min(...this.grades) : 0;
    }

    /**
     * Get student's academic status
     * @returns {string} Academic status
     */
    getAcademicStatus() {
        const average = this.getAverage();
        if (average >= 90) return 'Excellent';
        if (average >= 80) return 'Good';
        if (average >= 70) return 'Average';
        if (average >= 60) return 'Below Average';
        return 'Poor';
    }
}

module.exports = Student;