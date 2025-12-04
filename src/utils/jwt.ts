import jwt from 'jsonwebtoken';

const SECRET_KEY = process.env.SECRET_KEY as string;
const EXPIRE_TIME = (process.env.EXPIRE_TIME as string) || undefined;

function generateToken(payload: any) {
  return jwt.sign(
    payload,
    SECRET_KEY,
    EXPIRE_TIME ? { expiresIn: EXPIRE_TIME } : (undefined as any),
  );
}

function verifyToken(token: string) {
  return jwt.verify(token, SECRET_KEY) as any;
}

export { generateToken, verifyToken };
