// Application constants

export const APP_NAME = 'Event Management System';

export const ROUTES = {
  HOME: '/',
  DASHBOARD: '/',
  USERS: '/users',
  USER_CREATE: '/users/new',
  USER_EDIT: '/users/edit/:id',
  USER_DETAIL: '/users/:id',
  EVENTS: '/events',
  EVENT_CREATE: '/events/new',
  EVENT_EDIT: '/events/edit/:id',
  EVENT_DETAIL: '/events/:id',
  BOOKINGS: '/bookings',
  BOOKING_CREATE: '/bookings/new',
  MY_BOOKINGS: '/my-bookings',
};

export const BOOKING_STATUS = {
  PENDING: 'PENDING',
  CONFIRMED: 'CONFIRMED',
  CANCELLED: 'CANCELLED',
};

export const API_ENDPOINTS = {
  USERS: '/api/users',
  EVENTS: '/api/events',
  BOOKINGS: '/api/bookings',
};
