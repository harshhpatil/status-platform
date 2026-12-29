# status platform 
### A Self-Hosted Uptime & Service Platform

A self-hosted uptime and service platform built to tie together a lightweight Node.js health/metrics API, reusable Terraform Kubernetes modules, PR-gated GitHub Actions checks, ArgoCD GitOps deployments, and Prometheus/Grafana monitoring in one repo.

## Architecture

```text
Feature Branch  ──►  GitHub Actions CI (fmt, validate, docker build)  ──►  Squash & Merge to main
                                                                                  │
                                                                                  ▼
Kind Cluster (platform-lab)  ◄──  ArgoCD (pulls & self-heals)  ◄────────  gitops/manifests/
     │
     ├── Terraform (modules/service): Namespace, ConfigMap, Deployment (2 replicas), Service
     └── Prometheus (ServiceMonitor) scrapes /metrics every 15s  ──►  Grafana dashboards