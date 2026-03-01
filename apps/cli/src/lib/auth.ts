import open from "open";
import chalk from "chalk";
import { ConfigManager } from "../lib/storage.js";
import { detect } from "detect-port";
import { confirm } from "@inquirer/prompts";
import { createServer } from "node:http";

export async function getAvailablePort() {
  const port = await detect();
  return port;
}

export async function authenticate(): Promise<void> {
  const WEB_APP_BASE_URL = "http://localhost:3000";
  const available_port = await getAvailablePort();
  try {
    // Check if already authenticated
    const existingDeviceId = await ConfigManager.getDeviceId();
    if (existingDeviceId) {
      console.log(chalk.green("Already authenticated!"));
      console.log(chalk.blue("Device ID:"), existingDeviceId.slice(0, 8).concat('...'));
      return;
    }

    let is_authenticated = false;
    let device_id: string | undefined;

    // create the server FIRST
    const server = createServer((req, res) => {
      const headers = {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'OPTIONS, POST, GET',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Access-Control-Max-Age': 36000,
      };

      if (req.method === 'OPTIONS') {
        res.writeHead(204, headers);
        res.end();
        return;
      }

      if (req.url === '/cli/auth' && req.method === 'POST') {
        console.log(chalk.green('Authentication request received!'));

        // Collect request body
        let body = '';
        req.on('data', chunk => {
          body += chunk.toString();
        });

        req.on('end', () => {
          try {
            const data = JSON.parse(body)as {deviceId: string}
            console.log(chalk.blue('Device ID received:'), data.deviceId.slice(0, 8).concat('...'));
            device_id = data.deviceId;
            is_authenticated = true;
            res.writeHead(200, { 'Content-Type': 'application/json', ...headers });
            res.end(JSON.stringify({ success: true, message: 'Authentication successful' }));
          } catch (error) {
            console.error(chalk.red('Error parsing request body:'), error);
            res.writeHead(400, { 'Content-Type': 'application/json', ...headers });
            res.end(JSON.stringify({ success: false, message: 'Invalid JSON' }));
          }
        });
        return;
      }

      if (req.method === 'GET') {
        res.writeHead(200, headers);
        res.end('Server is running');
        return;
      }

      res.writeHead(405, headers);
      res.end(`${req.method} is not allowed for the request.`);
    });

    // Start server BEFORE opening browser
    server.listen(available_port, () => {
      console.log(chalk.green(`Server running on port ${available_port}`));
    });

    const confirmation = await confirm({
      message: "NsynkCLI wants to open your browser to authenticate. Proceed?",
      default: true,
    });
    if (!confirmation){
      server.close();
      console.log(chalk.red("Authentication cancelled."));
      return;
    }

    // open the web app AFTER server is running
    console.log(chalk.blue(`Opening browser: ${WEB_APP_BASE_URL}/cli?port=${available_port}`));
    await open(`${WEB_APP_BASE_URL}/cli?port=${available_port}`, {
      wait: false,
    });

    // Wait for authentication with timeout
    const timeout = setTimeout(() => {
      console.log(chalk.yellow("Authentication timeout (2 minutes)"));
      server.close();
    }, 120000); // 2 minutes

    while (!is_authenticated) {
      await new Promise(resolve => setTimeout(resolve, 500));
    }

    clearTimeout(timeout);
    server.close();

    // Save the device ID to storage
    if (device_id) {
      await ConfigManager.setDeviceId(device_id);
      console.log(chalk.green("Device ID saved successfully!"));
    }

    console.log(chalk.green("Authentication completed successfully!"));
    return;
  } catch (error) {
    console.error(
      chalk.red("Error during authentication:"),
      error instanceof Error ? error.message : String(error),
    );
    return;
  }
}

export async function checkAuthStatus(): Promise<boolean> {
  try {
    const deviceId = await ConfigManager.getDeviceId();
    if (!deviceId) return false;
    return true;
  } catch {
    return false;
  }
}
