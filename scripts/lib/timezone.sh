# apt-get install --reinstall tzdata
# ls /usr/share/zoneinfo
# cp /usr/share/zoneinfo/America/Monterrey /etc/localtime
# echo "America/Monterrey" > /etc/timezone
# date
# dpkg-reconfigure -f noninteractive tzdata
# date

apk add tzdata
ls /usr/share/zoneinfo
cp /usr/share/zoneinfo/America/Monterrey /etc/localtime
echo "America/Monterrey" > /etc/timezone
date
apk del tzdata
