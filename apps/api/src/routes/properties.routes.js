"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const properties_controller_1 = require("../controllers/properties.controller");
const router = (0, express_1.Router)();
router.get('/', properties_controller_1.getProperties);
router.post('/', properties_controller_1.createProperty);
exports.default = router;
//# sourceMappingURL=properties.routes.js.map