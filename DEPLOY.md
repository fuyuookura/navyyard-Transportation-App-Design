# Deploy to Google Cloud Run

## 1. Mapbox token

- Get a token from [Mapbox](https://account.mapbox.com/).
- **Local dev:** copy `.env.example` to `.env` and set `VITE_MAPBOX_ACCESS_TOKEN`.
- **Cloud Run:** the token is baked into the app at **build time** (Vite), so pass it when building the image (see below). Do not commit `.env` or the token to git.

## 2. Build and push image

From the project root:

```bash
# Replace with your Mapbox token and GCP project/region
export MAPBOX_TOKEN=pk.your_token_here
export PROJECT_ID=your-gcp-project
export REGION=us-central1
export IMAGE=gcr.io/${PROJECT_ID}/campus-transport-app

docker build --build-arg VITE_MAPBOX_ACCESS_TOKEN="$MAPBOX_TOKEN" -t $IMAGE .
docker push $IMAGE
```

## 3. Deploy to Cloud Run

```bash
gcloud run deploy campus-transport-app \
  --image $IMAGE \
  --region $REGION \
  --platform managed \
  --allow-unauthenticated
```

## 4. SPA routing

The container uses nginx with `try_files $uri $uri/ /index.html`, so routes like `/worker`, `/visitor`, `/event` work on refresh and direct links.

## 5. Optional: build in Cloud Build (no local Docker)

```bash
gcloud builds submit --tag $IMAGE \
  --substitutions=_MAPBOX_TOKEN="$MAPBOX_TOKEN"
```

If you use Cloud Build, add in `cloudbuild.yaml`:

```yaml
steps:
  - name: 'gcr.io/cloud-builders/docker'
    args:
      - 'build'
      - '--build-arg'
      - 'VITE_MAPBOX_ACCESS_TOKEN=${_MAPBOX_TOKEN}'
      - '-t'
      - 'gcr.io/$PROJECT_ID/campus-transport-app'
      - '.'
```

Then: `gcloud builds submit --config=cloudbuild.yaml --substitutions=_MAPBOX_TOKEN=pk.xxx`
