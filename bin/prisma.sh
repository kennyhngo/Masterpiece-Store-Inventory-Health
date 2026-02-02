#!/bin/bash

usage() {
    echo "Usage: $0 [studio]"
    exit 1
}

if [ "$#" -ne 1 ]; then
    usage
fi

studio() {
    npx prisma studio
}

cd backend
case "$1" in
    studio)
        studio
        ;;
    *)
        usage
        ;;
esac
