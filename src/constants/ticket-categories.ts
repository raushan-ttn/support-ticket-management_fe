export const TICKET_SUB_TYPES = {
  'IT Support': ['Network / VPN', 'Email / Outlook'],
  HR: ['Leave Balance', 'Employment Letter'],
  Payroll: ['Salary Credit'],
  Admin: ['Access Card'],
  Finance: ['Travel Reimbursement'],
  'Office Facilities': ['HVAC / AC', 'Parking'],
  PF: ['PF Information'],
} as const satisfies Record<string, readonly string[]>;

export type TicketType = keyof typeof TICKET_SUB_TYPES;

export const TICKET_TYPES = Object.keys(TICKET_SUB_TYPES) as TicketType[];

export function getSubTypesForType(type: string): readonly string[] {
  if (type in TICKET_SUB_TYPES) {
    return TICKET_SUB_TYPES[type as TicketType];
  }
  return [];
}

export function isValidTypeSubTypePair(type: string, subType: string): boolean {
  return getSubTypesForType(type).includes(subType);
}
