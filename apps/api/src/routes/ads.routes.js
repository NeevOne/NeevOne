"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const ads_controller_1 = require("../controllers/ads.controller");
const router = (0, express_1.Router)();
router.get('/', ads_controller_1.getAds);
exports.default = router;
//# sourceMappingURL=ads.routes.js.map