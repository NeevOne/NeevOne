"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const swagger_ui_express_1 = __importDefault(require("swagger-ui-express"));
const swagger_jsdoc_1 = __importDefault(require("swagger-jsdoc"));
const auth_routes_1 = __importDefault(require("./src/routes/auth.routes"));
const properties_routes_1 = __importDefault(require("./src/routes/properties.routes"));
const services_routes_1 = __importDefault(require("./src/routes/services.routes"));
const users_routes_1 = __importDefault(require("./src/routes/users.routes"));
const blogs_routes_1 = __importDefault(require("./src/routes/blogs.routes"));
const ads_routes_1 = __importDefault(require("./src/routes/ads.routes"));
dotenv_1.default.config();
const app = (0, express_1.default)();
const port = process.env.PORT || 3001;
app.use((0, cors_1.default)());
app.use(express_1.default.json());
// Swagger configuration
const swaggerOptions = {
    swaggerDefinition: {
        openapi: '3.0.0',
        info: {
            title: 'NeevOne API',
            version: '1.0.0',
            description: 'API documentation for NeevOne Real Estate Platform',
        },
        servers: [
            {
                url: `http://localhost:${port}`,
            },
        ],
    },
    apis: ['./index.ts'], // Simple setup for demonstration
};
const swaggerDocs = (0, swagger_jsdoc_1.default)(swaggerOptions);
app.use('/api-docs', swagger_ui_express_1.default.serve, swagger_ui_express_1.default.setup(swaggerDocs));
/**
 * @swagger
 * /api/health:
 *   get:
 *     summary: Health check endpoint
 *     responses:
 *       200:
 *         description: OK
 */
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'NeevOne API is running' });
});
// Routes
app.use('/api/auth', auth_routes_1.default);
app.use('/api/properties', properties_routes_1.default);
app.use('/api/services', services_routes_1.default);
app.use('/api/users', users_routes_1.default);
app.use('/api/blogs', blogs_routes_1.default);
app.use('/api/ads', ads_routes_1.default);
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
    console.log(`Swagger docs available at http://localhost:${port}/api-docs`);
});
//# sourceMappingURL=index.js.map