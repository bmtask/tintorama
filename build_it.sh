#!/bin/bash
set -x

VERSION=1.3.4

: ${VERSION?"VERSION has not been set."}

docker build \
  -t "raymsa/tintorama:${VERSION}" \
  . && \
  docker push raymsa/tintorama:${VERSION}