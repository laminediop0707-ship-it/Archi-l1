
export enum SectionType {
  DEFINITIONS = 'DEFINITIONS',
  STUDY_GUIDE = 'STUDY_GUIDE',
  CODAGE = 'CODAGE',
  DECODAGE = 'DECODAGE',
  TRANSCODAGE = 'TRANSCODAGE',
  SPECIAL_CASES = 'SPECIAL_CASES',
  ARITHMETIQUE = 'ARITHMETIQUE'
}

export interface ConversionStep {
  dividend?: number;
  divisor?: number;
  quotient?: number;
  remainder?: number;
  value?: number;
  multiplied?: number;
  integerPart?: number;
  fractionPart?: number;
}

export interface PolynomialTerm {
  digit: string;
  base: number;
  power: number;
  result: number;
}
