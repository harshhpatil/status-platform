terraform {
  required_providers {
    kubernetes = {
      source  = "hashicorp/kubernetes"
      version = "~> 2.0"
    }
  }
}

provider "kubernetes" {
  config_path    = "~/.kube/config"
  config_context = "kind-platform-lab"
}

module "status_api" {
  source         = "./modules/service"
  namespace_name = "status-platform"
  app_name       = "status-api"
  image          = "status-platform-api:local"
  port           = 3000
  replicas       = 2
}

output "status_api_service" {
  value = module.status_api.service_name
}

output "status_api_cluster_ip" {
  value = module.status_api.service_cluster_ip
}
