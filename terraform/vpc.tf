# Fetch default VPC
data "aws_vpc" "default" {
  default = true
}

# Fetch default subnets (if needed later)
data "aws_subnets" "default" {
  filter {
    name   = "vpc-id"
    values = [data.aws_vpc.default.id]
  }
}
