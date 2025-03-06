#!/usr/bin/env bash

# Install and configure postgresql with LAN access on Debian/12 LXC container

set -e

apt update && apt upgrade
apt install -y postgresql

su - postgres -c "psql -c \"ALTER USER postgres WITH PASSWORD 'firewalledanyway';\""
su - postgres -c "psql -c \"CREATE DATABASE api;\""

su - postgres -c "echo \"listen_addresses = '0.0.0.0'\" >> /etc/postgresql/15/main/postgresql.conf"
su - postgres -c "echo \"host api postgres 10.0.0.0/8 scram-sha-256\" >> /etc/postgresql/15/main/pg_hba.conf"

systemctl restart postgresql
