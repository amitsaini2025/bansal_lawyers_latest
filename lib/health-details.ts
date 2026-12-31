import { checkDatabaseHealth, initDatabase } from "@/lib/db";
import { checkMailerHealth } from "@/lib/mail";

export interface HealthDetails {
  service: string;
  status: string;
  timestamp: string;
  uptimeSeconds: number;
  environment: string;
  nodeVersion: string;
  platform: NodeJS.Platform;
  memory: {
    rss: string;
    heapTotal: string;
    heapUsed: string;
  };
  database: {
    engine: string;
    connected: boolean;
    configured: boolean;
    name?: string;
    latencyMs?: number;
    message?: string;
  };
  mailer: {
    service: string;
    configured: boolean;
    connected: boolean;
    message: string;
  };
  schemaInit?: { success: boolean; message: string };
}

export async function collectHealthDetails(options?: { init?: boolean }): Promise<HealthDetails> {
  const initResult = options?.init ? await initDatabase() : null;
  const [dbHealth, mailHealth] = await Promise.all([
    checkDatabaseHealth(),
    checkMailerHealth(),
  ]);

  const memoryUsage = process.memoryUsage();
  const formatMb = (bytes: number) => `${Math.round((bytes / 1024 / 1024) * 100) / 100} MB`;

  return {
    service: "Bansal Lawyers Melbourne Backend API",
    status: "online",
    timestamp: new Date().toISOString(),
    uptimeSeconds: Math.floor(process.uptime()),
    environment: process.env.NODE_ENV || "development",
    nodeVersion: process.version,
    platform: process.platform,
    memory: {
      rss: formatMb(memoryUsage.rss),
      heapTotal: formatMb(memoryUsage.heapTotal),
      heapUsed: formatMb(memoryUsage.heapUsed),
    },
    database: {
      engine: "MySQL",
      ...dbHealth,
    },
    mailer: {
      service: "SMTP / Nodemailer",
      ...mailHealth,
    },
    ...(initResult ? { schemaInit: initResult } : {}),
  };
}
