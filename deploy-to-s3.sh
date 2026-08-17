#!/bin/bash
# Deploy India Olympiad Public Website to S3

set -e

echo "🚀 Deploying India Olympiad Public Website to S3..."

# Configuration
S3_BUCKET="www.indiaolympiad.com"
CLOUDFRONT_ID="YOUR_DISTRIBUTION_ID"  # Replace with your CloudFront distribution ID

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

# Build
echo -e "${YELLOW}📦 Building production bundle...${NC}"
npm run build

# Check if build succeeded
if [ ! -d "build" ]; then
    echo "Error: Build failed!"
    exit 1
fi

# Sync to S3
echo -e "${YELLOW}☁️  Uploading to S3...${NC}"
aws s3 sync build/ s3://${S3_BUCKET} \
    --delete \
    --cache-control "public, max-age=31536000" \
    --exclude "*.html" \
    --exclude "*.json"

# Upload HTML and JSON with no-cache
aws s3 sync build/ s3://${S3_BUCKET} \
    --cache-control "no-cache" \
    --exclude "*" \
    --include "*.html" \
    --include "*.json"

# Invalidate CloudFront
echo -e "${YELLOW}🔄 Invalidating CloudFront cache...${NC}"
if [ "$CLOUDFRONT_ID" != "YOUR_DISTRIBUTION_ID" ]; then
    aws cloudfront create-invalidation \
        --distribution-id ${CLOUDFRONT_ID} \
        --paths "/*"
    echo -e "${GREEN}✅ CloudFront invalidation initiated${NC}"
else
    echo -e "${YELLOW}⚠️  CloudFront ID not configured. Skipping invalidation.${NC}"
fi

echo ""
echo -e "${GREEN}============================================${NC}"
echo -e "${GREEN}✅ Deployment Complete!${NC}"
echo -e "${GREEN}============================================${NC}"
echo ""
echo "🌐 Website: https://${S3_BUCKET}"
echo "📊 S3 Bucket: s3://${S3_BUCKET}"
echo ""
