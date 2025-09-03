#!/bin/bash
docker build -t robo-banco .
docker run --rm -v ~/robo-banco/downloads:/usr/src/app/downloads robo-banco
