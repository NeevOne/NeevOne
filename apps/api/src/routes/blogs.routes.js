"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const blogs_controller_1 = require("../controllers/blogs.controller");
const router = (0, express_1.Router)();
router.get('/', blogs_controller_1.getBlogs);
exports.default = router;
//# sourceMappingURL=blogs.routes.js.map