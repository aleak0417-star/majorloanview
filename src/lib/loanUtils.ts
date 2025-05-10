// src/lib/loanUtils.ts

/**
 * Calculates the Equated Monthly Installment (EMI) for a loan.
 * @param principal The principal loan amount.
 * @param annualInterestRate The annual interest rate (e.g., 6.5 for 6.5%).
 * @param tenureInMonths The loan tenure in months.
 * @returns The calculated monthly EMI.
 */
export function calculateEMI(principal: number, annualInterestRate: number, tenureInMonths: number): number {
  if (principal <= 0 || annualInterestRate < 0 || tenureInMonths <= 0) {
    return 0;
  }

  const monthlyInterestRate = annualInterestRate / (12 * 100);

  if (monthlyInterestRate === 0) { // Interest-free loan
    return principal / tenureInMonths;
  }

  const emi =
    (principal * monthlyInterestRate * Math.pow(1 + monthlyInterestRate, tenureInMonths)) /
    (Math.pow(1 + monthlyInterestRate, tenureInMonths) - 1);

  return parseFloat(emi.toFixed(2));
}
