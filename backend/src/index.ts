import express, { type Express, Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import admin from 'firebase-admin';
import { registerRoutes } from "./routes"
import { connectDB } from '../config/db.js';
import { getSecret } from '../config/util.js';

dotenv.config({quiet: true});

const initializeFirebase = async () => {

  const credentials = await getSecret('firebase-adminsdk-credentials');

  if (credentials) {
    admin.initializeApp({
      credential: admin.credential.cert(JSON.parse(credentials))
    });
  }
};

const __dirname = path.resolve();

const app: Express = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/*
app.use((req: Request, res: Response, next: NextFunction) => {
  const start = Date.now();
  const path = req.path;
  let capturedJsonResponse: Record<string, any> | undefined = undefined;

  const originalResJson = res.json;
  res.json = function (bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };

  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path.startsWith("/api")) {
      let logLine = `${req.method} ${path} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }

      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "…";
      }

      console.log(logLine);
    }
  });

  next();
});
*/

(async () => {
  await initializeFirebase();
  const server = await registerRoutes(app);

	/*
  app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";

    res.status(status).json({ success: false, message: message });
  });
	*/

  if (process.env.NODE_ENV === 'production') {
    app.use(express.static(path.join(__dirname, 'frontend/dist')));
    
    // Handle React Router routes - fallback to index.html
    app.use((req: Request, res: Response) => {
        res.sendFile(path.resolve(__dirname, "frontend", "dist", "index.html"));
    });
}

  // ALWAYS serve the app on the port specified in the environment variable PORT
  // Other ports are firewalled. Default to 5000 if not specified.
  // this serves both the API and the client.
  // It is the only port that is not firewalled.
	/*
  const port = parseInt(process.env.PORT || '5000', 10);
  server.listen({
    port,
    host: "0.0.0.0",
    reusePort: true,
  }, () => {
    connectDB();
    console.log(`Server is running on http://localhost:${port}`);
  });
	*/

	server.on('error', (err: Error) => {
		console.error('Server error:', err);
	});

	const PORT = process.env.PORT || 5000;
	app.listen(PORT, () => {
    connectDB();
    console.log(`Server is running on http://localhost:${PORT}`);
	});

})();