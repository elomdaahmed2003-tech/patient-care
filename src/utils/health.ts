import { Patient, Medication } from '../types';

/**
 * Calculates the medication adherence score for a patient over a specified number of days.
 * @param patient The patient object
 * @param days Number of days to look back (default 0 for today only)
 * @returns Percentage of doses taken (0-100)
 */
export const calculateAdherence = (patient: Patient, days: number = 0): number => {
    let scheduledCount = 0;
    let takenCount = 0;

    const now = new Date();
    const startOfAnalysis = new Date();

    if (days > 0) {
        startOfAnalysis.setDate(now.getDate() - days);
    } else {
        startOfAnalysis.setHours(0, 0, 0, 0);
    }

    patient.medications.forEach(med => {
        const medStart = new Date(med.startDate);
        // Ensure we only start counting from when the medication was actually prescribed
        const cursor = new Date(medStart > startOfAnalysis ? medStart : startOfAnalysis);
        cursor.setHours(0, 0, 0, 0);

        while (cursor <= now) {
            const dateStr = cursor.toISOString().split('T')[0];
            med.times.forEach(time => {
                const [h, m] = time.split(':').map(Number);
                const scheduleTime = new Date(cursor);
                scheduleTime.setHours(h, m, 0, 0);

                // Only count doses that should have been taken by now
                if (scheduleTime <= now) {
                    scheduledCount++;
                    const wasTaken = med.takenLog?.some(l =>
                        l.scheduledTime === time &&
                        l.takenAt.startsWith(dateStr) &&
                        l.taken
                    );
                    if (wasTaken) takenCount++;
                }
            });
            cursor.setDate(cursor.getDate() + 1);
        }
    });

    return scheduledCount === 0 ? 0 : Math.round((takenCount / scheduledCount) * 100);
};
