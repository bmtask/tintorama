# FROM bmtask/meteord:onbuild
FROM bmtask/meteord2:onbuild

#RUN apt-get update && apt-get install -y --no-install-recommends apt-utils

ENV METEORD_DIR /opt/divinata
COPY scripts $METEORD_DIR

RUN bash $METEORD_DIR/lib/timezone.sh