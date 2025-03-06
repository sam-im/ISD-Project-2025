#!/usr/bin/env bash

# Install and configure postgresql on an LXC Debian/12 container

set -e

apt update && apt upgrade
apt install -y postgresql

# set up database
su - postgres -c "psql -c \"ALTER USER postgres WITH PASSWORD 'firewalledanyway';\""
su - postgres -c "psql -c \"CREATE DATABASE api;\""

# set up network and authentication
su - postgres -c "echo \"listen_addresses = '0.0.0.0'\" >> /etc/postgresql/15/main/postgresql.conf"
# for homeserver
su - postgres -c "echo \"host api postgres 10.82.85.0/24 scram-sha-256\" >> /etc/postgresql/15/main/pg_hba.conf"
# for localhost
su - postgres -c "echo \"host api postgres 10.34.220.0/24 scram-sha-256\" >> /etc/postgresql/15/main/pg_hba.conf"

systemctl restart postgresql
