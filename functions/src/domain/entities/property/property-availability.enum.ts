export enum PropertyAvailabilityStatus {
  AVAILABLE = 'available',
  BOOKED = 'booked',
  BLOCKED = 'blocked',
  MAINTENANCE = 'maintenance',
}

export enum PropertyAvailabilityReason {
  BOOKING = 'booking',
  MAINTENANCE = 'maintenance',
  CLEANING = 'cleaning',
  OWNER_USE = 'owner_use',
  BLOCKED_BY_ADMIN = 'blocked_by_admin',
}
