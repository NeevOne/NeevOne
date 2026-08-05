"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createProperty = exports.getProperties = void 0;
const express_1 = require("express");
const getProperties = async (req, res) => { res.json({ data: [] }); };
exports.getProperties = getProperties;
const createProperty = async (req, res) => { res.json({ message: 'Created' }); };
exports.createProperty = createProperty;
//# sourceMappingURL=properties.controller.js.map