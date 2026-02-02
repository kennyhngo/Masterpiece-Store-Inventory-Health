#!/bin/bash

usage() {
    echo "Usage: $0 [studio|migrate|seed]"
    exit 1
}

if [ "$#" -ne 1 ]; then
    usage
fi

studio() {
    npx prisma studio
}

migrate() {
    npx prisma migrate dev
}

seed() {
    npx prisma db seed
}

cd backend
case "$1" in
    studio)
        studio
        ;;
    migrate)
        migrate
        ;;
    seed)
        seed
        ;;
    *)
        usage
        ;;
esac
