
import { ConversionStep, PolynomialTerm } from '../types';

export const ALPHABET = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';

export const decimalToBaseSteps = (decimal: number, base: number): ConversionStep[] => {
  let steps: ConversionStep[] = [];
  let current = Math.floor(decimal);
  
  if (current === 0) {
    steps.push({ dividend: 0, divisor: base, quotient: 0, remainder: 0 });
    return steps;
  }

  while (current > 0) {
    const quotient = Math.floor(current / base);
    const remainder = current % base;
    steps.push({
      dividend: current,
      divisor: base,
      quotient,
      remainder
    });
    current = quotient;
  }
  return steps;
};

export const decimalFractionToBaseSteps = (fraction: number, base: number, limit: number = 10): ConversionStep[] => {
  let steps: ConversionStep[] = [];
  let current = fraction;
  let count = 0;
  const seen = new Map<number, number>();

  while (current > 0 && count < limit) {
    if (seen.has(current)) break; // Cycle detected
    seen.set(current, count);

    const multiplied = current * base;
    const integerPart = Math.floor(multiplied);
    const nextFraction = multiplied - integerPart;

    steps.push({
      value: current,
      divisor: base,
      multiplied,
      integerPart,
      fractionPart: parseFloat(nextFraction.toFixed(10))
    });

    current = parseFloat(nextFraction.toFixed(10));
    count++;
  }
  return steps;
};

export const baseToDecimalPolynomial = (numberStr: string, base: number): { 
  integerTerms: PolynomialTerm[], 
  fractionTerms: PolynomialTerm[],
  total: number 
} => {
  const [intPart, fracPart = ''] = numberStr.toUpperCase().split('.');
  
  const integerTerms: PolynomialTerm[] = intPart.split('').reverse().map((char, i) => {
    const val = ALPHABET.indexOf(char);
    return {
      digit: char,
      base,
      power: i,
      result: val * Math.pow(base, i)
    };
  });

  const fractionTerms: PolynomialTerm[] = fracPart.split('').map((char, i) => {
    const val = ALPHABET.indexOf(char);
    return {
      digit: char,
      base,
      power: -(i + 1),
      result: val * Math.pow(base, -(i + 1))
    };
  });

  const total = [...integerTerms, ...fractionTerms].reduce((acc, term) => acc + term.result, 0);

  return { integerTerms: integerTerms.reverse(), fractionTerms, total };
};

export const formatBase = (val: number): string => {
  return val >= 0 && val < ALPHABET.length ? ALPHABET[val] : '?';
};
