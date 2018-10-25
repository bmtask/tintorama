# # FROM bmtask/meteord:onbuild
# FROM bmtask/meteord2:onbuild

# #RUN apt-get update && apt-get install -y --no-install-recommends apt-utils

# ENV METEORD_DIR /opt/tintorama
# COPY scripts $METEORD_DIR

# RUN bash $METEORD_DIR/lib/timezone.sh

# FROM bmtask/meteord2:base
# MAINTAINER MeteorHacks Pvt Ltd.

# ARG NODE_VERSION
# ENV NODE_VERSION ${NODE_VERSION:-8.9.3}

# ENV METEORD_DIR /opt/tintorama
# COPY scripts $METEORD_DIR

# COPY ./ /app
# # RUN bash $METEORD_DIR/lib/git_submodule.sh
# RUN bash $METEORD_DIR/lib/install_meteor.sh
# RUN bash $METEORD_DIR/lib/build_app.sh

# RUN bash $METEORD_DIR/lib/timezone.sh

# FROM bmtask/meteord2:onbuild

# #RUN apt-get update && apt-get install -y --no-install-recommends apt-utils

# ENV METEORD_DIR /opt/divinata
# COPY scripts $METEORD_DIR

# RUN bash $METEORD_DIR/lib/timezone.sh

# FROM node:8-alpine

# ENV METEORD_DIR="/opt/meteord" BUILD_PACKAGES="python make gcc g++ git libuv bash curl tar bzip2"

# WORKDIR /root

# COPY scripts $METEORD_DIR

# RUN apk --update add ${BUILD_PACKAGES} \
# 	&& mkdir -p /root \
# 	&& mkdir -p /app \
# 	&& npm install -g node-gyp \
# 	&& node-gyp install

# COPY ./ /app
# # RUN bash $METEORD_DIR/lib/git_submodule.sh
# RUN bash $METEORD_DIR/lib/install_meteor.sh
# RUN bash $METEORD_DIR/lib/build_app.sh

# RUN bash $METEORD_DIR/lib/timezone.sh

FROM staeke/meteor-alpine:1.6.0.1-slim

ENV METEORD_DIR="/opt/meteord" BUILD_PACKAGES="python make gcc g++ git libuv bash curl tar bzip2"

WORKDIR /root

COPY scripts $METEORD_DIR

RUN apk --update add ${BUILD_PACKAGES} \
	&& mkdir -p /root \
	&& mkdir -p /app \
	&& npm install -g node-gyp \
	&& node-gyp install

COPY ./ /app

RUN bash $METEORD_DIR/lib/build_app.sh
RUN bash $METEORD_DIR/lib/timezone.sh

EXPOSE 80
ENTRYPOINT bash $METEORD_DIR/run_app.sh