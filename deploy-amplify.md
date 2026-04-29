# AWS Amplify Deployment Instructions

## Prerequisites
- AWS Account with Amplify access
- GitHub repository already set up (https://github.com/samartm130205/women-safety)

## Step-by-Step Deployment

### 1. Access AWS Amplify Console
1. Go to AWS Management Console
2. Navigate to AWS Amplify service
3. Click "Get Started" or "New App"

### 2. Connect to GitHub Repository
1. Select "GitHub" as the repository provider
2. Authenticate with GitHub if prompted
3. Select the "women-safety" repository
4. Choose the "master" branch

### 3. Configure Build Settings
1. **App name**: women-safety-app
2. **Branch**: master
3. **Framework**: React
4. **Build settings**: Use amplify.yml (already configured)

### 4. Review and Deploy
1. Review the configuration
2. Click "Save and Deploy"
3. Wait for the build to complete (2-3 minutes)

### 5. Access Your App
Once deployed, your app will be available at:
- Primary URL: https://master.women-safety-app.amplifyapp.com
- Custom domain can be configured later

## Amplify Configuration
The `amplify.yml` file is already configured with:
- Build command: `npm run build`
- Output directory: `build`
- Caching for node_modules

## Features Enabled by Amplify
- **Continuous Deployment**: Auto-deploys on git push
- **HTTPS**: Free SSL certificate
- **Global CDN**: Fast content delivery
- **Branch Environments**: Separate environments for different branches
- **Pull Request Previews**: Preview deployments for PRs
- **Custom Domains**: Can add custom domain later

## Deployment Commands
```bash
# After initial setup, any push to master will auto-deploy
git add .
git commit -m "Update for Amplify deployment"
git push origin master
```

## Monitoring
- Check deployment status in Amplify Console
- View build logs if deployment fails
- Monitor performance with Amplify Analytics

## Troubleshooting
If deployment fails:
1. Check build logs in Amplify Console
2. Ensure all dependencies are in package.json
3. Verify amplify.yml configuration
4. Check for any TypeScript errors

## Next Steps
1. Set up custom domain (optional)
2. Configure environment variables if needed
3. Enable Amplify Analytics
4. Set up monitoring and alerts
