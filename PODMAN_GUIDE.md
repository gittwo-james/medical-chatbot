# MediChat - Podman Deployment Guide

This guide contains all the commands needed to build and run the MediChat AI Healthcare Chatbot using Podman.

## Prerequisites

- Podman installed
- Project files (Containerfile, nginx.conf, .containerignore, and source code)

## Project Structure

```
project/
├── Containerfile          # Container image definition
├── .containerignore       # Files to exclude from image
├── nginx.conf            # Nginx web server configuration
├── src/                  # React application source code
├── package.json          # Node.js dependencies
└── PODMAN_GUIDE.md       # This file
```

---

## Step 1: Build the Container Image

Build the container image from the Containerfile:

```bash
podman build -t medichat:latest -f Containerfile .
```

**Explanation:**
- `podman build` - Build a container image
- `-t medichat:latest` - Tag the image as "medichat" with "latest" version
- `-f Containerfile` - Use the Containerfile as the build definition
- `.` - Use current directory as build context

**Expected Output:**
- Multi-stage build will execute
- Stage 1: Node.js builds the React app
- Stage 2: Nginx serves the production build
- Final image size: ~50-60 MB

---

## Step 2: Verify the Image

List all images to confirm the build:

```bash
podman images
```

You should see:
```
REPOSITORY          TAG         IMAGE ID      CREATED         SIZE
localhost/medichat  latest      <image_id>    X seconds ago   ~50MB
```

---

## Step 3: Run the Container

Start a container from the image:

```bash
podman run -d --name medichat-app -p 8080:80 medichat:latest
```

**Explanation:**
- `podman run` - Create and start a container
- `-d` - Run in detached mode (background)
- `--name medichat-app` - Name the container "medichat-app"
- `-p 8080:80` - Map host port 8080 to container port 80
- `medichat:latest` - Use the image we just built

**Access the application:**
Open your browser and navigate to: `http://localhost:8080`

---

## Step 4: Verify Container is Running

Check running containers:

```bash
podman ps
```

You should see:
```
CONTAINER ID  IMAGE               COMMAND               CREATED        STATUS        PORTS                 NAMES
<container_id> localhost/medichat  nginx -g daemon...   X seconds ago  Up X seconds  0.0.0.0:8080->80/tcp  medichat-app
```

---

## Container Management Commands

### Check Container Logs

View application logs:

```bash
podman logs medichat-app
```

Follow logs in real-time:

```bash
podman logs -f medichat-app
```

### Stop the Container

```bash
podman stop medichat-app
```

### Start the Container Again

```bash
podman start medichat-app
```

### Restart the Container

```bash
podman restart medichat-app
```

### Remove the Container

Stop and remove:

```bash
podman stop medichat-app
podman rm medichat-app
```

Force remove (even if running):

```bash
podman rm -f medichat-app
```

---

## Health Check

The container includes a health check. Check container health:

```bash
podman inspect medichat-app | grep -A 5 Health
```

Or test the health endpoint directly:

```bash
curl http://localhost:8080/health
```

Expected response: `healthy`

---

## Advanced Commands

### Execute Commands Inside Container

Get a shell inside the running container:

```bash
podman exec -it medichat-app sh
```

### View Container Resource Usage

```bash
podman stats medichat-app
```

### Inspect Container Details

```bash
podman inspect medichat-app
```

### View Container Processes

```bash
podman top medichat-app
```

---

## Image Management

### Remove the Image

First, stop and remove all containers using the image:

```bash
podman stop medichat-app
podman rm medichat-app
```

Then remove the image:

```bash
podman rmi medichat:latest
```

### Clean Up Unused Images

Remove all dangling images:

```bash
podman image prune
```

Remove all unused images:

```bash
podman image prune -a
```

---

## Rebuild and Redeploy

To rebuild after code changes:

1. Stop and remove the old container:
```bash
podman stop medichat-app && podman rm medichat-app
```

2. Rebuild the image:
```bash
podman build -t medichat:latest -f Containerfile .
```

3. Run the new container:
```bash
podman run -d --name medichat-app -p 8080:80 medichat:latest
```

**Quick one-liner:**
```bash
podman rm -f medichat-app && podman build -t medichat:latest -f Containerfile . && podman run -d --name medichat-app -p 8080:80 medichat:latest
```

---

## Troubleshooting

### Port Already in Use

If port 8080 is already in use, use a different port:

```bash
podman run -d --name medichat-app -p 8081:80 medichat:latest
```

Then access at: `http://localhost:8081`

### Container Exits Immediately

Check logs for errors:

```bash
podman logs medichat-app
```

### Build Fails

Check if all required files exist:
- Containerfile
- nginx.conf
- package.json
- src/ directory

### View Build Logs

Build without cache to see detailed output:

```bash
podman build --no-cache -t medichat:latest -f Containerfile .
```

---

## Export and Import (For Sharing)

### Save Image to File

```bash
podman save -o medichat.tar medichat:latest
```

### Load Image from File

```bash
podman load -i medichat.tar
```

---

## Rootless vs Root Mode

Podman can run in rootless mode (recommended):

```bash
# Run as regular user (rootless)
podman run -d --name medichat-app -p 8080:80 medichat:latest
```

If using privileged ports (< 1024) as root:

```bash
sudo podman run -d --name medichat-app -p 80:80 medichat:latest
```

---

## Container File Explanation

### Containerfile Structure

**Stage 1: Builder**
- Uses Node.js 20 Alpine (lightweight)
- Copies package.json and installs dependencies
- Copies source code
- Runs `npm run build` to create production build
- Output: `/app/dist` directory

**Stage 2: Production**
- Uses Nginx Alpine (lightweight web server)
- Copies built files from Stage 1
- Copies custom Nginx configuration
- Exposes port 80
- Includes health check
- Starts Nginx in foreground

### Why Multi-stage Build?

1. **Smaller image size**: Final image doesn't include Node.js or build tools
2. **Security**: Production image only contains what's needed to run
3. **Efficiency**: Separates build and runtime dependencies

---

## Quick Reference

| Task | Command |
|------|---------|
| Build image | `podman build -t medichat:latest -f Containerfile .` |
| Run container | `podman run -d --name medichat-app -p 8080:80 medichat:latest` |
| List containers | `podman ps` |
| List images | `podman images` |
| View logs | `podman logs medichat-app` |
| Stop container | `podman stop medichat-app` |
| Start container | `podman start medichat-app` |
| Remove container | `podman rm medichat-app` |
| Remove image | `podman rmi medichat:latest` |
| Shell access | `podman exec -it medichat-app sh` |

---

## Testing the Application

Once the container is running, test these URLs:

1. **Homepage**: http://localhost:8080/
2. **Login**: http://localhost:8080/login
3. **Register**: http://localhost:8080/register
4. **Chat**: http://localhost:8080/chat (requires login)
5. **Dashboard**: http://localhost:8080/dashboard (requires login)
6. **Health Check**: http://localhost:8080/health

---

## Notes for Your Course

**Key Podman Concepts Demonstrated:**

1. **Containerfile Creation**: Multi-stage build pattern
2. **Image Building**: Creating optimized container images
3. **Container Lifecycle**: Start, stop, restart, remove
4. **Port Mapping**: Exposing container services
5. **Logging**: Viewing container output
6. **Health Checks**: Monitoring container health
7. **Daemonless Operation**: Podman runs without background daemon
8. **Rootless Containers**: Enhanced security

**Differences from Docker:**

- Uses `Containerfile` (though `Dockerfile` also works)
- No daemon process required
- Rootless by default (better security)
- Compatible with Kubernetes pods
- Drop-in replacement for Docker commands

---

## Production Considerations

For actual production deployment, consider:

1. **Environment Variables**: Store API keys securely
2. **HTTPS**: Use TLS certificates
3. **Reverse Proxy**: Put behind Nginx/Apache with SSL
4. **Resource Limits**: Set memory/CPU limits
5. **Logging**: Configure centralized logging
6. **Monitoring**: Add health monitoring
7. **Backup**: Regular data backups
8. **Updates**: Container update strategy

---

## Support

For issues or questions:
- Check container logs: `podman logs medichat-app`
- Verify image exists: `podman images`
- Check port availability: `netstat -an | grep 8080`
- Test health endpoint: `curl http://localhost:8080/health`

---

**Happy Containerizing! 🐋**
