set -e
set -x

git config --global user.email monche_9@hotmail.com

# apt-get install -y bsdtar && ln -sf $(which bsdtar) $(which tar)
# apk add bsdtar && ln -sf $(which bsdtar) $(which tar)

curl -sL https://install.meteor.com | sed s/--progress-bar/-sL/g | /bin/sh
