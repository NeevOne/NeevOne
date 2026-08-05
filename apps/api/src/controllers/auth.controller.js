"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.register = exports.login = void 0;
const express_1 = require("express");
const login = async (req, res) => { res.json({ message: 'Login' }); };
exports.login = login;
const register = async (req, res) => { res.json({ message: 'Register' }); };
exports.register = register;
//# sourceMappingURL=auth.controller.js.map