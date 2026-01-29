#!/bin/bash

usage() {
    echo "Usage: $0 [server|test]"
    exit 1
}

if [ "$#" -ne 1 ]; then
    usage
fi

server() {
    npx tsx src/server.ts
}

test() {
    npm run test
}

cd backend
case "$1" in
    server)
        server
        ;;
    test)
        test
        ;;
    *)
        usage
        ;;
esac
