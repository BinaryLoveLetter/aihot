import logger from './logger.js';

class PerformanceMonitor {
  constructor() {
    this.metrics = new Map();
  }

  start(label) {
    this.metrics.set(label, {
      startTime: process.hrtime.bigint(),
      memoryBefore: process.memoryUsage()
    });
  }

  end(label) {
    const metric = this.metrics.get(label);
    if (!metric) {
      logger.warn(`Performance metric '${label}' not found`);
      return null;
    }

    const endTime = process.hrtime.bigint();
    const duration = Number(endTime - metric.startTime) / 1000000;
    const memoryAfter = process.memoryUsage();
    const memoryDelta = {
      rss: memoryAfter.rss - metric.memoryBefore.rss,
      heapUsed: memoryAfter.heapUsed - metric.memoryBefore.heapUsed,
      heapTotal: memoryAfter.heapTotal - metric.memoryBefore.heapTotal
    };

    this.metrics.delete(label);

    const result = {
      label,
      durationMs: duration.toFixed(2),
      memoryDelta
    };

    if (duration > 1000) {
      logger.warn(`Slow operation: ${label} took ${duration.toFixed(2)}ms`);
    } else {
      logger.debug(`Operation: ${label} completed in ${duration.toFixed(2)}ms`);
    }

    return result;
  }

  getMemoryUsage() {
    const usage = process.memoryUsage();
    return {
      rss: (usage.rss / 1024 / 1024).toFixed(2) + ' MB',
      heapUsed: (usage.heapUsed / 1024 / 1024).toFixed(2) + ' MB',
      heapTotal: (usage.heapTotal / 1024 / 1024).toFixed(2) + ' MB',
      external: (usage.external / 1024 / 1024).toFixed(2) + ' MB'
    };
  }

  getSystemInfo() {
    const usage = process.memoryUsage();
    const cpuUsage = process.cpuUsage();
    return {
      platform: process.platform,
      nodeVersion: process.version,
      pid: process.pid,
      uptime: process.uptime().toFixed(0) + 's',
      memory: {
        rss: (usage.rss / 1024 / 1024).toFixed(2) + ' MB',
        heapUsed: (usage.heapUsed / 1024 / 1024).toFixed(2) + ' MB'
      },
      cpu: {
        user: (cpuUsage.user / 1000000).toFixed(2) + 's',
        system: (cpuUsage.system / 1000000).toFixed(2) + 's'
      }
    };
  }
}

export const performanceMonitor = new PerformanceMonitor();

export function measureTime(label) {
  return performanceMonitor.start(label);
}

export function endMeasure(label) {
  return performanceMonitor.end(label);
}

export function performanceMiddleware(req, res, next) {
  const start = process.hrtime.bigint();
  
  res.on('finish', () => {
    const end = process.hrtime.bigint();
    const duration = Number(end - start) / 1000000;
    const route = req.route ? req.route.path : req.path;
    
    if (duration > 500) {
      logger.warn(`${req.method} ${route} - ${duration.toFixed(2)}ms`);
    } else {
      logger.debug(`${req.method} ${route} - ${duration.toFixed(2)}ms`);
    }
  });
  
  next();
}
