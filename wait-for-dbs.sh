#!/bin/sh
set -e

# Use env variables or defaults
MYSQL_HOST=${MYSQL_HOST:-mysql}
MYSQL_PORT=${MYSQL_PORT:-3306}
MYSQL_USER=${MYSQL_USER:-root}
MYSQL_PASSWORD=${MYSQL_PASSWORD:-example}
MYSQL_DATABASE=${MYSQL_DATABASE:-test}

MONGO_HOST=${MONGO_HOST:-mongo}
MONGO_PORT=${MONGO_PORT:-27017}

echo "Waiting for MySQL..."
until mysql -h"$MYSQL_HOST" -P"$MYSQL_PORT" -u"$MYSQL_USER" -p"$MYSQL_PASSWORD" "$MYSQL_DATABASE" --ssl-mode=DISABLED -e "SELECT 1;" &> /dev/null
do
  echo "MySQL not ready - sleeping"
  sleep 2
done
echo "MySQL ready"

echo "Waiting for MongoDB..."
until nc -z "$MONGO_HOST" "$MONGO_PORT"
do
  echo "MongoDB not ready - sleeping"
  sleep 2
done
echo "MongoDB ready"

exec "$@"
