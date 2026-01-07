import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

// Custom plugin to proxy OpenSubtitles API (handles redirects properly)
function openSubtitlesProxy(): Plugin {
  return {
    name: 'opensubtitles-proxy',
    configureServer(server) {
      server.middlewares.use('/opensubtitles-api', async (req, res) => {
        const url = `https://api.opensubtitles.com/api/v1${req.url}`;
        const apiKey = req.headers['api-key'] as string;
        
        // Read request body for POST requests
        let body: string | undefined;
        if (req.method === 'POST') {
          body = await new Promise<string>((resolve) => {
            let data = '';
            req.on('data', (chunk: Buffer) => { data += chunk.toString(); });
            req.on('end', () => resolve(data));
          });
        }
        
        try {
          const response = await fetch(url, {
            method: req.method || 'GET',
            headers: {
              'Api-Key': apiKey || '',
              'User-Agent': 'IPTVPlayer v1.0.0',
              'Accept': 'application/json',
              'Content-Type': 'application/json',
            },
            body: body,
            redirect: 'follow',
          });
          
          res.statusCode = response.status;
          res.setHeader('Content-Type', response.headers.get('content-type') || 'application/json');
          
          const text = await response.text();
          res.end(text);
        } catch (error) {
          console.error('[OpenSubtitles Proxy] Error:', error);
          res.statusCode = 500;
          res.end(JSON.stringify({ error: 'Proxy error' }));
        }
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), openSubtitlesProxy()],
  server: {
    port: 3000,
    host: true,
  }
})

