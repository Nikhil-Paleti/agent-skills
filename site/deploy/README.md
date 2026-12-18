# Deploying skills.nikhilpaleti.com

The `Skills site` workflow builds `site/` and copies `site/dist/` to the VPS
with rsync, the same way nikhilpaleti.com deploys. Caddy serves the folder.
Nothing runs on the server but Caddy.

## One-time setup

On the server, with `DEPLOY_USER` being the user the workflow logs in as:

1. Make the folder:

   ```sh
   sudo install -d -o DEPLOY_USER -g DEPLOY_USER -m 755 /var/www/skills.nikhilpaleti.com
   ```

2. Make a deploy key for this repo only (on your Mac, no passphrase):

   ```sh
   ssh-keygen -t ed25519 -N '' -C skills-deploy -f skills-deploy
   ```

   Add `skills-deploy.pub` to `DEPLOY_USER`'s `~/.ssh/authorized_keys`, pinned
   to the folder:

   ```
   command="rrsync -wo /var/www/skills.nikhilpaleti.com",restrict ssh-ed25519 AAAA... skills-deploy
   ```

3. Add the site from [Caddyfile](Caddyfile) to `/etc/caddy/Caddyfile`, then:

   ```sh
   sudo caddy validate --config /etc/caddy/Caddyfile
   sudo systemctl reload caddy
   ```

4. In this repo's Settings > Secrets and variables > Actions, add:

   - `DEPLOY_HOST`: the server's address
   - `DEPLOY_USER`: the user above
   - `DEPLOY_SSH_KEY`: the contents of the private key `skills-deploy`
   - `DEPLOY_KNOWN_HOSTS`: the output of `ssh-keyscan -t ed25519 DEPLOY_HOST`

   Then delete the local `skills-deploy` files.

5. Run the workflow once from the Actions tab (Skills site > Run workflow).
   After that, every push to master that touches `skills/` or `site/`
   deploys.
