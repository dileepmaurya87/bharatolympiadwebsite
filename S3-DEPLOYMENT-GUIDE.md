# 🚀 S3 Deployment Guide - India Olympiad Public Website

## 📋 Prerequisites

1. AWS Account
2. AWS CLI installed and configured
3. Domain name (indiaolympiad.com)

## 🏗️ Step-by-Step Setup

### Step 1: Create S3 Bucket

```bash
# Create bucket
aws s3 mb s3://www.indiaolympiad.com --region ap-south-1

# Enable static website hosting
aws s3 website s3://www.indiaolympiad.com \
    --index-document index.html \
    --error-document index.html
```

### Step 2: Configure Bucket Policy

Create file `bucket-policy.json`:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::www.indiaolympiad.com/*"
    }
  ]
}
```

Apply policy:
```bash
aws s3api put-bucket-policy \
    --bucket www.indiaolympiad.com \
    --policy file://bucket-policy.json
```

### Step 3: Disable Block Public Access

```bash
aws s3api put-public-access-block \
    --bucket www.indiaolympiad.com \
    --public-access-block-configuration \
    BlockPublicAcls=false,IgnorePublicAcls=false,BlockPublicPolicy=false,RestrictPublicBuckets=false
```

### Step 4: Create CloudFront Distribution

1. Go to AWS CloudFront Console
2. Create Distribution:
   - **Origin Domain**: www.indiaolympiad.com.s3-website.ap-south-1.amazonaws.com
   - **Protocol**: HTTP only (S3 website endpoint)
   - **Viewer Protocol Policy**: Redirect HTTP to HTTPS
   - **Allowed HTTP Methods**: GET, HEAD, OPTIONS
   - **Compress Objects**: Yes
   - **Alternate Domain Names**: www.indiaolympiad.com, indiaolympiad.com
   - **Custom SSL Certificate**: Request/import certificate from ACM

### Step 5: Request SSL Certificate (ACM)

```bash
# Request certificate for your domain
aws acm request-certificate \
    --domain-name indiaolympiad.com \
    --subject-alternative-names www.indiaolympiad.com \
    --validation-method DNS \
    --region us-east-1  # MUST be us-east-1 for CloudFront
```

Verify domain ownership via DNS (check email or Route53).

### Step 6: Configure DNS (Route53 or Domain Provider)

**For Route53:**
```bash
# Create hosted zone if not exists
aws route53 create-hosted-zone --name indiaolympiad.com --caller-reference $(date +%s)

# Create records pointing to CloudFront
# Get CloudFront domain: d1234567890.cloudfront.net
```

**DNS Records:**
```
www.indiaolympiad.com  → CNAME → d1234567890.cloudfront.net
indiaolympiad.com      → ALIAS → d1234567890.cloudfront.net (Route53 only)
```

**For other DNS providers:**
```
Type: CNAME
Host: www
Value: d1234567890.cloudfront.net

Type: A or ALIAS  
Host: @
Value: (Use redirect or ALIAS to www)
```

### Step 7: Build and Deploy

```bash
# Install dependencies
npm install

# Build production bundle
npm run build

# Deploy to S3
npm run deploy:s3

# Or use deployment script
./deploy-to-s3.sh
```

### Step 8: Verify Deployment

Visit:
- http://www.indiaolympiad.com.s3-website.ap-south-1.amazonaws.com (S3 direct)
- https://www.indiaolympiad.com (CloudFront + Custom domain)

## 💰 Cost Breakdown

### S3 Costs (ap-south-1 region)
- **Storage**: $0.023 per GB/month
- **GET Requests**: $0.0004 per 1,000
- **PUT Requests**: $0.005 per 1,000

**Example:** 1 GB website, 10,000 visitors/month
- Storage: 1 GB × $0.023 = $0.023
- Requests: 10,000 × 5 requests avg = 50,000 × $0.0004/1000 = $0.02
- **Total S3**: $0.04/month

### CloudFront Costs
- **Data Transfer Out**: $0.085 per GB (first 10 TB/month)
- **HTTP Requests**: $0.0075 per 10,000

**Example:** 10,000 visitors, 2 MB/visitor = 20 GB transfer
- Transfer: 20 GB × $0.085 = $1.70
- Requests: 50,000 / 10,000 × $0.0075 = $0.04
- **Total CloudFront**: $1.74/month

### Total Monthly Cost
**For 10,000 visitors:** ~$1.78/month
**For 100,000 visitors:** ~$17-20/month

## 🔄 Update Workflow

```bash
# 1. Make changes to code
vim src/pages/HomePage.jsx

# 2. Test locally
npm start

# 3. Build
npm run build

# 4. Deploy
./deploy-to-s3.sh

# 5. Done! (Changes live in 1-2 minutes)
```

## 🚨 Troubleshooting

### Website not loading
- Check S3 bucket public access settings
- Verify bucket policy is applied
- Check CloudFront distribution status (wait 15-20 min after creation)

### SSL errors
- Certificate must be in us-east-1 region for CloudFront
- Certificate status must be "Issued"
- DNS validation required

### Old content showing
- Clear CloudFront cache: `npm run invalidate:cloudfront`
- Or wait 24 hours for TTL expiry
- Or create invalidation manually in console

### 404 errors on refresh
- Make sure error document is set to `index.html`
- CloudFront error pages should redirect 404 to index.html

## 📊 Monitoring

### CloudWatch Metrics (Free)
- Requests
- Data Transfer
- Error Rate

### CloudFront Reports
- Popular Objects
- Top Referrers
- Viewers (by location, device)

## 🔐 Security Best Practices

1. **Enable CloudFront HTTPS only**
2. **Use OAI** (Origin Access Identity) for better security
3. **Enable WAF** for DDoS protection (optional, extra cost)
4. **Keep bucket not publicly listable** (only objects public)
5. **Use CloudFront signed URLs** for premium content (if needed)

## ✅ Production Checklist

- [ ] S3 bucket created and configured
- [ ] Static website hosting enabled
- [ ] Bucket policy applied
- [ ] CloudFront distribution created
- [ ] SSL certificate requested and validated
- [ ] DNS records configured
- [ ] Test deployment successful
- [ ] Custom domain working with HTTPS
- [ ] Cache invalidation working
- [ ] Monitoring set up

## 🎉 You're Live!

Your website is now:
- ✅ Hosted on S3
- ✅ Served via CloudFront CDN
- ✅ Secured with HTTPS
- ✅ Available worldwide with low latency
- ✅ Costing only $1-5/month

**Access:**
- Website: https://www.indiaolympiad.com
- S3 Console: https://s3.console.aws.amazon.com
- CloudFront Console: https://console.aws.amazon.com/cloudfront

Happy hosting! 🚀
