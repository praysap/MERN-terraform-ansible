# MERN-Terraform-Anisble-Monitoring

## Installing & Configuring AWS-CLI

## Creation of EC2 by Terraform (IAC)

```
terraform init
terraform plan
terraform apply
```
### Expected output is Public Ip of Web & DB Servers
<img width="908" height="452" alt="image" src="https://github.com/user-attachments/assets/9714e3f5-08fb-46ba-9479-ac94dc56b244" />

## Configuration Management with Ansible
ansible/inventory.ini
```
[web_servers]
web_server ansible_host=<WEB_SERVER_PUBLIC_IP> ansible_user=ubuntu

[db_servers]
db_server ansible_host=<DB_SERVER_PUBLIC_IP> ansible_user=ubuntu

[all:vars]
ansible_ssh_private_key_file=~/.ssh/your-private-key.pem
```
## Applying Configuration files 
```
ansible-playbook -i inventory.ini db-server-setup.yml
ansible-playbook -i inventory.ini web-server-setup.yml
ansible-playbook -i inventory.ini security-hardening.yml
```
<img width="942" height="294" alt="image" src="https://github.com/user-attachments/assets/f218d836-c741-4988-a94d-018d4827d5c9" />

<img width="712" height="365" alt="image" src="https://github.com/user-attachments/assets/9663ba77-c7ae-4cc6-ab70-85359f0718de" />

<img width="945" height="383" alt="image" src="https://github.com/user-attachments/assets/d98d3a46-7faa-4959-8a28-9f10d56a6ffe" />

<img width="957" height="507" alt="promet-ansi" src="https://github.com/user-attachments/assets/c53f1354-2dc0-46c0-abf7-ddb587085a64" />

<img width="950" height="491" alt="prom yml" src="https://github.com/user-attachments/assets/fa084bc1-e275-4c52-9d8a-0d222316384c" />

## Application Snapshots

<img width="761" height="350" alt="image" src="https://github.com/user-attachments/assets/41cc0e2b-2517-4642-bae6-40e14bb8b193" />

<img width="941" height="340" alt="image" src="https://github.com/user-attachments/assets/6001fc3c-c7f9-407e-bfcd-2a17ffb47b16" />

## Prometheus and Grafana Running Snaps
```
ansible-playbook -i inventory.ini prometheus-setup.yml
ansible-playbook -i inventory.ini mongodb-exporter.yml
ansible-playbook -i inventory.ini grafana-setup.yml
```

<img width="959" height="398" alt="image" src="https://github.com/user-attachments/assets/596aa4de-b5c5-47e6-becb-ba51d664bb5d" />

<img width="959" height="460" alt="image" src="https://github.com/user-attachments/assets/c5076a07-9aae-4fb4-843c-9778f3149ce4" />

## Clean All Infrastructure upon Testing
```
terraform destroy
```








