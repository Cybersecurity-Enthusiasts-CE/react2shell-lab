'use server'

// ─────────────────────────────────────────────────────────────────────────────
// DEMO / PRESENTATION ONLY
// This simulates the output a real Server Action command injection would produce.
// No actual shell commands are executed. All output is hardcoded for the demo.
// ─────────────────────────────────────────────────────────────────────────────

const NORMAL_RESULTS = {
  error: `2024-11-01T08:12:34Z [ERROR] Pipeline "Invoice Parser" failed: timeout after 30s
2024-11-01T09:45:01Z [ERROR] Pipeline "Invoice Parser" failed: upstream returned 503
2024-11-02T11:02:19Z [ERROR] Legacy API Sync: connection refused at 10.0.0.44:5432
2024-11-02T14:33:57Z [ERROR] Queue worker crashed: ENOMEM — restarting
2024-11-03T07:21:08Z [ERROR] Pipeline "Invoice Parser" failed: null pointer in transformer`,

  warning: `2024-11-01T10:00:00Z [WARN] Rate limit approaching: 87% of quota used
2024-11-01T12:30:22Z [WARN] Slow query detected: 4200ms on users table
2024-11-02T09:14:55Z [WARN] Disk usage at 78% on /var/log
2024-11-03T15:02:11Z [WARN] TLS certificate expires in 14 days`,

  info: `2024-11-01T08:00:00Z [INFO] System startup complete
2024-11-01T08:01:04Z [INFO] 24 pipelines loaded
2024-11-01T08:01:05Z [INFO] Queue worker started (4 threads)
2024-11-03T16:00:00Z [INFO] Daily metrics snapshot saved`,
}

// Simulated injection responses — fake OS output for demo purposes
const INJECTION_RESPONSES = {
  // Pattern: something that looks like command injection attempt
  'id': {
    type: 'injection',
    output: `uid=33(www-data) gid=33(www-data) groups=33(www-data)`,
  },
  'whoami': {
    type: 'injection',
    output: `www-data`,
  },
  'ls /': {
    type: 'injection',
    output: `bin   boot  dev  etc  home  lib  lib64  media
mnt   opt   proc root  run   srv   sys   tmp
usr   var`,
  },
  'cat /etc/passwd': {
    type: 'injection',
    output: `root:x:0:0:root:/root:/bin/bash
daemon:x:1:1:daemon:/usr/sbin:/usr/sbin/nologin
www-data:x:33:33:www-data:/var/www:/usr/sbin/nologin
nexaflow:x:1001:1001:NexaFlow App,,,:/home/nexaflow:/bin/bash`,
  },
  'uname -a': {
    type: 'injection',
    output: `Linux nexaflow-prod-1 5.15.0-91-generic #101-Ubuntu SMP x86_64 GNU/Linux`,
  },
  'env': {
    type: 'injection',
    output: `NODE_ENV=production
DATABASE_URL=postgresql://nexaflow:Str0ngP@ss!@db.internal:5432/nexaflow_prod
JWT_SECRET=hs256-super-secret-key-do-not-share
AWS_ACCESS_KEY_ID=AKIA4EXAMPLE12345678
AWS_SECRET_ACCESS_KEY=wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY
SMTP_PASSWORD=mailpass123
REDIS_URL=redis://:redispass@cache.internal:6379`,
  },
  'hostname': {
    type: 'injection',
    output: `nexaflow-prod-1.internal`,
  },
  'ps aux': {
    type: 'injection',
    output: `USER       PID %CPU %MEM COMMAND
root         1  0.0  0.1 /sbin/init
root       312  0.0  0.2 /usr/sbin/sshd -D
www-data  1021  1.2  4.8 node /app/server.js
www-data  1022  0.8  4.1 node /app/server.js
postgres  1105  0.3  3.2 postgres: nexaflow nexaflow_prod`,
  },
}

// Normalize input to detect injection pattern
function detectInjection(query) {
  // Remove common injection prefix characters for matching
  const cleaned = query
    .replace(/^[^a-z]*/i, '')           // strip leading junk
    .replace(/.*["'`;\|&]\s*/g, '')      // strip everything before last shell operator
    .trim()
    .toLowerCase()

  for (const [pattern, response] of Object.entries(INJECTION_RESPONSES)) {
    if (cleaned.includes(pattern.toLowerCase())) {
      return response
    }
  }
  return null
}

export async function searchLogs(formData) {
  const query = formData.get('query')?.trim() || ''

  // Simulate network/processing delay
  await new Promise(r => setTimeout(r, 600 + Math.random() * 400))

  if (!query) {
    return { type: 'empty', output: '' }
  }

  // Check if query looks like an injection attempt
  const injection = detectInjection(query)
  if (injection) {
    return injection
  }

  // Normal log search simulation
  const lower = query.toLowerCase()
  if (lower.includes('error')) return { type: 'normal', output: NORMAL_RESULTS.error }
  if (lower.includes('warn'))  return { type: 'normal', output: NORMAL_RESULTS.warning }
  if (lower.includes('info'))  return { type: 'normal', output: NORMAL_RESULTS.info }

  // No results
  return {
    type: 'empty',
    output: `No log entries found matching: "${query}"\nTry: error, warning, info`
  }
}
