# MediChat - OpenShift Web Console Deployment Guide

**NO CLI INSTALLATION REQUIRED!** Deploy MediChat entirely through your web browser.

---

## Overview

This guide shows you how to deploy the MediChat AI Healthcare Chatbot on OpenShift using **only the web browser** - no command-line tools needed!

**What you'll do:**
1. Build container image locally with Podman (or skip if using pre-built image)
2. Push to Docker Hub
3. Deploy on OpenShift using Web Console
4. Access your live application

---

## Prerequisites

- Docker Hub account (free at https://hub.docker.com)
- Access to OpenShift Web Console
- Your MediChat container image on Docker Hub

---

## Part 1: Prepare Your Container Image

### Option A: Build and Push Locally (Windows)

If you have Podman installed locally:

1. **Build the image:**
```bash
podman build -t medichat:latest -f Containerfile .
```

2. **Tag for Docker Hub:**
```bash
podman tag medichat:latest docker.io/YOUR-USERNAME/medichat:latest
```

3. **Login to Docker Hub:**
```bash
podman login docker.io
```

4. **Push to Docker Hub:**
```bash
podman push docker.io/YOUR-USERNAME/medichat:latest
```

### Option B: Use a Pre-built Image

If you don't want to build locally, you can use any publicly available image for testing, or ask a friend to build and push for you.

---

## Part 2: Access OpenShift Web Console

### Step 2.1: Get the Console URL

From your OpenShift training environment terminal, you should see a message like:

```
You must obtain an API token by visiting:
https://oauth-openshift.apps.ocp4.example.com/oauth/token/request
```

The Web Console URL is typically:
```
https://console-openshift-console.apps.ocp4.example.com
```

Or it might be shown in your training materials.

### Step 2.2: Login to Web Console

1. **Open the Web Console URL in your browser**

2. **You'll see a login page with two options:**
   - **htpasswd_provider** (select this)

3. **Enter credentials:**
   - Username: `developer`
   - Password: `developer`

4. **Click "Log In"**

You should now see the OpenShift Web Console!

---

## Part 3: Create a New Project

### Step 3.1: Navigate to Projects

1. Look at the **top navigation bar**
2. Click on **"Projects"** dropdown (or "Project" menu)
3. Click **"Create Project"** button

### Step 3.2: Fill in Project Details

**Project Name:** `medichat-app`
**Display Name:** `MediChat Healthcare Assistant`
**Description:** `AI Healthcare Chatbot for symptom analysis and medication recommendations`

Click **"Create"**

You're now in your `medichat-app` project!

---

## Part 4: Switch to Developer Perspective

### Step 4.1: Change Perspective

Look at the **left sidebar** - at the top you'll see a dropdown that says either:
- **"Administrator"** or
- **"Developer"**

**Click on it and select "Developer"**

This gives you a simpler interface focused on application deployment.

---

## Part 5: Deploy from Container Image

### Step 5.1: Add Application

1. In the **Developer** perspective, you should see a **"+Add"** option in the left sidebar
2. Click **"+Add"**

### Step 5.2: Select Deployment Method

You'll see several options:
- From Git
- **Container Image** ← **Select this one**
- From Catalog
- From Dockerfile
- YAML
- etc.

**Click "Container Image"** (or "Deploy Image")

### Step 5.3: Configure Image Details

**Image section:**

1. **Select "Image name from external registry"**

2. **Enter your Docker Hub image URL:**
   ```
   docker.io/YOUR-USERNAME/medichat:latest
   ```

   Example:
   ```
   docker.io/johndoe/medichat:latest
   ```

3. **Wait for validation** - OpenShift will validate the image exists

**Note:** If your Docker Hub repository is private, you'll need to add image pull secret (covered in Advanced section below).

### Step 5.4: Configure Application Details

**Runtime Icon:**
- Select an icon (optional) - choose "nginx" or "other"

**Application Name:**
- Keep default or enter: `medichat`

**Name:**
- This should auto-fill as: `medichat`
- This becomes your deployment name

**Resources:**
- Select **"Deployment"** (default)

**Create a route to the Application:**
- ✅ **Check this box!** (Very important - this exposes your app publicly)

### Step 5.5: Advanced Options (Expand)

Click **"Show advanced Routing options"** if you want to customize:

**Hostname:** (leave empty for auto-generated)
**Path:** (leave empty for /)
**Target Port:** `80` ← **Important: Enter 80** (this is the port Nginx listens on)
**Security:**
- ✅ Check "Secure Route"
- TLS Termination: **Edge**

Click **"Show advanced Deployment options"**

**Environment Variables:**
- None needed for this project

**Resource Limits:**
- CPU Request: `100m`
- CPU Limit: `200m`
- Memory Request: `128Mi`
- Memory Limit: `256Mi`

**Scaling:**
- Replicas: `2` (for high availability)

**Health Checks:**
Click "Add Health Checks"

**Readiness Probe:**
- Type: HTTP GET
- Path: `/health`
- Port: `80`
- Initial Delay: `5` seconds
- Timeout: `1` seconds

**Liveness Probe:**
- Type: HTTP GET
- Path: `/health`
- Port: `80`
- Initial Delay: `30` seconds
- Timeout: `3` seconds

### Step 5.6: Create the Deployment

Click **"Create"** button at the bottom

OpenShift will now:
1. Pull your image from Docker Hub
2. Create a deployment
3. Create pods (2 replicas)
4. Create a service
5. Create a route
6. Start your application

---

## Part 6: Monitor Deployment

### Step 6.1: View Topology

After clicking Create, you'll be taken to the **Topology** view.

You should see:
- A circular icon representing your `medichat` application
- The icon may show a loading/building indicator initially

**Status indicators:**
- 🔵 Blue ring: Deployment in progress
- ✅ Green ring: Deployment successful, pods running
- ⚠️ Yellow/Red: Issues (check events and logs)

### Step 6.2: Check Pod Status

Click on the **medichat** icon in the topology view.

A side panel will open on the right showing:
- **Pods:** Should show `2/2` running (2 pods ready out of 2 desired)
- **Services**
- **Routes**

### Step 6.3: View Detailed Pod Information

In the right panel:

1. Click on the **"Resources"** tab
2. Under **Pods** section, you'll see your 2 pods listed:
   - `medichat-xxxxxxxxxx-xxxxx` - Running
   - `medichat-xxxxxxxxxx-xxxxx` - Running

3. Click on a pod name to see detailed information

### Step 6.4: View Logs

From the pod details page:
1. Click on the **"Logs"** tab
2. You'll see Nginx startup logs
3. You can switch between different pods using the dropdown at the top

Look for:
```
nginx: [notice] 1#1: start worker processes
```

This indicates Nginx started successfully.

---

## Part 7: Access Your Application

### Step 7.1: Get Application URL

**Method 1: From Topology**
1. In the **Topology** view
2. Click on your **medichat** application icon
3. Look for the **Route** section in the right panel
4. You'll see a **URL with an arrow icon** (↗)
5. Click the arrow icon to open in new tab

**Method 2: From Routes Menu**
1. Click **"Routes"** in the left sidebar
2. Find **medichat** route
3. Under **"Location"**, you'll see the URL
4. Click it to open

**Example URL:**
```
https://medichat-medichat-app.apps.ocp4.example.com
```

### Step 7.2: Test Your Application

Open the route URL in your browser. You should see:
- **MediChat landing page**
- Login/Register buttons
- Features section
- Professional medical theme

**Test different pages:**
- `/` - Home page
- `/login` - Login page
- `/register` - Registration page
- `/health` - Health check (should show "healthy")

---

## Part 8: Manage Your Application

### View Application Details

Click on your application in the Topology view, then explore tabs:

**Overview Tab:**
- Pod status and count
- CPU and Memory usage graphs
- Build and deployment status

**Resources Tab:**
- Pods list
- Services
- Routes
- Builds (if applicable)

**Monitoring Tab:**
- Metrics and graphs
- CPU usage over time
- Memory usage over time
- Network I/O

**Events Tab:**
- Recent events
- Deployment history
- Any warnings or errors

### Scale Your Application

**Method 1: Visual Scaling**
1. Click on your application in **Topology**
2. In the right panel, find **Pod** count
3. Click the **up arrow** (↑) to increase replicas
4. Click the **down arrow** (↓) to decrease replicas

**Method 2: Edit Deployment**
1. Click on your application
2. Click **"Actions"** dropdown (top right)
3. Select **"Edit Deployment"**
4. Find `spec.replicas` field
5. Change the number
6. Click **"Save"**

### View and Download Logs

1. Navigate to your pod (Topology → Click app → Resources → Click pod)
2. Go to **"Logs"** tab
3. Use the **"Download"** button to save logs
4. Use the **"Expand"** button for full screen view
5. Toggle **"Follow"** to see real-time logs

### Update Your Application

**When you update code and push new image to Docker Hub:**

1. Go to **Topology** view
2. Click your **medichat** application
3. Click **"Actions"** dropdown
4. Select **"Start Rollout"** to redeploy with latest image

Or:

1. Click **"Actions"** → **"Edit Deployment"**
2. Change the image tag (e.g., from `:latest` to `:v2`)
3. Click **"Save"**
4. OpenShift will automatically roll out the new version

### Pause/Resume Deployment

**To pause (stop all pods):**
1. Click **"Actions"** → **"Pause Rollouts"**

**To resume:**
1. Click **"Actions"** → **"Resume Rollouts"**

### Delete Application

**Option 1: Delete from Topology**
1. Right-click on your application icon
2. Select **"Delete Deployment"**
3. Confirm deletion

**Option 2: Delete from Actions**
1. Click on application
2. Click **"Actions"** dropdown
3. Select **"Delete Deployment"**
4. Check boxes for what to delete:
   - ✅ Delete dependent objects
   - ✅ Delete service
   - ✅ Delete route
5. Click **"Delete"**

---

## Part 9: Add Docker Hub Credentials (For Private Images)

If your Docker Hub repository is **private**, you need to add image pull secrets.

### Step 9.1: Navigate to Secrets

1. Switch to **Administrator** perspective (top left dropdown)
2. Click **"Workloads"** in left sidebar
3. Click **"Secrets"**
4. Make sure you're in the `medichat-app` project (top dropdown)

### Step 9.2: Create Secret

1. Click **"Create"** dropdown (top right)
2. Select **"Image Pull Secret"**

**Form fields:**
- **Secret Name:** `dockerhub-secret`
- **Authentication Type:** `Image Registry Credentials`
- **Registry Server Address:** `docker.io`
- **Username:** `<your-dockerhub-username>`
- **Password:** `<your-dockerhub-password>`
- **Email:** `<your-email>`

Click **"Create"**

### Step 9.3: Link Secret to Service Account

1. Still in **Secrets** view
2. Click on **`dockerhub-secret`**
3. Scroll down to **"Used by"** section
4. Click **"Link secret to a service account"**
5. Select **Service Account:** `default`
6. Select **Secret use:** `Image pull secret`
7. Click **"Link"**

### Step 9.4: Redeploy Application

Now go back and deploy your application. OpenShift will use this secret to pull from your private Docker Hub repository.

---

## Part 10: Advanced Features

### Environment Variables

**Add environment variables via Web Console:**

1. Topology → Click app → Actions → **Edit Deployment**
2. Scroll to **"Environment Variables"** section
3. Click **"Add Value"** or **"Add from ConfigMap/Secret"**
4. Enter name and value
5. Click **"Save"**

**Example:**
- Name: `NODE_ENV`
- Value: `production`

### ConfigMaps and Secrets

**Create ConfigMap:**
1. Administrator view → Workloads → **ConfigMaps**
2. Click **"Create ConfigMap"**
3. Enter key-value pairs
4. Use in deployment as environment variables or volumes

**Create Secret:**
1. Administrator view → Workloads → **Secrets**
2. Click **"Create"** → **"Key/Value Secret"**
3. Enter sensitive data
4. Reference in deployment

### Persistent Storage

**Add volume to deployment:**

1. Click app → Actions → **"Add Storage"**
2. **Use existing claim** or **Create new claim**
3. **Mount Path:** `/data` (where you want to mount)
4. **Size:** `1 GiB`
5. Click **"Save"**

Note: MediChat doesn't require persistent storage as it uses LocalStorage in browser.

### Auto-scaling (HPA)

**Enable Horizontal Pod Autoscaler:**

1. Click app → Actions → **"Add HorizontalPodAutoscaler"**
2. **Min Pods:** `2`
3. **Max Pods:** `5`
4. **CPU Target:** `80%`
5. Click **"Save"**

OpenShift will automatically scale your pods based on CPU usage.

---

## Part 11: Monitoring and Troubleshooting

### Check Pod Status

**Topology View:**
- Green ring = Healthy
- Blue ring = Deploying
- Yellow/Red ring = Issues

**Click on pod to see:**
- Container status
- Restart count
- Resource usage

### Common Issues and Solutions

#### Issue 1: ImagePullBackOff

**Symptom:** Pod shows "ImagePullBackOff" status

**Solutions:**
1. Check if image name is correct
2. Verify image exists on Docker Hub
3. If private repo, add image pull secret (see Part 9)
4. Check Docker Hub credentials

**How to check:**
- Click on pod
- Go to **Events** tab
- Look for error messages

#### Issue 2: CrashLoopBackOff

**Symptom:** Pod keeps restarting

**Solutions:**
1. Check logs (Logs tab)
2. Verify container port is 80
3. Check health check paths are correct
4. Look for application errors in logs

#### Issue 3: Route Not Accessible

**Symptom:** Can't access application via route

**Solutions:**
1. Verify route exists (Networking → Routes)
2. Check if pods are running (should be green)
3. Verify service port matches container port
4. Try without HTTPS (check if cert issue)

#### Issue 4: Deployment Not Starting

**Symptom:** Pods stuck in "Pending" state

**Solutions:**
1. Check Events tab for resource issues
2. Reduce resource limits
3. Check if cluster has enough capacity
4. Verify image pull secret if needed

### View Events

**For entire project:**
1. Administrator view → Home → **Events**
2. Filter by type (Warning, Normal)

**For specific pod:**
1. Click pod → **Events** tab

### Terminal Access

**Open a terminal inside running pod:**

1. Go to pod details
2. Click **"Terminal"** tab
3. You now have a shell inside the container

**Useful commands:**
```sh
ls /usr/share/nginx/html    # Check if files exist
cat /etc/nginx/conf.d/default.conf   # Check Nginx config
wget localhost/health       # Test health endpoint
```

---

## Part 12: Project Management

### Create Multiple Projects

**For different environments:**

1. Development: `medichat-dev`
2. Testing: `medichat-test`
3. Production: `medichat-prod`

**Each project is isolated:**
- Separate resources
- Separate permissions
- Separate quotas

### Switch Between Projects

**Top navigation:**
- Click **Project** dropdown
- Select different project

### Delete Project

**Warning:** This deletes EVERYTHING in the project!

1. Administrator view → Home → **Projects**
2. Find your project in the list
3. Click **⋮** (three dots) → **Delete Project**
4. Type project name to confirm
5. Click **"Delete"**

---

## Quick Reference: Web Console Navigation

| Task | Navigation Path |
|------|----------------|
| Deploy app | Developer → +Add → Container Image |
| View apps | Developer → Topology |
| View pods | Developer → Topology → Click app → Resources |
| View logs | Developer → Pod details → Logs tab |
| View routes | Developer → Topology → Click app → Resources → Routes |
| Scale app | Developer → Topology → Click app → Use ↑↓ arrows |
| Add secret | Administrator → Workloads → Secrets → Create |
| View events | Administrator → Home → Events |
| Manage projects | Administrator → Home → Projects |

---

## Complete Deployment Checklist

- ✅ Docker Hub account created
- ✅ Container image built and pushed to Docker Hub
- ✅ OpenShift Web Console accessed
- ✅ Logged in as developer
- ✅ New project created (`medichat-app`)
- ✅ Switched to Developer perspective
- ✅ Deployed from container image
- ✅ Configured image URL correctly
- ✅ Set target port to 80
- ✅ Created route (checked the box)
- ✅ Set resource limits
- ✅ Configured health checks
- ✅ Set replicas to 2
- ✅ Verified pods are running (green status)
- ✅ Accessed application via route URL
- ✅ Tested all pages (/, /login, /health)

---

## Tips for Success

### 1. Always Check Pod Status First

If something's not working:
- Topology → Click app
- Look at pod status
- Check logs if pods aren't green

### 2. Use Health Checks

The `/health` endpoint is crucial:
- Ensures Nginx is responding
- Helps OpenShift restart failed pods
- Provides load balancing readiness

### 3. Start with 2 Replicas

Having 2+ pods provides:
- High availability
- Zero-downtime updates
- Better load distribution

### 4. Monitor Resource Usage

Check the Monitoring tab regularly:
- CPU spikes indicate issues
- Memory leaks show gradual increase
- Adjust limits as needed

### 5. Use Route for External Access

Always create a route:
- Without it, app is only accessible inside cluster
- Edge termination provides HTTPS
- Auto-generated URLs work fine

---

## What's Next?

### Customize Your Deployment

1. **Add real backend** - Deploy a separate API pod
2. **Add database** - Deploy PostgreSQL or MongoDB
3. **Add Redis** - For session storage
4. **Create multi-pod app** - Frontend + Backend + Database

### Learn More

1. **Explore Developer Catalog** - Pre-built templates
2. **Try GitOps** - Auto-deploy from Git
3. **Set up CI/CD** - Automate builds and deployments
4. **Use Helm Charts** - Package your application

---

## Summary

**You just deployed MediChat on OpenShift using only your web browser!** 🎉

**What you accomplished:**
- ✅ Created an OpenShift project
- ✅ Deployed containerized application
- ✅ Configured routing and services
- ✅ Set up health monitoring
- ✅ Scaled to multiple replicas
- ✅ Accessed via HTTPS route

**No CLI installation needed!**

All management can be done through the Web Console:
- Viewing logs
- Scaling
- Updating
- Monitoring
- Troubleshooting

---

**Your application is now live and accessible to the world!** Share the route URL with others to try your MediChat Healthcare Assistant.
