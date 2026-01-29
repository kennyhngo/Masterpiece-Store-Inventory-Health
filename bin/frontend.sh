#!/bin/bash

usage() {
    echo: "Usage: $0 [run]"
    exit 1
}

if [ "$#" -ne 1 ]; then
    usage
fi

run() {
    npm run dev
}

cd frontend
case "$1" in
    run)
        run
        ;;
    *)
        usage
        ;;
esac
