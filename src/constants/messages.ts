export const STATUS = {
  OK: 'ok',
  CREATED: 'created',
  BAD_REQUEST: 'fail',
  NOT_FOUND: 'fail',
  ERROR: 'error',
  UNAUTHORIZED: 'unauthorized',
} as const;

export const SUCCESS_MESSAGES = {
  USER_REGISTERED: 'User registered successfully',
  USER_LOGGED_IN: 'User logged in successfully',
  USER_UPDATED: 'User updated successfully',
  USER_DELETED: 'User deleted successfully',
  USER_FETCHED: 'User fetched successfully',

  SESSION_CREATED: 'Session created successfully',
  SESSION_FETCHED: 'Session fetched successfully',
  SESSION_DELETED: 'Session deleted successfully',
} as const;

export const ERROR_MESSAGES = {
  BAD_REQUEST: 'Bad Request',
  UNAUTHORIZED: 'Unauthorized',
  FORBIDDEN: 'Forbidden',
  INTERNAL_SERVER_ERROR: 'Internal Server Error',
  TOKEN_REQUIRED: 'Token is required',
  INVALID_CREDENTIALS: 'Invalid credentials',

  USER_NOT_FOUND: 'User not found',
  USER_ALREADY_EXISTS: 'User already exists',
  ALL_FIELDS_REQUIRED: 'All fields are required',
  ID_REQUIRED: 'ID is required',

  SESSION_NOT_FOUND: 'Session not found',

  INVALID_TOKEN: 'Invalid token',

  TOKEN_EXPIRED: 'TOKEN_EXPIRED',
  INVALID_UUID: 'Invalid User UUID format',
} as const;
