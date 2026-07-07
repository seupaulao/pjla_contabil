const DATE_INPUT_REGEX = /^(\d{2})\/(\d{2})\/(\d{4})$/;

export const maskDateInput = (value: string) => {
  const digits = value.replace(/\D/g, '').slice(0, 8);
  const parts = [];

  if (digits.length > 0) {
    parts.push(digits.slice(0, 2));
  }
  if (digits.length > 2) {
    parts.push(digits.slice(2, 4));
  }
  if (digits.length > 4) {
    parts.push(digits.slice(4));
  }

  return parts.join('/');
};

export const isValidDateInput = (value: string) => {
  const match = DATE_INPUT_REGEX.exec(value);
  if (!match) return false;

  const day = Number(match[1]);
  const month = Number(match[2]);
  const year = Number(match[3]);
  const date = new Date(Date.UTC(year, month - 1, day));

  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
};

export const formatDateForInput = (value?: string | null) => {
  if (!value) return '';
  if (DATE_INPUT_REGEX.test(value)) return value;

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';

  const day = String(date.getUTCDate()).padStart(2, '0');
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const year = String(date.getUTCFullYear());

  return `${day}/${month}/${year}`;
};

export const formatDateForServer = (value?: string | null) => {
  if (!value) return null;
  if (value.includes('T') && value.endsWith('Z')) return value;

  const match = DATE_INPUT_REGEX.exec(value.trim());
  if (!match) return value;

  const day = Number(match[1]);
  const month = Number(match[2]);
  const year = Number(match[3]);
  const date = new Date(Date.UTC(year, month - 1, day));

  if (Number.isNaN(date.getTime())) return value;
  return date.toISOString();
};
