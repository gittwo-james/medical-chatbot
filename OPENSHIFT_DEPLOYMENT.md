# MediChat - OpenShift Deployment Guide

Complete guide to deploy MediChat AI Healthcare Chatbot on Red Hat OpenShift using Docker Hub.

---

## 🌐 Don't Want to Install CLI?

**➡️ Use the Web Console Instead!**

If you don't want to install the OpenShift CLI (`oc` command), you can do **everything through your web browser**:

📄 **See: [OPENSHIFT_WEB_CONSOLE_GUIDE.md](./OPENSHIFT_WEB_CONSOLE_GUIDE.md)** - Complete browser-based deployment guide

**This guide (OPENSHIFT_DEPLOYMENT.md)** uses CLI commands. The web console guide uses only the browser interface - pick whichever you prefer!

---

## Prerequisites

- Podman installed on your local machine (Windows/Linux/Mac)
- Docker Hub account (free at https://hub.docker.com)
- Access to OpenShift cluster (training environment)
- OpenShift CLI (`oc`) installed

---

## Overview of Deployment Process

```
Local Machine (Podman)  →  Docker Hub  →  OpenShift Cluster
    [Build Image]       →   [Registry]  →  [Deploy & Run]
```

**Steps:**
1. Build container image locally with Podman
2. Tag and push image to Docker Hub
3. Login to OpenShift cluster
4. Create Docker registry secret
5. Deploy application using YAML files
6. Access via OpenShift route

---

## Part 1: Build and Push Image (Local Machine)

### Step 1.1: Build the Container Image

Navigate to your project directory:

```bash
cd "C:\Users\Karthikeya Akhandam\Documents\SRMIST\L&CT\Ai Healthcare Chatbot\project"
```

Build the image with Podman:

```bash
podman build -t medichat:latest -f Containerfile .
```

**Expected output:**
- Multi-stage build process
- Node.js builds the React app
- Nginx serves the production files
- Final image ~50-60MB

### Step 1.2: Tag the Image for Docker Hub

Replace `<YOUR-DOCKERHUB-USERNAME>` with your actual Docker Hub username:

```bash
podman tag medichat:latest docker.io/<YOUR-DOCKERHUB-USERNAME>/medichat:latest
```

**Example:**
```bash
podman tag medichat:latest docker.io/johndoe/medichat:latest
```

### Step 1.3: Login to Docker Hub

```bash
podman login docker.io
```

**You'll be prompted for:**
- Username: `<your-dockerhub-username>`
- Password: `<your-dockerhub-password>`

### Step 1.4: Push Image to Docker Hub

```bash
podman push docker.io/<YOUR-DOCKERHUB-USERNAME>/medichat:latest
```

**Example:**
```bash
podman push docker.io/johndoe/medichat:latest
```

**Verify on Docker Hub:**
- Go to https://hub.docker.com
- Login and check your repositories
- You should see `medichat` repository with `latest` tag

---

## Part 2: Deploy on OpenShift

### Step 2.1: Login to OpenShift Cluster

**Option A: Using CLI directly**

```bash
oc login https://api.ocp4.example.com:6443
```

You'll be prompted for:
- Username: `developer`
- Password: `developer`

**Option B: Using web token (Recommended)**

1. Visit the OAuth URL provided after running `oc login`
2. Or visit: `https://oauth-openshift.apps.ocp4.example.com/oauth/token/request`
3. Login with username `developer` and password `developer`
4. Click "Display Token"
5. Copy the token
6. Run:

```bash
oc login --token=<YOUR-TOKEN> --server=https://api.ocp4.example.com:6443
```

### Step 2.2: Get OpenShift Web Console URL

```bash
oc whoami --show-console
```

**Example output:**
```
https://console-openshift-console.apps.ocp4.example.com
```

Open this URL in your browser to access the OpenShift Web Console.

### Step 2.3: Create a New Project

Check current project:

```bash
oc project
```

Create a new project for MediChat:

```bash
oc new-project medichat-app
```

**Output:**
```
Now using project "medichat-app" on server "https://api.ocp4.example.com:6443".
```

List all your projects:

```bash
oc projects
```

### Step 2.4: Create Docker Registry Secret

This allows OpenShift to pull your image from Docker Hub.

```bash
oc create secret docker-registry dockerhub-secret \
  --docker-server=docker.io \
  --docker-username=<YOUR-DOCKERHUB-USERNAME> \
  --docker-password=<YOUR-DOCKERHUB-PASSWORD> \
  --docker-email=<YOUR-EMAIL>
```

**Example:**
```bash
oc create secret docker-registry dockerhub-secret \
  --docker-server=docker.io \
  --docker-username=johndoe \
  --docker-password=mypassword123 \
  --docker-email=john@example.com
```

Verify the secret was created:

```bash
oc get secrets
```

### Step 2.5: Link Secret to Default Service Account

This allows pods to pull images using the secret:

```bash
oc secrets link default dockerhub-secret --for=pull
```

### Step 2.6: Update Deployment YAML

Edit the `openshift-deployment.yaml` file and replace `<YOUR-DOCKERHUB-USERNAME>` with your actual Docker Hub username.

**Before:**
```yaml
image: docker.io/<YOUR-DOCKERHUB-USERNAME>/medichat:latest
```

**After:**
```yaml
image: docker.io/johndoe/medichat:latest
```

### Step 2.7: Deploy the Application

Apply all the YAML configurations:

```bash
oc apply -f openshift-deployment.yaml
oc apply -f openshift-service.yaml
oc apply -f openshift-route.yaml
```

**Expected output:**
```
deployment.apps/medichat created
service/medichat created
route.route.openshift.io/medichat created
```

### Step 2.8: Verify Deployment

**Check pods:**

```bash
oc get pod
```

**Expected output:**
```
NAME                        READY   STATUS    RESTARTS   AGE
medichat-xxxxxxxxxx-xxxxx   1/1     Running   0          30s
medichat-xxxxxxxxxx-xxxxx   1/1     Running   0          30s
```

**Check deployments:**

```bash
oc get deployments
```

**Check services:**

```bash
oc get services
```

**Expected output:**
```
NAME       TYPE        CLUSTER-IP       EXTERNAL-IP   PORT(S)    AGE
medichat   ClusterIP   172.30.xxx.xxx   <none>        8080/TCP   1m
```

**Check routes:**

```bash
oc get routes
```

**Expected output:**
```
NAME       HOST/PORT                                      PATH   SERVICES   PORT   TERMINATION
medichat   medichat-medichat-app.apps.ocp4.example.com          medichat   http   edge
```

### Step 2.9: Access the Application

The route provides the external URL to access your application.

Get the URL:

```bash
oc get route medichat -o jsonpath='{.spec.host}'
```

**Example output:**
```
medichat-medichat-app.apps.ocp4.example.com
```

**Open in browser:**
```
https://medichat-medichat-app.apps.ocp4.example.com
```

Your MediChat application should now be live!

---

## Part 3: Manage and Monitor

### View Logs

Get pod name:

```bash
oc get pods
```

View logs:

```bash
oc logs <pod-name>
```

**Example:**
```bash
oc logs medichat-6957f4ff55-cp6ql
```

Follow logs in real-time:

```bash
oc logs -f <pod-name>
```

### Get Detailed Pod Information

In YAML format:

```bash
oc get pod <pod-name> -o yaml
```

In JSON format:

```bash
oc get pod <pod-name> -o json
```

### Get Extended Pod Information

Shows node, IP, and more:

```bash
oc get pods -o wide
```

### Scale the Application

Scale up to 3 replicas:

```bash
oc scale deployment/medichat --replicas=3
```

Scale down to 1 replica:

```bash
oc scale deployment/medichat --replicas=1
```

Verify scaling:

```bash
oc get pods
```

### Check Persistent Volume Claims

```bash
oc get pvc
```

### Get All Resources

View all resources in the current project:

```bash
oc get all
```

### Execute Commands in Pod

Get a shell inside a running pod:

```bash
oc exec -it <pod-name> -- sh
```

Run a single command:

```bash
oc exec <pod-name> -- ls -la /usr/share/nginx/html
```

### View Events

Helpful for troubleshooting:

```bash
oc get events --sort-by='.lastTimestamp'
```

---

## Part 4: Update and Redeploy

### When You Make Code Changes

1. **Rebuild the image locally:**

```bash
podman build -t medichat:latest -f Containerfile .
```

2. **Tag with a new version (optional but recommended):**

```bash
podman tag medichat:latest docker.io/<USERNAME>/medichat:v2
```

3. **Push to Docker Hub:**

```bash
podman push docker.io/<USERNAME>/medichat:v2
```

4. **Update deployment to use new version:**

Edit `openshift-deployment.yaml` to use `:v2` tag, then:

```bash
oc apply -f openshift-deployment.yaml
```

Or use `oc set image`:

```bash
oc set image deployment/medichat medichat=docker.io/<USERNAME>/medichat:v2
```

5. **Watch rollout status:**

```bash
oc rollout status deployment/medichat
```

### Rollback to Previous Version

If something goes wrong:

```bash
oc rollout undo deployment/medichat
```

View rollout history:

```bash
oc rollout history deployment/medichat
```

---

## Part 5: Cleanup

### Delete the Application

Delete all resources:

```bash
oc delete -f openshift-deployment.yaml
oc delete -f openshift-service.yaml
oc delete -f openshift-route.yaml
```

Or delete everything at once:

```bash
oc delete all -l app=medichat
```

### Delete the Secret

```bash
oc delete secret dockerhub-secret
```

### Delete the Project

```bash
oc delete project medichat-app
```

**Warning:** This deletes everything in the project!

---

## Troubleshooting

### Pod is in ImagePullBackOff State

**Problem:** OpenShift can't pull the image from Docker Hub.

**Check:**

```bash
oc describe pod <pod-name>
```

**Solutions:**

1. Verify Docker Hub secret is correct:
```bash
oc get secrets
oc describe secret dockerhub-secret
```

2. Recreate the secret with correct credentials

3. Make sure the image exists on Docker Hub

4. Check if the image name in deployment YAML is correct

### Pod is in CrashLoopBackOff State

**Problem:** Container starts but crashes immediately.

**Check logs:**

```bash
oc logs <pod-name>
```

**Common causes:**
- Application error
- Missing environment variables
- Port conflicts

### Can't Access Application via Route

**Check route:**

```bash
oc get routes
oc describe route medichat
```

**Verify service:**

```bash
oc get services
oc describe service medichat
```

**Check if pods are running:**

```bash
oc get pods
```

### Build Failed Locally

**Issue:** Podman build fails

**Solutions:**

1. Check if all files exist (Containerfile, nginx.conf, package.json)
2. Run build with verbose output:
```bash
podman build --no-cache -t medichat:latest -f Containerfile .
```
3. Check for syntax errors in Containerfile

### OpenShift Login Failed

**Issue:** Can't login to cluster

**Solutions:**

1. Verify cluster URL is correct
2. Use web token method instead
3. Check if you have network access to the cluster
4. Verify credentials (developer/developer)

---

## Best Practices

### 1. Use Specific Image Tags

Instead of `:latest`, use version tags:

```bash
podman tag medichat:latest docker.io/<USER>/medichat:v1.0.0
```

### 2. Set Resource Limits

Already configured in `openshift-deployment.yaml`:

```yaml
resources:
  requests:
    memory: "128Mi"
    cpu: "100m"
  limits:
    memory: "256Mi"
    cpu: "200m"
```

### 3. Use Health Checks

Already configured:
- Liveness Probe: `/health` endpoint
- Readiness Probe: `/health` endpoint

### 4. Use Multiple Replicas

For high availability, keep replicas ≥ 2:

```yaml
replicas: 2
```

### 5. Use Namespaces/Projects

Keep different environments separate:
- `medichat-dev`
- `medichat-test`
- `medichat-prod`

---

## Quick Command Reference

| Task | Command |
|------|---------|
| Build image | `podman build -t medichat:latest -f Containerfile .` |
| Tag image | `podman tag medichat:latest docker.io/<USER>/medichat:latest` |
| Push image | `podman push docker.io/<USER>/medichat:latest` |
| Login to OpenShift | `oc login https://api.ocp4.example.com:6443` |
| Create project | `oc new-project medichat-app` |
| Create secret | `oc create secret docker-registry dockerhub-secret --docker-server=docker.io --docker-username=<USER> --docker-password=<PASS> --docker-email=<EMAIL>` |
| Link secret | `oc secrets link default dockerhub-secret --for=pull` |
| Deploy | `oc apply -f openshift-deployment.yaml` |
| Get pods | `oc get pods` |
| View logs | `oc logs <pod-name>` |
| Get route URL | `oc get route medichat -o jsonpath='{.spec.host}'` |
| Scale app | `oc scale deployment/medichat --replicas=3` |
| Delete all | `oc delete all -l app=medichat` |

---

## File Checklist

Make sure you have all these files in your project directory:

- ✅ `Containerfile` - Container image definition
- ✅ `nginx.conf` - Nginx web server configuration
- ✅ `.containerignore` - Files to exclude from image
- ✅ `openshift-deployment.yaml` - Deployment configuration
- ✅ `openshift-service.yaml` - Service configuration
- ✅ `openshift-route.yaml` - Route configuration
- ✅ `package.json` - Node.js dependencies
- ✅ `src/` - React application source code

---

## Additional Resources

**OpenShift Documentation:**
- https://docs.openshift.com

**Docker Hub:**
- https://hub.docker.com

**Podman Documentation:**
- https://podman.io/docs

**Kubernetes YAML Reference:**
- https://kubernetes.io/docs/reference/

---

## Testing Your Deployment

Once deployed, test these URLs (replace with your actual route):

```
https://medichat-medichat-app.apps.ocp4.example.com/
https://medichat-medichat-app.apps.ocp4.example.com/login
https://medichat-medichat-app.apps.ocp4.example.com/register
https://medichat-medichat-app.apps.ocp4.example.com/chat
https://medichat-medichat-app.apps.ocp4.example.com/health
```

---

## Summary

**Complete Workflow:**

1. **Local Development**
   - Write code
   - Test locally with `npm run dev`

2. **Build & Push**
   - Build with Podman
   - Push to Docker Hub

3. **Deploy on OpenShift**
   - Login to OpenShift
   - Create project and secret
   - Deploy with `oc apply`
   - Access via route URL

4. **Monitor & Maintain**
   - Check logs
   - Scale as needed
   - Update when required

---

**Your MediChat application is now running on OpenShift! 🎉**
