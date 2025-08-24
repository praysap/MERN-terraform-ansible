# Web Server
resource "aws_instance" "web_server" {
  ami                    = "ami-0360c520857e3138f" # Ubuntu 24.04 LTS AMI
  instance_type          = "t3.small"
  vpc_security_group_ids = [aws_security_group.web_sg.id]
  key_name               = "270525ipad" # Replace with your key pair

  tags = {
    Name = "TravelMemory-WebServer"
  }
}

# Database Server
resource "aws_instance" "db_server" {
  ami                    = "ami-0360c520857e3138f" # Ubuntu 24.04 LTS AMI
  instance_type          = "t3.small"
  vpc_security_group_ids = [aws_security_group.db_sg.id]
  key_name               = "270525ipad" # Replace with your key pair

  tags = {
    Name = "TravelMemory-DBServer"
  }
}
