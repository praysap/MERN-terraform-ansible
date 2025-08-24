const client = require('prom-client');

// Enable collection of default metrics
client.collectDefaultMetrics();

// Create custom metrics
const httpRequestDurationMicroseconds = new client.Histogram({
  name: 'http_request_duration_ms',
  help: 'Duration of HTTP requests in ms',
  labelNames: ['method', 'route', 'code'],
  buckets: [0.1, 5, 15, 50, 100, 300, 500, 1000, 3000, 5000]
});

const totalRequests = new client.Counter({
  name: 'total_requests',
  help: 'Total number of requests',
  labelNames: ['method', 'route', 'code']
});

const errorRequests = new client.Counter({
  name: 'error_requests',
  help: 'Number of error requests',
  labelNames: ['method', 'route', 'code']
});

// Middleware function to track requests
function metricsMiddleware(req, res, next) {
  const start = Date.now();
  const path = req.route ? req.route.path : req.path;
  
  res.on('finish', () => {
    const duration = Date.now() - start;
    httpRequestDurationMicroseconds
      .labels(req.method, path, res.statusCode)
      .observe(duration);
    
    totalRequests.inc({ method: req.method, route: path, code: res.statusCode });
    
    if (res.statusCode >= 400) {
      errorRequests.inc({ method: req.method, route: path, code: res.statusCode });
    }
  });
  
  next();
}

// Metrics endpoint
async function metricsEndpoint(req, res) {
  res.set('Content-Type', client.register.contentType);
  res.end(await client.register.metrics());
}

module.exports = {
  metricsMiddleware,
  metricsEndpoint,
  httpRequestDurationMicroseconds,
  totalRequests,
  errorRequests
};
