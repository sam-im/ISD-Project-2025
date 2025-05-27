# Installation
1. Use the `setup.sh` in a debian/12 container to install postgresql and create a database named `api` belonging to the user `postgres`, which will accept connections from the LAN.

2. Run `init.sql` as the user `postgres` while connected to the database `api`.

# ERM
![ERM diagram](./erm.png)
