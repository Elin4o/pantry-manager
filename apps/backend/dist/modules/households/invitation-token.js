"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.hashToken = exports.generateToken = exports.TOKEN_FORMAT = void 0;
const crypto_1 = require("crypto");
exports.TOKEN_FORMAT = /^[A-Za-z0-9_-]{43}$/;
const generateToken = () => (0, crypto_1.randomBytes)(32).toString('base64url');
exports.generateToken = generateToken;
const hashToken = (token) => (0, crypto_1.createHash)('sha256').update(token).digest('hex');
exports.hashToken = hashToken;
//# sourceMappingURL=invitation-token.js.map