/**
 * Unit tests for GradeCalculator
 */

const GradeCalculator = require('../../src/grade_calculator');

describe('GradeCalculator', () => {
    describe('calculateAverage', () => {
        test('should calculate average of grades', () => {
            const grades = [85, 90, 78, 92];
            const average = GradeCalculator.calculateAverage(grades);
            expect(average).toBe(86.25);
        });

        test('should throw error for empty array', () => {
            expect(() => {
                GradeCalculator.calculateAverage([]);
            }).toThrow('Grades must be a non-empty array');
        });

        test('should throw error for non-array input', () => {
            expect(() => {
                GradeCalculator.calculateAverage('not an array');
            }).toThrow('Grades must be a non-empty array');
        });
    });

    describe('calculateLetterGrade', () => {
        test('should return A for grade >= 90', () => {
            expect(GradeCalculator.calculateLetterGrade(95)).toBe('A');
            expect(GradeCalculator.calculateLetterGrade(90)).toBe('A');
        });

        test('should return B for grade >= 80', () => {
            expect(GradeCalculator.calculateLetterGrade(85)).toBe('B');
            expect(GradeCalculator.calculateLetterGrade(80)).toBe('B');
        });

        test('should return C for grade >= 70', () => {
            expect(GradeCalculator.calculateLetterGrade(75)).toBe('C');
            expect(GradeCalculator.calculateLetterGrade(70)).toBe('C');
        });

        test('should return D for grade >= 60', () => {
            expect(GradeCalculator.calculateLetterGrade(65)).toBe('D');
            expect(GradeCalculator.calculateLetterGrade(60)).toBe('D');
        });

        test('should return F for grade < 60', () => {
            expect(GradeCalculator.calculateLetterGrade(59)).toBe('F');
            expect(GradeCalculator.calculateLetterGrade(0)).toBe('F');
        });
    });

    describe('calculateStatistics', () => {
        test('should calculate complete statistics', () => {
            const grades = [85, 90, 78, 92];
            const stats = GradeCalculator.calculateStatistics(grades);

            expect(stats.average).toBe(86.25);
            expect(stats.max).toBe(92);
            expect(stats.min).toBe(78);
            expect(stats.letterGrade).toBe('B');
            expect(stats.count).toBe(4);
        });
    });
});