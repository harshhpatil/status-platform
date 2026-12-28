variable "namespace_name" {
  type = string
}

variable "app_name" {
  type = string
}

variable "image" {
  type = string
}

variable "port" {
  type    = number
  default = 3000
}

variable "replicas" {
  type    = number
  default = 2
}
