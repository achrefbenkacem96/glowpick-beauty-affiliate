import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import User from '../models/User.js';
import { ApiError } from '../utils/api-error.js';

/**
 * Like protect, but never rejects: attaches req.user when a valid token is
 * present so public routes can show admins extra data (e.g. hidden products).
 */
export async function optionalProtect(req, _res, next) {
  try {
    const header = req.headers.authorization || '';
    if (!header.startsWith('Bearer ')) return next();
    const decoded = jwt.verify(header.slice(7), env.jwtSecret);
    req.user = await User.findById(decoded.sub).select('-password');
  } catch {
    req.user = undefined;
  }
  next();
}

/** Requires a valid Bearer JWT. Attaches the admin user to req.user. */
export async function protect(req, _res, next) {
  try {
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.slice(7) : null;
    if (!token) throw new ApiError(401, 'Not authorized — no token provided');

    const decoded = jwt.verify(token, env.jwtSecret);
    const user = await User.findById(decoded.sub).select('-password');
    if (!user) throw new ApiError(401, 'Not authorized — user no longer exists');

    req.user = user;
    next();
  } catch (err) {
    next(err instanceof ApiError ? err : new ApiError(401, 'Not authorized — invalid or expired token'));
  }
}
