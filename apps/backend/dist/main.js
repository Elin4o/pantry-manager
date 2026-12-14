"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const config_1 = require("@nestjs/config");
const core_1 = require("@nestjs/core");
const swagger_1 = require("@nestjs/swagger");
const helmet_1 = __importDefault(require("helmet"));
const app_module_1 = require("./app.module");
const app_setup_1 = require("./app.setup");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    const config = app.get(config_1.ConfigService);
    const proxyHops = Number(config.get('TRUST_PROXY_HOPS') ?? 0);
    if (proxyHops > 0)
        app.set('trust proxy', proxyHops);
    app.use((0, helmet_1.default)());
    app.enableCors({
        origin: config
            .get('CORS_ORIGINS', 'http://localhost:5173')
            .split(',')
            .map((origin) => origin.trim()),
    });
    app.enableShutdownHooks();
    (0, app_setup_1.configureApp)(app);
    if (process.env.NODE_ENV !== 'production') {
        const config = new swagger_1.DocumentBuilder()
            .setTitle('Pantry Manager API')
            .setVersion('1.0')
            .addBearerAuth()
            .build();
        swagger_1.SwaggerModule.setup('docs', app, swagger_1.SwaggerModule.createDocument(app, config));
    }
    await app.listen(process.env.PORT ?? 3001);
}
void bootstrap();
//# sourceMappingURL=main.js.map